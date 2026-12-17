# Changelog

This changelog documents the independent development
of the unofficial XLSX Diff fork.

Versions starting with 1.9.0 are fork-specific releases
and do not represent official releases by codetypess.

All notable changes to this extension are documented in this file.

Earlier releases were not maintained with a complete version-by-version changelog, so older history is summarized below.

## [Unreleased]

## [1.10.0]

### Added

- Show a dedicated, collapsible **Defined Names** panel above the workbook diff for Excel Name Manager changes.
- Display added, removed, and modified names with their scope (workbook or worksheet), left/right formula, cell reference or constant, and hidden/visible state.
- Show defined-name changes even when there are no changed cells, independently of cell formula comparison and row filters. Swap updates the left/right definitions and change direction.
- Include workbook-level name comparison regression tests covering addition, removal, modification, scope, visibility, ordering, and swapping.

### Changed

- Share the detailed defined-name comparison logic between the extension host and the diff-session worker.
- Hide the Defined Names panel when names are identical. Treat renamed names and changes of scope as a removal and an addition.

### Notes

- Defined-name comparison works for XLSX and XLTX files. The panel is read-only; editing or merging definitions is not yet supported.

## [1.9.1]

### Fixed

- Handle self-closing `<sheetData/>` and `<sheetData />` elements in empty Excel worksheets, preventing the `Worksheet is missing <sheetData>` error.
- Normalize empty worksheet XML consistently in the extension host and both diff workers so empty sheets can be opened, compared, and edited in XLSX and XLTX files.
- Preserve the original Excel template format when saving changes to an initially empty XLTX worksheet.

## [1.9.0]

### Added

- Support Excel templates (`.xltx`) in the editor, file-picker dialogs, context menus, comparison, and recognized Git/SVN diff and merge entry points.
- Compare XLSX workbooks and XLTX templates with each other.
- Recognize XLTX paths in external diff URI handling and SCM history tabs.

### Changed

- Keep XLSX and XLTX file types intact during editing and Save As; reject extension changes that would require format conversion.
- Preserve the Excel file extension in temporary workbook paths used by diff and save operations.
- Maintain the existing runtime code directly as JavaScript and package it with VSCE without the original TypeScript, esbuild, or Vite build pipeline.

## [1.8.2]

### Baseline snapshot

- Resize CSV columns by dragging a header edge or choosing **Set Column Width**. The editor remembers widths for each file in the current workspace without changing the CSV.

## [1.6.2]

### Improved

- Keep Git and SVN workbook compare sessions on the dedicated XLSX diff panel even when VS Code exposes opaque diff-tab inputs.
- Prefer repo-relative Git workbook paths when resolving history compare tabs, reducing basename-only guesswork for similarly named files.
- Prompt the user to choose the intended workbook path when Git fallback resolution still remains ambiguous.
- Open single-sided Git history workbook compares such as added or deleted files as empty-vs-history workbook diffs instead of falling back to a generic text diff path.
- Expand regression coverage around SCM diff fallback, workbook tab routing, and workbook snapshot loading.

## Earlier release summary

- Open local `.xlsx` files in a dedicated workbook editor.
- Compare workbooks in a side-by-side XLSX diff view with workbook-aware cell and sheet semantics.
- Support Git, SVN, and external diff-tool entry points for workbook comparison.
- Support workbook conflict merge entry points for recognized SCM resources.
- Allow editable workbook workflows backed by `fastxlsx`.
