import { readFile } from "node:fs/promises";
import * as nodePath from "node:path";
import type { Plugin } from "esbuild";

function replaceChecked(source: string, before: string, after: string, count = 1): string {
    const parts = source.split(before);
    if (parts.length !== count + 1) {
        throw new Error(
            "FastXLSX window reader changed; review the blank-cell alignment compatibility patch."
        );
    }
    return parts.join(after);
}

// FastXLSX 1.7.1 drops alignment on blank cells in its sparse window reader.
// Keep this workaround in every runtime bundle until upstream fixes the reader.
// See docs/spec/blank-cell-alignment-read.md for scope and removal criteria.
export const fastxlsxWindowAlignmentPlugin = createFastxlsxWindowAlignmentPlugin();

export function createFastxlsxWindowAlignmentPlugin(packageRoot?: string): Plugin {
    const localReader = packageRoot
        ? nodePath.resolve(packageRoot, "dist/src/workbook/workbook-window-read.js")
        : undefined;
    return {
        name: "fastxlsx-window-alignment",
        setup(build) {
            build.onLoad(
                {
                    filter: localReader
                        ? /[/\\]workbook-window-read\.js$/
                        : /[/\\]fastxlsx[/\\]dist[/\\]src[/\\]workbook[/\\]workbook-window-read\.js$/,
                },
                async ({ path }) => {
                    if (localReader && nodePath.resolve(path) !== localReader) {
                        return;
                    }
                    let contents = (await readFile(path, "utf8")).replace(/\r\n/g, "\n");
                    if (localReader && contents.includes("mutation-read-model-v1")) {
                        if (!contents.includes("getPreparedSheetReadModel") || !contents.includes("function appendWindowCell(")) {
                            throw new Error("FastXLSX native mutation reader changed; review its blank-cell alignment support.");
                        }
                        return { contents, loader: "js" };
                    }
                    contents = replaceChecked(
                        contents,
                        `    const resolvedWindow = resolveWindowReadBounds(options, cache.usedBounds);
    if (!resolvedWindow.viewport) {
        return buildEmptyWindowSnapshot(sheet.name, resolvedWindow.requestedRange, resolvedWindow.sheetRange, resolvedWindow.rowCount, resolvedWindow.columnCount, cache);
    }
    const viewport = resolvedWindow.viewport;
    const rowWindow = resolveRowInfoWindow(cache.base.rowInfos, viewport.clampedStartRow, viewport.clampedEndRow);
    const alignmentCache = new Map();
    const rowMetadata = collectRowWindowMetadata(workbook, cache.base.rowInfos, rowWindow, alignmentCache);
    const columnMetadata = collectColumnWindowMetadata(workbook, cache.columnDefinitions, viewport.clampedStartColumn, viewport.clampedEndColumn, alignmentCache);
    const cellResult = readWindowCells(workbook, cache, rowWindow, viewport.clampedStartColumn, viewport.clampedEndColumn, alignmentCache);`,
                        `    const resolvedWindow = resolveWindowReadBounds(options, cache.usedBounds);
    const alignmentCache = new Map();
    const cellRows = resolveRowInfoWindow(cache.base.rowInfos, options.startRow, options.endRow);
    const cellResult = readWindowCells(workbook, cache, cellRows, options.startColumn, options.endColumn, alignmentCache);
    if (!resolvedWindow.viewport) {
        return {
            ...buildEmptyWindowSnapshot(sheet.name, resolvedWindow.requestedRange, resolvedWindow.sheetRange, resolvedWindow.rowCount, resolvedWindow.columnCount, cache),
            cellAlignments: cellResult.cellAlignments,
        };
    }
    const viewport = resolvedWindow.viewport;
    const rowWindow = resolveRowInfoWindow(cache.base.rowInfos, viewport.clampedStartRow, viewport.clampedEndRow);
    const rowMetadata = collectRowWindowMetadata(workbook, cache.base.rowInfos, rowWindow, alignmentCache);
    const columnMetadata = collectColumnWindowMetadata(workbook, cache.columnDefinitions, viewport.clampedStartColumn, viewport.clampedEndColumn, alignmentCache);`
                    );
                    contents = replaceChecked(
                        contents,
                        "        maxColumnNumber: analysis.maxColumnNumber,",
                        "        maxColumnNumber: analysis.maxColumnNumber,\n        physicalMaxColumnNumber: scratchCells[scratchCells.length - 1]?.columnNumber ?? 0,",
                        2
                    );
                    contents = replaceChecked(
                        contents,
                        `    const base = cache.base;
    for (let index = rowWindow.startIndex; index < rowWindow.endExclusiveIndex; index += 1) {
        const rowInfo = base.rowInfos[index];
        if (rowInfo.maxColumnNumber === 0 ||
            rowInfo.maxColumnNumber < startColumn ||
            rowInfo.minColumnNumber > endColumn) {`,
                        `    const base = cache.base;
    for (let index = rowWindow.startIndex; index < rowWindow.endExclusiveIndex; index += 1) {
        const rowInfo = base.rowInfos[index];
        if (rowInfo.minColumnNumber === 0 ||
            rowInfo.physicalMaxColumnNumber < startColumn ||
            rowInfo.minColumnNumber > endColumn) {`
                    );
                    contents = replaceChecked(
                        contents,
                        `            if (!isLogicalCellEntry(snapshot)) {
                continue;
            }
            if (snapshot.styleId !== null) {`,
                        "            if (snapshot.styleId !== null) {"
                    );
                    const nativeCell = `            cells.push({
                address,
                columnNumber,
                rowNumber: rowInfo.rowNumber,
                exists: snapshot.exists,`;
                    const cellStart =
                        localReader && contents.includes(nativeCell)
                            ? nativeCell
                            : "            const cellEntry = {";
                    contents = replaceChecked(
                        contents,
                        cellStart,
                        `            if (!isLogicalCellEntry(snapshot)) {
                continue;
            }
${cellStart}`
                    );
                    return { contents, loader: "js" };
                }
            );
        },
    };
}
