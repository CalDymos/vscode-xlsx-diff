# XLSX Diff – Unofficial Fork

> This is an independently maintained, unofficial fork of
> XLSX Diff by codetypess, based on version 1.8.2.
>
> This project is not affiliated with, maintained by,
> or endorsed by codetypess.
>
> All subsequent versions and releases are maintained
> independently.

A VS Code extension for visually comparing and editing Excel workbooks (`.xlsx`) and templates (`.xltx`) — directly inside the editor, with Git / SVN / SCM integration. It also provides a single-file CSV editor and supports editing and comparing paired YAML tables.

![XLSX Editor screenshot](https://codetypess.github.io/assets/xlsx-diff/editor.png)
![XLSX Diff screenshot](https://codetypess.github.io/assets/xlsx-diff/diff.png)

---

## Features

- **Side-by-side spreadsheet diff** — compare XLSX and XLTX files, including mixed-format comparisons, with colour-coded modified, added, and removed cells.
- **Defined names diff (Name Manager)** — see added, removed and modified workbook- or sheet-scoped names, including changes to their reference, formula, constant, or visibility, in a read-only panel above the workbook comparison. Name-only changes are visible even when all cells are unchanged.
- **Excel template support** — edit `.xltx` templates directly and preserve the template format when saving.
- **Single-file XLSX / XLTX / CSV editor** — open local Excel files and CSV tables directly in VS Code, edit values inline, paste tab-separated data, and save changes back to disk.
- **Paired YAML tables** — edit and compare matching `*_struct.yaml` / `*_data.yaml` files as one virtual table, including Git and SVN snapshots.
- **Git, SVN & SCM integration** — click `.xlsx` or `.xltx` resources in Source Control, Git history, or supported SVN views to open a workbook-aware diff instead of a binary diff.
- **Sheet tabs with markers** — navigate worksheets quickly; tabs indicate sheets with value, formula, structure, or pending-edit changes.
- **Filtering and navigation** — switch between all rows, changed rows, unchanged rows, or filtered sheet rows, then jump between changed cells.
- **Large-workbook loading** — the editor uses fast workbook manifests and active-sheet window loading so inactive worksheets are hydrated only when needed.
- **Formula-aware comparison** — formulas are visible with an `fx` badge, and cell formula text can optionally participate in diff detection. Defined names are compared independently of this setting.
- **Structure indicators** — merged range and freeze-pane structure changes are surfaced as sheet-level warnings while scroll-position-only freeze-pane changes are ignored.
- **Worksheet comments** — the editor shows note markers and tooltips, and supports creating, updating, or deleting traditional worksheet comments.
- **Cell-level merge actions** — accept the selected left cell into the right workbook, or the selected right cell into the left workbook, then save through the existing pending-edit flow.
- **Bilingual UI** — English and Simplified Chinese, following the VS Code display language by default.

---

## Supported file formats

| Format                                 | Single-file editing | Comparison              | Git / SVN comparison    |
| -------------------------------------- | ------------------- | ----------------------- | ----------------------- |
| `.xlsx` (Excel workbook)               | Yes                 | Yes                     | Yes                     |
| `.xltx` (Excel template)               | Yes                 | Yes                     | Yes                     |
| `.csv` (CSV table)                     | Yes                 | No                      | No                      |
| Paired `*_struct.yaml` / `*_data.yaml` | Yes                 | Yes, for complete pairs | Yes, for complete pairs |

XLSX and XLTX can be compared with each other. Saving or using Save As preserves the original Excel file type: an XLSX stays an XLSX and an XLTX stays an XLTX. Format conversion, macro-enabled workbooks/templates (`.xlsm`, `.xltm`), and legacy binary Excel files (`.xls`) are not supported.

## Usage

### Open the single-file editor

Opening a local `.xlsx`, `.xltx`, or `.csv` file uses the table editor automatically. You can also run **XLSX Diff: Open XLSX / XLTX / CSV Editor** from the Explorer, editor context menu, or Command Palette to open it explicitly. An XLTX file is edited as the template itself, rather than creating a new workbook from that template.

CSV files appear as one editable sheet. CSV values remain text, preserving leading zeros, long IDs, dates, and content starting with `=`. Quoted commas, escaped quotes, embedded newlines, blank records, and trailing empty fields are supported. Saving preserves UTF-8 (with or without BOM) or BOM-marked UTF-16 LE/BE encoding, the first record's line ending, and the final newline. Convert legacy encodings such as GBK to UTF-8 before opening. CSV loads fully into memory.

To resize a CSV column, drag the right edge of its header or right-click the header and choose **Set Column Width**. Leave the width blank to restore the default. VS Code remembers widths by file and column position in the current workspace. Resizing leaves the CSV unchanged and requires no save.

CSV supports cell editing, paste, clear, undo/redo, search/replace, and row/column insertion and deletion. Workbook features such as sheet management, formatting, comments, filters, and view locks are disabled for CSV. Save As keeps the `.csv` format. Converting between CSV and Excel formats is not supported. CSV comparison and SCM integration are not supported.

In the editor view you can:

- browse sheets with tabs
- move between cells with the arrow keys, `Enter`, and `Tab`
- page through large used ranges with `PageUp` and `PageDown`
- press `Cmd/Ctrl+F` to search workbook values and formulas, then step through matches
- press `Cmd/Ctrl+G` to jump to a cell such as `A1` or `Sheet1!B2`
- double-click a cell to edit it inline
- paste tab-separated spreadsheet data into the current selection rectangle
- press **Backspace** or **Delete** to clear the selected cell
- press **Cmd/Ctrl+Z** and **Shift+Cmd/Ctrl+Z** or **Ctrl+Y** for session undo / redo
- press **⌘S** / **Ctrl+S** or click **Save** to write staged edits back to the workbook
- right-click a cell to edit or delete a worksheet comment
- hover the note marker on a commented cell to see the comment text and author
- use the toolbar **Undo**, **Redo**, **Search**, and **Go** controls for mouse-driven editing
- keep a workbook open in read-only mode when the file system is not writable
- leave formula cells read-only; formula cells are visible but cannot be edited or overwritten from the editor

### Edit and compare YAML tables

Open either `item_struct.yaml` or `item_data.yaml` normally to recognize it as a table automatically. Both files must exist in the same directory with the same prefix, and struct must contain a `sheets` array. Struct supplies columns; data supplies rows. Missing or unsupported pairs fall back to text. Other YAML names keep their normal editor. The explicit **XLSX Diff: Open YAML Table** command is also available.

YAML editing and comparison reuse the existing table editor and Diff interface, including their toolbars, navigation and editing actions. Headers retain A/B/C on the first line and show `label(key)`, such as `赛季($season)`, on a smaller grey second line in a taller header. The combined virtual file is named `item.yaml-table`, with a path relative to the workspace (or repository). Restored legacy tabs automatically adopt this path when clean. Changes to either source refresh clean views automatically; unsaved drafts are preserved on conflicts.

To edit the source, use **Reopen Editor With → Text Editor** on either real backing file. After upgrading/reloading the extension, close an existing source text tab and reopen the file to use automatic recognition.

The virtual table supports scalar values, copy/paste, search, row and column edits, undo/redo, and save. Data edits write only data; column labels/order write only struct; key renames and column deletion can update both. Existing comments and unknown metadata are retained. Open the source YAML with Text Editor for complex values or field definitions. Virtual Save As and adding/removing sheets are not supported.

Choose **Compare YAML Tables…** to compare two pairs. Supported native Git/SVN text diffs switch to a table diff only when each side contains a complete pair. History is read-only; accept changes into a selected local target and save. The standard Diff information area shows the virtual filename, relative path, selected Git/SVN reference, combined size, modification time and author when available. Version labels appear only in diff and use the latest modification of either file: SVN struct r30/data r40 displays r40, while struct r50/data r40 displays r50. Disable `xlsx-diff.yamlTables.enabled` to use ordinary YAML throughout.

### Compare two Excel files

1. Right-click an `.xlsx` or `.xltx` file in the **Explorer** and choose **XLSX Diff: Compare Active XLSX / XLTX With…** — then pick the second file.
2. Or open the Command Palette (`⌘⇧P` / `Ctrl+Shift+P`) and run **XLSX Diff: Compare Two XLSX / XLTX Files**.

Both formats can be selected in the same comparison.

### Compare from Source Control

Open the **Source Control** panel, then click an `.xlsx` or `.xltx` file listed under _Changes_. For recognized Git and SVN resources, the XLSX diff view opens instead of VS Code's built-in binary diff.

Git support works with VS Code's built-in Git extension. SVN support works with the `johnstoncode.svn-scm` extension and its `svn:` read-only resources.

### Diff view actions

In the diff view you can:

- switch sheets with tabs and inspect sheet-level structure warnings
- expand or collapse **Defined Names** to inspect workbook-level name changes
- toggle row visibility between all, changed, unchanged, and filtered rows
- click **↓ Next Diff** or **↑ Prev Diff** to move between changed cells
- double-click a writable non-formula cell to stage an inline edit
- right-click a selected changed cell to accept the opposite side's value into the writable workbook
- click **Swap** to reverse the left and right sides
- click **Save** to write staged local edits back to disk

### Compare defined names (Excel Name Manager)

If a comparison contains changes to defined names, the **Defined Names** panel appears above the cell comparison. It is expanded by default and can be collapsed using its heading. The badge shows the total number of name changes.

Each row includes its change status, name, scope, and the left and right definitions. The definitions include the formula, reference or constant value and whether the name is visible or hidden.

| Change   | Meaning                                                                                |
| -------- | -------------------------------------------------------------------------------------- |
| Added    | The name exists only on the right.                                                     |
| Removed  | The name exists only on the left.                                                      |
| Modified | The same name and scope exist on both sides, but the definition or visibility differs. |

Workbook-scoped names are labelled **Workbook**; sheet-scoped names show their sheet name. Names with the same spelling in different scopes are compared separately. A renamed name or a change of scope is represented by one removal and one addition. Hidden names are included in the comparison.

The panel is independent of the selected sheet, row filters and the `xlsx-diff.compareFormula` setting. Name changes remain visible even if the workbook has zero changed cells. Swapping the comparison updates the left/right definitions and the added/removed statuses. If the names are identical, the panel is not shown.

> Defined names are read-only in the Diff view. The panel does not edit, delete, or merge names, and name changes are not counted as changed cells.

### Editing a cell

1. Make sure the target file is a local `.xlsx`, `.xltx`, or `.csv` file (not a Git/SVN history version or read-only file).
2. **Double-click** a non-formula cell you want to edit.
3. Type the new value.
4. Press **Enter** or **Tab** to stage the change in the current session.
5. Press **⌘S** / **Ctrl+S** or click **Save** to write all staged edits to disk.
6. Press **Escape** to cancel without saving.

> Formula cells stay read-only. Cell and structural undo / redo remain available after save during the current editor session. Reloading or reopening starts a new history session.

### Editing worksheet comments

1. Right-click a writable cell in the single-file editor.
2. Choose **Edit Comment** to create or update a traditional worksheet comment, or **Delete Comment** to remove one.
3. Enter comment text in the editor modal and apply it to save immediately.

Comment changes are immediate saves. If the workbook already has pending value or structure edits, save or discard those edits before changing comments.

---

## Settings

| Setting                        | Values                | Default | Description                                                                                                                    |
| ------------------------------ | --------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `xlsx-diff.displayLanguage`    | `auto`, `en`, `zh-CN` | `auto`  | Controls the language used in diff panel prompts and UI labels. `auto` follows the active VS Code display language.            |
| `xlsx-diff.compareFormula`     | `boolean`             | `false` | Controls whether cell formula changes count as diffs when the displayed value is unchanged. Defined names are always compared. |
| `xlsx-diff.yamlTables.enabled` | `boolean`             | `true`  | Enables the editor and diff integration for complete paired YAML tables.                                                       |

---

## External tool integration

The extension already exposes a `vscode://` compare entrypoint. This repository ships CLI helpers that forward external tool arguments into that entrypoint and open the XLSX Diff panel in VS Code.

If you want stable commands on your `PATH`, run this once from the repository root:

```bash
npm link
```

That gives you:

- `xlsx-difftool` for tools that pass two workbook paths
- `xlsx-svn-diffwrap` for Subversion-style external diff arguments

If you are using a different publisher ID, set it before invoking either helper:

```bash
export VSCODE_XLSX_DIFF_EXTENSION_ID=your-publisher.xlsx-diff
```

### Direct CLI usage

```bash
xlsx-difftool left.xlsx right.xlsx
xlsx-difftool left.xltx right.xltx
xlsx-difftool workbook.xlsx template.xltx
```

If you do not want to link the commands globally, invoke the script directly:

```bash
node /absolute/path/to/vscode-xlsx-diff/scripts/xlsx-difftool.mjs left.xlsx right.xlsx
```

### Git difftool integration

You can configure Git to use this extension as the difftool for `.xlsx` and `.xltx` files.

**`~/.gitconfig`:**

```ini
[diff]
    tool = xlsx-vscode
[difftool "xlsx-vscode"]
    cmd = "xlsx-difftool" "$LOCAL" "$REMOTE" "$MERGED"
    prompt = false
```

If you prefer not to install the helper on `PATH`, point Git at the script directly:

```ini
[difftool "xlsx-vscode"]
    cmd = "node /absolute/path/to/vscode-xlsx-diff/scripts/xlsx-difftool.mjs" "$LOCAL" "$REMOTE" "$MERGED"
    prompt = false
```

**`.gitattributes`** in your repository:

```gitattributes
*.xlsx diff=xlsx
*.xltx diff=xlsx
```

Running `git difftool` on an XLSX or XLTX file will then open the XLSX Diff panel in VS Code with the configured external diff tool.

### SVN external diff integration

Subversion passes GNU `diff`-style arguments to external diff tools. The `xlsx-svn-diffwrap` helper consumes those arguments, forwards the workbook pair to VS Code, and exits with the standard `diff` status code `1`.

Direct command-line usage:

```bash
svn diff --diff-cmd xlsx-svn-diffwrap
```

If you prefer repository-wide or user-wide configuration, point Subversion's `diff-cmd` helper at the installed `xlsx-svn-diffwrap` command or the script path directly.

### Custom external tools

Any tool that can launch a command with two workbook paths can reuse the same helper:

```bash
xlsx-difftool "$LEFT_XLSX" "$RIGHT_XLSX"
```

The helpers are non-blocking: they ask VS Code to open the XLSX Diff panel and then return immediately.

---

## Local development

The project is maintained directly in JavaScript. The files in `dist/` and `media/` are editable runtime sources, not disposable build outputs. No TypeScript transpilation, esbuild or Vite build is required.

### Prerequisites

- Node.js 22 or newer and npm
- VS Code 1.105.0 or newer (compatible with the extension manifest)
- Git for version control

Install the development tools and run the checks:

```bash
npm ci
npm run check
node --test scripts/test-defined-names.mjs
```

Open the repository in VS Code and press **F5** to launch the Extension Development Host. Reload the development host after modifying extension or webview code. Use `npm run format` to format the JavaScript and CSS sources.

### Project structure

| Path                             | Purpose                                                                     |
| -------------------------------- | --------------------------------------------------------------------------- |
| `dist/extension.cjs`             | Extension host, editor, diff, and SCM integration                           |
| `dist/workers/`                  | Workbook loading and diff session workers                                   |
| `dist/defined-names-diff.cjs`    | Shared defined-name comparison logic                                        |
| `media/`                         | Editor, diff, and merge webviews and styles                                 |
| `scripts/test-defined-names.mjs` | Defined-name comparison regression tests                                    |
| `scripts/`                       | Syntax checks and external Git/SVN diff helpers                             |
| `legacy-build/`                  | Archived build scripts and original manifest, not used by the current build |

### Build a VSIX

```bash
npm run package
```

The packaging script runs the syntax and required-file checks via `vscode:prepublish`, then packages the existing runtime files using VSCE. No Marketplace login is required to create a local VSIX.

Install the generated extension through **Extensions → Install from VSIX…**, or from the terminal (adjust the filename to the current version):

```bash
code --install-extension xlsx-diff-1.10.0.vsix
```

See `changelog.md` for the release history.

---

## License

MIT.

## Current behavior notes

- Cell comparison is value/formula oriented; worksheet comments do not currently create diff markers. Defined names are compared separately at workbook level.
- Renamed sheets are matched by content signature.
- Merged range and freeze-pane split changes are surfaced as sheet-level warnings.
- Freeze-pane stored scroll-position-only changes are ignored to avoid false-positive diffs.
- Row pagination defaults to `200` rows per page in the diff view.
- The single-file editor lazily hydrates inactive worksheets; search and filter flows may fully load the active sheet when needed.
- Empty worksheets with self-closing `<sheetData/>` tags are supported in XLSX and XLTX. Merely opening a file does not rewrite it.

## Known gaps

- no style-level diff visualization yet
- no chart / pivot / macro diff yet
- no complete row-, column-, or sheet-level conflict-merge workflow yet
- worksheet comments are editable in the single-file editor, but are not shown or compared in the diff panel yet
- defined names are compared read-only; direct editing and merge actions in the Defined Names panel are not supported
- the workbook diff uses a fast path when compatible and falls back to full snapshots for cases such as changed defined names; large or complex workbooks may require more loading time

## Credits

- Original project: XLSX Diff by codetypess
- Upstream base version: 1.8.2
- Fork maintainer: YOUR_NAME

The original copyright and license notices are retained.