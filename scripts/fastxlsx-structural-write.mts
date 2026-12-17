import { readFile } from "node:fs/promises";
import type { Plugin } from "esbuild";

function replaceChecked(source: string, before: string, after: string): string {
    if (source.split(before).length !== 2) {
        throw new Error(
            "FastXLSX structural writer changed; review the structural save compatibility patch."
        );
    }
    return source.replace(before, () => after);
}

// FastXLSX 1.7.1 splices the whole worksheet once per row during structural edits.
// Keep its transformations, but assemble their results once to avoid quadratic copying.
// Reuse row/column indexes for lookup, and finalize sparse mutations without
// reparsing the serialized worksheet until the next actual read.
// See docs/spec/diff-structural-save-performance.md for validation and removal criteria.
export const fastxlsxStructuralWritePlugin: Plugin = {
    name: "fastxlsx-structural-write",
    setup(build) {
        build.onLoad(
            { filter: /[/\\]fastxlsx[/\\]dist[/\\]src[/\\]sheet[/\\]sheet-index\.js$/ },
            async ({ path }) => {
                let contents = (await readFile(path, "utf8")).replace(/\r\n/g, "\n");
                contents = replaceChecked(
                    contents,
                    "function calculateUsedBounds(rows, rowNumbers) {",
                    "export function calculateUsedBounds(rows, rowNumbers) {"
                );
                contents = replaceChecked(
                    contents,
                    `export function getLocatedCell(index, address) {
    if (!index.cells) {
        index.cells = new Map();
        for (const rowNumber of index.rowNumbers) {
            const row = index.rows.get(rowNumber);
            if (!row) {
                continue;
            }
            for (const cell of row.cells) {
                index.cells.set(cell.address, cell);
            }
        }
    }
    return index.cells.get(address);
}`,
                    `export function getLocatedCell(index, address) {
    const { rowNumber, columnNumber } = parseCellAddressFast(address);
    return index.rows.get(rowNumber)?.cellsByColumn[columnNumber];
}`
                );
                return { contents, loader: "js" };
            }
        );
        build.onLoad(
            { filter: /[/\\]fastxlsx[/\\]dist[/\\]src[/\\]sheet\.js$/ },
            async ({ path }) => {
                let contents = (await readFile(path, "utf8")).replace(/\r\n/g, "\n");
                contents = replaceChecked(
                    contents,
                    'import { buildSheetIndex, getLocatedCell, parseCellSnapshot, } from "./sheet/sheet-index.js";',
                    'import { buildSheetIndex, calculateUsedBounds, getLocatedCell, parseCellSnapshot, } from "./sheet/sheet-index.js";'
                );
                contents = replaceChecked(
                    contents,
                    `        for (const sourceRowNumber of [...index.rowNumbers].sort((left, right) => right - left)) {
            const row = index.rows.get(sourceRowNumber);
            if (!row) {
                continue;
            }
            const nextRowXml = transformRowXml(index.xml, row, this.name, 0, 0, rowNumber, count);
            nextSheetXml =
                nextSheetXml.slice(0, row.start) + nextRowXml + nextSheetXml.slice(row.end);
        }`,
                    `        nextSheetXml = rewriteStructuralRows(index, (row) =>
            transformRowXml(index.xml, row, this.name, 0, 0, rowNumber, count));`
                );
                contents = replaceChecked(
                    contents,
                    `        for (const rowNumber of [...index.rowNumbers].sort((left, right) => right - left)) {
            const row = index.rows.get(rowNumber);
            if (!row || row.selfClosing || row.cells.length === 0) {
                continue;
            }
            const nextRowXml = transformRowXml(index.xml, row, this.name, columnNumber, count, 0, 0);
            nextSheetXml =
                nextSheetXml.slice(0, row.start) + nextRowXml + nextSheetXml.slice(row.end);
        }`,
                    `        nextSheetXml = rewriteStructuralRows(index, (row) =>
            row.selfClosing || row.cells.length === 0
                ? index.xml.slice(row.start, row.end)
                : transformRowXml(index.xml, row, this.name, columnNumber, count, 0, 0));`
                );
                contents = replaceChecked(
                    contents,
                    `        for (const sourceRowNumber of [...index.rowNumbers].sort((left, right) => right - left)) {
            const row = index.rows.get(sourceRowNumber);
            if (!row) {
                continue;
            }
            if (sourceRowNumber >= rowNumber && sourceRowNumber <= deleteEndRow) {
                nextSheetXml = nextSheetXml.slice(0, row.start) + nextSheetXml.slice(row.end);
                continue;
            }
            const nextRowXml = deleteRowTransform(index.xml, row, this.name, rowNumber, count);
            nextSheetXml =
                nextSheetXml.slice(0, row.start) + nextRowXml + nextSheetXml.slice(row.end);
        }`,
                    `        nextSheetXml = rewriteStructuralRows(index, (row) =>
            row.rowNumber >= rowNumber && row.rowNumber <= deleteEndRow
                ? ""
                : deleteRowTransform(index.xml, row, this.name, rowNumber, count));`
                );
                contents = replaceChecked(
                    contents,
                    `        for (const rowNumber of [...index.rowNumbers].sort((left, right) => right - left)) {
            const row = index.rows.get(rowNumber);
            if (!row) {
                continue;
            }
            const nextRowXml = deleteColumnTransform(index.xml, row, this.name, columnNumber, count);
            nextSheetXml =
                nextSheetXml.slice(0, row.start) + nextRowXml + nextSheetXml.slice(row.end);
        }`,
                    `        nextSheetXml = rewriteStructuralRows(index, (row) =>
            deleteColumnTransform(index.xml, row, this.name, columnNumber, count));`
                );
                contents = replaceChecked(
                    contents,
                    `    finalizeBatchWrite() {
        if (this.hasPendingCellMutations) {
            this.flushPendingCellMutations();
        }`,
                    `    finalizeBatchWrite() {
        if (this.hasPendingCellMutations) {
            const baseIndex = this.getSheetIndex(false);
            const mutations = [...this.pendingCellMutations.values()];
            const xml = applyPendingCellMutationsToSheetXml(baseIndex, mutations);
            const usedBounds = calculatePendingUsedBounds(baseIndex, mutations);
            this.workbook.writeEntryText(this.path, updateDimensionRef({ xml, usedBounds }));
            this.sheetIndex = undefined;
            this.pendingCellMutations.clear();
            this.hasPendingCellMutations = false;
            this.hasPendingBatchWrite = false;
            this.revision += 1;
            return;
        }`
                );
                contents = replaceChecked(
                    contents,
                    `        this.sheetIndex =
            normalizedSheetXml === this.sheetIndex.xml
                ? this.sheetIndex
                : buildSheetIndex(this.workbook, normalizedSheetXml);
        this.hasPendingBatchWrite = false;`,
                    `        this.sheetIndex =
            normalizedSheetXml === this.sheetIndex.xml ? this.sheetIndex : undefined;
        this.hasPendingBatchWrite = false;`
                );
                contents += `
function rewriteStructuralRows(index, transformRow) {
    const parts = [];
    let cursor = 0;
    for (const row of [...index.rows.values()].sort((left, right) => left.start - right.start)) {
        parts.push(index.xml.slice(cursor, row.start), transformRow(row));
        cursor = row.end;
    }
    parts.push(index.xml.slice(cursor));
    return parts.join("");
}
function calculatePendingUsedBounds(index, mutations) {
    const rows = new Map(index.rows);
    const changedRows = new Map();
    for (const mutation of mutations) {
        let cells = changedRows.get(mutation.rowNumber);
        if (!cells) {
            cells = new Map((rows.get(mutation.rowNumber)?.cells ?? []).map((cell) => [cell.columnNumber, cell]));
            changedRows.set(mutation.rowNumber, cells);
        }
        if (mutation.kind === "delete") {
            cells.delete(mutation.columnNumber);
        } else {
            cells.set(mutation.columnNumber, { columnNumber: mutation.columnNumber, snapshot: mutation.snapshot });
        }
    }
    for (const [rowNumber, cells] of changedRows) {
        rows.set(rowNumber, {
            cells: [...cells.values()].sort((left, right) => left.columnNumber - right.columnNumber),
        });
    }
    return calculateUsedBounds(rows, [...rows.keys()]);
}
`;
                return { contents, loader: "js" };
            }
        );
    },
};
