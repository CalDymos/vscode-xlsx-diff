# Changelog

All notable changes to this extension are documented in this file.

Earlier releases were not maintained with a complete version-by-version changelog, so older history is summarized below.

## [Unreleased]

### Added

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
