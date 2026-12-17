"use strict";
var od = Object.create;
var Is = Object.defineProperty;
var id = Object.getOwnPropertyDescriptor;
var sd = Object.getOwnPropertyNames;
var ld = Object.getPrototypeOf,
  ad = Object.prototype.hasOwnProperty;
var Oe = (e, t) => () => (e && (t = e((e = 0))), t);
var ud = (e, t, n, r) => {
  if ((t && typeof t == "object") || typeof t == "function")
    for (let o of sd(t))
      !ad.call(e, o) &&
        o !== n &&
        Is(e, o, {
          get: () => t[o],
          enumerable: !(r = id(t, o)) || r.enumerable,
        });
  return e;
};
var Xt = (e, t, n) => (
  (n = e != null ? od(ld(e)) : {}),
  ud(
    t || !e || !e.__esModule
      ? Is(n, "default", { value: e, enumerable: !0 })
      : n,
    e,
  )
);
function Te(e, t) {
  return `${e}:${t}`;
}
function Yr(e) {
  let t = e,
    n = "";
  for (; t > 0;) {
    let r = (t - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (t = Math.floor((t - 1) / 26)));
  }
  return n;
}
function en(e) {
  let t = e.trim().toUpperCase();
  if (!/^[A-Z]+$/.test(t)) return null;
  let n = 0;
  for (let r of t) n = n * 26 + (r.charCodeAt(0) - 64);
  return n;
}
function Re(e, t) {
  return `${Yr(t)}${e}`;
}
function Xn(e) {
  let t = e.trim().toUpperCase().replaceAll("$", ""),
    n = /^([A-Z]+)(\d+)$/.exec(t);
  if (!n) return null;
  let r = en(n[1]),
    o = Number(n[2]);
  return r === null || !Number.isInteger(o) || o < 1
    ? null
    : { rowNumber: o, columnNumber: r };
}
function Qr(e) {
  let [t, n = t] = e.split(":", 2),
    r = Xn(t),
    o = Xn(n);
  return !r || !o
    ? null
    : {
        startRow: Math.min(r.rowNumber, o.rowNumber),
        endRow: Math.max(r.rowNumber, o.rowNumber),
        startColumn: Math.min(r.columnNumber, o.columnNumber),
        endColumn: Math.max(r.columnNumber, o.columnNumber),
      };
}
function Jr(e) {
  return `${Re(e.startRow, e.startColumn)}:${Re(e.endRow, e.endColumn)}`;
}
function mt(e) {
  return e.replace(
    /\r\n?/g,
    `
`,
  );
}
function xc(e, t) {
  return t != null || (e != null && e !== "");
}
var Pt = Oe(() => {
  "use strict";
});
var yc = Oe(() => {
  "use strict";
});
var tn,
  no,
  zn = Oe(() => {
    "use strict";
    ((tn = {
      getConfiguration() {
        return { get: (e, t) => t };
      },
      fs: {
        isWritableFileSystem() {
          return !1;
        },
        async readFile() {
          throw new Error(
            "vscode.workspace.fs.readFile is unavailable in diff worker",
          );
        },
      },
    }),
      (no = { language: "en" }));
  });
function wb(e, t) {
  switch (e) {
    case "en":
      return "en";
    case "zh-CN":
      return "zh-CN";
    default:
      return t.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
}
function Uc() {
  let e = tn.getConfiguration(Oc).get(Bc, "auto");
  return wb(e, no.language);
}
var Oc,
  Bc,
  qk,
  Hc = Oe(() => {
    "use strict";
    zn();
    ((Oc = "xlsx-diff"), (Bc = "displayLanguage"), (qk = `${Oc}.${Bc}`));
  });
function _e(e, t = void 0) {
  return t
    ? e.replace(/\{(\w+)\}/g, (n, r) =>
        Object.prototype.hasOwnProperty.call(t, r) ? String(t[r]) : n,
      )
    : e;
}
function ns(e) {
  return _c[e];
}
var _c,
  rs = Oe(() => {
    "use strict";
    _c = {
      en: {
        commands: {
          workbookFilterLabel: "Excel Workbooks",
          openEditorSelectLocalWorkbook:
            "Select or open a local .xlsx, .xltx or .csv file first.",
          compareTwoFilesSelectLeftWorkbook: "Select the left Excel workbook",
          compareTwoFilesSelectRightWorkbook: "Select the right Excel workbook",
          compareActiveWithOpenWorkbookFirst:
            'Open an .xlsx or .xltx file first, or run "Compare Two XLSX / XLTX Files" from the Command Palette.',
          compareActiveWithSelectTargetWorkbook:
            "Select the Excel workbook to compare against",
          openMergeOpenConflictFirst:
            'Open or select a conflicted .xlsx or .xltx SCM resource first, or use "Open Workbook Merge" from the SCM context menu.',
          openMergeNotConflict:
            "The selected workbook resource is not recognized as an active Git or SVN conflict.",
        },
        workbook: {
          schemeResource: "{scheme} resource",
          savingWorkbook: "Saving {workbookName}...",
          savingChanges: "Saving workbook changes...",
          savedRefreshFailed:
            "Workbook saved, but the editor could not refresh. Reload to recover.",
          untitledSheet: "Untitled Sheet",
          newSheetBaseName: "Sheet",
        },
        scm: {
          sourceLabel: "Source",
          commitLabel: "Commit",
          committerLabel: "Committer",
          authorLabel: "Author",
          indexLabel: "Index",
          stageLabel: "Stage {stage}",
          indexBaseLabel: "Index \xB7 base {commit}",
          gitRefLabel: "Git ref: {ref}",
          svnRefLabel: "SVN ref: {ref}",
          emptyWorkbookLabel: "Empty workbook",
        },
        editorPanel: {
          search: "Search",
          searchFind: "Find",
          searchReplace: "Replace",
          searchReplaceComingSoon: "Coming soon",
          searchScopeLabel: "Search scope:",
          searchScopeSheet: "Current sheet",
          searchScopeSelection: "Selected range",
          searchScopeSelectionDisabled: "Select multiple cells to enable",
          searchScopeWholeSheet: "Whole sheet",
          searchClose: "Close",
          loading: "Loading table editor...",
          reload: "Reload",
          readOnly: "Read-only",
          undo: "Undo",
          redo: "Redo",
          searchPlaceholder: "Search values or formulas",
          replacePlaceholder: "Replace in matching cells",
          findPrev: "Prev Match",
          findNext: "Next Match",
          replaceAll: "Replace All",
          filterSelection: "Filter Selection",
          clearFilterRange: "Clear Filter",
          sortAscending: "Sort A to Z",
          sortDescending: "Sort Z to A",
          filterSearchPlaceholder: "Search values",
          filterSelectAll: "Select All",
          filterClearColumn: "Clear Column Filter",
          filterBlankValue: "(Blanks)",
          filterNoValues: "No values",
          gotoPlaceholder: "A1 or Sheet1!B2",
          goto: "Go",
          cancelInput: "Cancel",
          confirmInput: "Apply input",
          save: "Save",
          lockView: "Lock View",
          unlockView: "Unlock View",
          moreSheets: "More",
          addSheet: "Add Sheet",
          deleteSheet: "Delete Sheet",
          renameSheet: "Rename Sheet",
          insertRowAbove: "Insert Row Above",
          insertRowBelow: "Insert Row Below",
          deleteRow: "Delete Row",
          setRowHeight: "Set Row Height",
          setRowHeightPrompt:
            "Enter a row height. Leave the value empty to reset the row to its default height.",
          setRowHeightTitle: "Set Row Height",
          invalidRowHeight:
            "Enter a positive number, or leave the value empty to reset it.",
          insertColumnLeft: "Insert Column Left",
          insertColumnRight: "Insert Column Right",
          deleteColumn: "Delete Column",
          editComment: "Edit Comment",
          deleteComment: "Delete Comment",
          commentPrompt:
            "Enter a worksheet comment. Leave it empty to remove the comment.",
          commentPromptTitle: "Edit Comment",
          commentBlockedByPendingEdits:
            "Save or discard pending edits before changing worksheet comments.",
          commentTooltipLabel: "Note",
          commentAuthorLabel: "Author",
          setColumnWidth: "Set Column Width",
          setColumnWidthPrompt:
            "Enter a column width. Leave the value empty to reset the column to its default width.",
          setColumnWidthTitle: "Set Column Width",
          invalidColumnWidth:
            "Enter a positive number, or leave the value empty to reset it.",
          renameSheetPrompt: "Enter a new sheet name",
          renameSheetTitle: "Rename Sheet",
          sheetNameEmpty: "Sheet name cannot be empty.",
          sheetNameDuplicate: "A sheet with this name already exists.",
          sheetNameTooLong: "Sheet names must be 31 characters or fewer.",
          sheetNameInvalidChars:
            "Sheet names cannot contain \\ / ? * [ ] or :.",
          selectedCell: "Selected cell",
          multipleCellsSelected: "Multiple cells selected",
          noCellSelected: "None",
          noRowsAvailable: "No rows available in this view.",
          localChangesBlockedReload:
            "The workbook changed on disk. Save or discard your pending edits before reloading.",
          externalChangesSavePrompt:
            "The workbook changed on disk while you still have pending edits. Reload to discard your changes, or save anyway to apply them to the latest file.",
          externalChangesSaveAnyway: "Save Anyway",
          externalChangesReload: "Reload",
          displayLanguageRefreshBlocked:
            "Pending edits are open. Display language changes will apply after you save or reload the editor.",
          noSearchMatches: "No matching cells were found.",
          invalidCellReference:
            "Unable to locate that cell. Use A1 or Sheet1!B2 and stay within the workbook range.",
          invalidSearchPattern: "The search pattern is invalid.",
          searchMatchFound: "Found at {address}.",
          searchMatchFoundInSelection:
            "Found at {address} in selected range {range}.",
          searchMatchSummary: "Match {index} of {count}.",
          replaceCount: "Replaced {count} matching cells.",
          replaceNoEditableMatches: "No editable matching cells were found.",
          replaceNoChanges: "No values changed.",
          debugRenderSummary: "{rowCount} rows {columnCount} cols",
          debugRenderTooltip:
            "Rendered {rowCount} rows and {columnCount} columns.",
          searchRegex: "Use Regular Expression",
          searchMatchCase: "Match Case",
          searchWholeWord: "Match Whole Word",
          alignLeft: "Align Left",
          alignCenter: "Align Center",
          alignRight: "Align Right",
          alignTop: "Align Top",
          alignMiddle: "Align Middle",
          alignBottom: "Align Bottom",
        },
        diffPanel: {
          loading: "Loading XLSX diff...",
          reload: "Reload",
          close: "Close",
          swap: "Swap",
          all: "All",
          diffs: "Diffs",
          same: "Same",
          diffRows: "Diff Rows",
          sameRows: "Same Rows",
          prevDiff: "Prev Diff",
          nextDiff: "Next Diff",
          sheets: "Sheets",
          moreSheets: "More",
          diffCells: "Diff Cells",
          workbookStructure: "Workbook Structure",
          structure: "Structure",
          definedNames: "Defined Names",
          sheetAdded: "Sheet Added",
          sheetRemoved: "Sheet Removed",
          sheetRenamed: "Sheet Renamed",
          mergedRanges: "Merged Ranges",
          freezePanes: "Freeze Panes",
          sheetVisibility: "Visibility",
          sheetOrder: "Sheet Order",
          rows: "Rows",
          filter: "Filter",
          lockRows: "Lock Rows",
          unlockRows: "Unlock Rows",
          visibleRows: "Visible Rows",
          currentDiff: "Current Diff",
          selected: "Selected",
          viewDetails: "View Details",
          acceptLeft: "Accept Left",
          acceptRight: "Accept Right",
          copyToLeft: "Copy to Left",
          copyToRight: "Copy to Right",
          useLeftValue: "Use Left Value ({value})",
          useRightValue: "Use Right Value ({value})",
          useLeftRow: "Use Left Row",
          useRightRow: "Use Right Row",
          useLeftColumn: "Use Left Column",
          useRightColumn: "Use Right Column",
          useLeftSheet: "Use Left Sheet",
          useRightSheet: "Use Right Sheet",
          undo: "Undo",
          redo: "Redo",
          save: "Save",
          savedRefreshing: "Saved; refreshing comparison\u2026",
          savedRefreshFailed:
            "Workbook saved, but comparison refresh failed. Reload before editing.",
          none: "-",
          emptyValue: "(empty)",
          modified: "Modified",
          size: "Size",
          readOnly: "Read-only",
          noSheet: "No sheet is available.",
          noRows: "No rows are available in this sheet.",
        },
        mergePanel: {
          loading: "Loading XLSX merge...",
          reload: "Reload",
          provider: "Provider",
          source: "Source",
          modified: "Modified",
          base: "Base",
          ours: "Ours",
          theirs: "Theirs",
          result: "Result",
          statusReady: "Ready",
          statusError: "Unavailable",
          unavailable: "Unavailable",
          failedToLoad: "Failed to load workbook data.",
          readOnly: "Read-only",
          size: "Size",
          sheets: "Sheets",
          cells: "Cells",
          noDetails: "No additional details are available for this source.",
        },
      },
      "zh-CN": {
        commands: {
          workbookFilterLabel: "Excel \u5DE5\u4F5C\u7C3F",
          openEditorSelectLocalWorkbook:
            "\u8BF7\u5148\u9009\u62E9\u6216\u6253\u5F00\u4E00\u4E2A\u672C\u5730 .xlsx / .xltx \u6216 .csv \u6587\u4EF6\u3002",
          compareTwoFilesSelectLeftWorkbook:
            "\u9009\u62E9\u5DE6\u4FA7 XLSX \u5DE5\u4F5C\u7C3F",
          compareTwoFilesSelectRightWorkbook:
            "\u9009\u62E9\u53F3\u4FA7 XLSX \u5DE5\u4F5C\u7C3F",
          compareActiveWithOpenWorkbookFirst:
            "\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A .xlsx / .xltx \u6587\u4EF6\uFF0C\u6216\u4ECE\u547D\u4EE4\u9762\u677F\u8FD0\u884C\u201C\u6BD4\u8F83\u4E24\u4E2A XLSX / XLTX \u6587\u4EF6\u201D\u3002",
          compareActiveWithSelectTargetWorkbook:
            "\u9009\u62E9\u8981\u4E0E\u5F53\u524D\u6587\u4EF6\u6BD4\u8F83\u7684 XLSX \u5DE5\u4F5C\u7C3F",
          openMergeOpenConflictFirst:
            "\u8BF7\u5148\u6253\u5F00\u6216\u9009\u62E9\u4E00\u4E2A\u5904\u4E8E\u51B2\u7A81\u72B6\u6001\u7684 .xlsx / .xltx SCM \u8D44\u6E90\uFF0C\u6216\u4ECE SCM \u53F3\u952E\u83DC\u5355\u8FD0\u884C\u201C\u6253\u5F00\u5DE5\u4F5C\u7C3F\u5408\u5E76\u201D\u3002",
          openMergeNotConflict:
            "\u5F53\u524D\u5DE5\u4F5C\u7C3F\u8D44\u6E90\u672A\u88AB\u8BC6\u522B\u4E3A\u6D3B\u52A8\u7684 Git \u6216 SVN \u51B2\u7A81\u3002",
        },
        workbook: {
          schemeResource: "{scheme} \u8D44\u6E90",
          savingWorkbook: "\u6B63\u5728\u4FDD\u5B58 {workbookName}...",
          savingChanges:
            "\u6B63\u5728\u4FDD\u5B58\u5DE5\u4F5C\u7C3F\u4FEE\u6539...",
          savedRefreshFailed:
            "\u6587\u4EF6\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u7F16\u8F91\u5668\u5237\u65B0\u5931\u8D25\u3002\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002",
          untitledSheet: "\u672A\u547D\u540D\u5DE5\u4F5C\u8868",
          newSheetBaseName: "\u5DE5\u4F5C\u8868",
        },
        scm: {
          sourceLabel: "\u6765\u6E90",
          commitLabel: "\u63D0\u4EA4",
          committerLabel: "\u63D0\u4EA4\u8005",
          authorLabel: "\u63D0\u4EA4\u8005",
          indexLabel: "\u6682\u5B58\u533A",
          stageLabel: "\u9636\u6BB5 {stage}",
          indexBaseLabel: "\u6682\u5B58\u533A \xB7 \u57FA\u7EBF {commit}",
          gitRefLabel: "Git \u5F15\u7528: {ref}",
          svnRefLabel: "SVN \u5F15\u7528: {ref}",
          emptyWorkbookLabel: "\u7A7A\u5DE5\u4F5C\u7C3F",
        },
        editorPanel: {
          search: "\u641C\u7D22",
          searchFind: "\u67E5\u627E",
          searchReplace: "\u66FF\u6362",
          searchReplaceComingSoon: "\u5373\u5C06\u63A8\u51FA",
          searchScopeLabel: "\u641C\u7D22\u8303\u56F4\uFF1A",
          searchScopeSheet: "\u5F53\u524D\u5DE5\u4F5C\u8868",
          searchScopeSelection: "\u9009\u5B9A\u533A\u57DF",
          searchScopeSelectionDisabled:
            "\u8BF7\u5148\u9009\u4E2D\u591A\u4E2A\u5355\u5143\u683C\u540E\u518D\u4F7F\u7528",
          searchScopeWholeSheet: "\u6574\u8868",
          searchClose: "\u5173\u95ED",
          loading: "\u6B63\u5728\u52A0\u8F7D\u8868\u683C\u7F16\u8F91\u5668...",
          reload: "\u5237\u65B0",
          readOnly: "\u53EA\u8BFB",
          undo: "\u64A4\u9500",
          redo: "\u91CD\u505A",
          searchPlaceholder: "\u641C\u7D22\u503C\u6216\u516C\u5F0F",
          replacePlaceholder:
            "\u66FF\u6362\u5339\u914D\u5355\u5143\u683C\u4E2D\u7684\u5185\u5BB9",
          findPrev: "\u4E0A\u4E00\u4E2A",
          findNext: "\u4E0B\u4E00\u4E2A",
          replaceAll: "\u5168\u90E8\u66FF\u6362",
          filterSelection: "\u7B5B\u9009\u9009\u533A",
          clearFilterRange: "\u6E05\u9664\u7B5B\u9009",
          sortAscending: "\u5347\u5E8F",
          sortDescending: "\u964D\u5E8F",
          filterSearchPlaceholder: "\u641C\u7D22\u503C",
          filterSelectAll: "\u5168\u9009",
          filterClearColumn: "\u6E05\u9664\u6B64\u5217\u7B5B\u9009",
          filterBlankValue: "\uFF08\u7A7A\u767D\uFF09",
          filterNoValues: "\u6CA1\u6709\u53EF\u7528\u503C",
          gotoPlaceholder: "A1 \u6216 Sheet1!B2",
          goto: "\u5B9A\u4F4D",
          cancelInput: "\u53D6\u6D88",
          confirmInput: "\u786E\u8BA4\u8F93\u5165",
          save: "\u4FDD\u5B58",
          lockView: "\u9501\u5B9A\u89C6\u56FE",
          unlockView: "\u53D6\u6D88\u9501\u5B9A\u89C6\u56FE",
          moreSheets: "\u66F4\u591A",
          addSheet: "\u6DFB\u52A0\u5DE5\u4F5C\u8868",
          deleteSheet: "\u5220\u9664\u5DE5\u4F5C\u8868",
          renameSheet: "\u91CD\u547D\u540D\u5DE5\u4F5C\u8868",
          insertRowAbove: "\u5728\u4E0A\u65B9\u63D2\u5165\u884C",
          insertRowBelow: "\u5728\u4E0B\u65B9\u63D2\u5165\u884C",
          deleteRow: "\u5220\u9664\u884C",
          setRowHeight: "\u8BBE\u7F6E\u884C\u9AD8",
          setRowHeightPrompt:
            "\u8F93\u5165\u884C\u9AD8\uFF1B\u7559\u7A7A\u5219\u6062\u590D\u4E3A\u9ED8\u8BA4\u884C\u9AD8\u3002",
          setRowHeightTitle: "\u8BBE\u7F6E\u884C\u9AD8",
          invalidRowHeight:
            "\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6570\u503C\uFF0C\u6216\u7559\u7A7A\u4EE5\u6062\u590D\u9ED8\u8BA4\u884C\u9AD8\u3002",
          insertColumnLeft: "\u5728\u5DE6\u4FA7\u63D2\u5165\u5217",
          insertColumnRight: "\u5728\u53F3\u4FA7\u63D2\u5165\u5217",
          deleteColumn: "\u5220\u9664\u5217",
          editComment: "\u7F16\u8F91\u6279\u6CE8",
          deleteComment: "\u5220\u9664\u6279\u6CE8",
          commentPrompt:
            "\u8F93\u5165\u5355\u5143\u683C\u6279\u6CE8\u3002\u7559\u7A7A\u53EF\u5220\u9664\u8BE5\u6279\u6CE8\u3002",
          commentPromptTitle: "\u7F16\u8F91\u6279\u6CE8",
          commentBlockedByPendingEdits:
            "\u8BF7\u5148\u4FDD\u5B58\u6216\u653E\u5F03\u5F85\u5904\u7406\u4FEE\u6539\uFF0C\u518D\u7F16\u8F91\u5355\u5143\u683C\u6279\u6CE8\u3002",
          commentTooltipLabel: "\u6279\u6CE8",
          commentAuthorLabel: "\u4F5C\u8005",
          setColumnWidth: "\u8BBE\u7F6E\u5217\u5BBD",
          setColumnWidthPrompt:
            "\u8F93\u5165\u5217\u5BBD\uFF1B\u7559\u7A7A\u5219\u6062\u590D\u4E3A\u9ED8\u8BA4\u5217\u5BBD\u3002",
          setColumnWidthTitle: "\u8BBE\u7F6E\u5217\u5BBD",
          invalidColumnWidth:
            "\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6570\u5B57\uFF0C\u6216\u7559\u7A7A\u4EE5\u6062\u590D\u9ED8\u8BA4\u5217\u5BBD\u3002",
          renameSheetPrompt:
            "\u8F93\u5165\u65B0\u7684\u5DE5\u4F5C\u8868\u540D\u79F0",
          renameSheetTitle: "\u91CD\u547D\u540D\u5DE5\u4F5C\u8868",
          sheetNameEmpty:
            "\u5DE5\u4F5C\u8868\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",
          sheetNameDuplicate:
            "\u5DE5\u4F5C\u8868\u540D\u79F0\u5DF2\u5B58\u5728\u3002",
          sheetNameTooLong:
            "\u5DE5\u4F5C\u8868\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 31 \u4E2A\u5B57\u7B26\u3002",
          sheetNameInvalidChars:
            "\u5DE5\u4F5C\u8868\u540D\u79F0\u4E0D\u80FD\u5305\u542B \\ / ? * [ ] : \u7B49\u5B57\u7B26\u3002",
          selectedCell: "\u5F53\u524D\u5355\u5143\u683C",
          multipleCellsSelected:
            "\u5DF2\u9009\u62E9\u591A\u4E2A\u5355\u5143\u683C",
          noCellSelected: "\u672A\u9009\u62E9",
          noRowsAvailable:
            "\u5F53\u524D\u89C6\u56FE\u6CA1\u6709\u53EF\u663E\u793A\u7684\u884C\u3002",
          localChangesBlockedReload:
            "\u5DE5\u4F5C\u7C3F\u6587\u4EF6\u5DF2\u5728\u78C1\u76D8\u4E0A\u53D8\u5316\u3002\u8BF7\u5148\u4FDD\u5B58\u6216\u653E\u5F03\u5F53\u524D\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u518D\u5237\u65B0\u3002",
          externalChangesSavePrompt:
            "\u5DE5\u4F5C\u7C3F\u6587\u4EF6\u5DF2\u5728\u78C1\u76D8\u4E0A\u53D8\u5316\uFF0C\u4F46\u5F53\u524D\u4ECD\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u5237\u65B0\u4EE5\u653E\u5F03\u672C\u5730\u4FEE\u6539\uFF0C\u6216\u4ECD\u7136\u4FDD\u5B58\u5E76\u628A\u672C\u5730\u4FEE\u6539\u5E94\u7528\u5230\u6700\u65B0\u6587\u4EF6\u3002",
          externalChangesSaveAnyway: "\u4ECD\u7136\u4FDD\u5B58",
          externalChangesReload: "\u5237\u65B0",
          displayLanguageRefreshBlocked:
            "\u5F53\u524D\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BED\u8A00\u53D8\u66F4\u5C06\u5728\u4FDD\u5B58\u6216\u624B\u52A8\u5237\u65B0\u540E\u751F\u6548\u3002",
          noSearchMatches:
            "\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5355\u5143\u683C\u3002",
          invalidCellReference:
            "\u65E0\u6CD5\u5B9A\u4F4D\u8BE5\u5355\u5143\u683C\uFF0C\u8BF7\u4F7F\u7528 A1 \u6216 Sheet1!B2 \u683C\u5F0F\uFF0C\u5E76\u786E\u4FDD\u76EE\u6807\u5728\u5F53\u524D\u5DE5\u4F5C\u7C3F\u8303\u56F4\u5185\u3002",
          invalidSearchPattern:
            "\u641C\u7D22\u8868\u8FBE\u5F0F\u65E0\u6548\u3002",
          searchMatchFound: "\u5DF2\u5B9A\u4F4D\u5230 {address}\u3002",
          searchMatchFoundInSelection:
            "\u5DF2\u5728\u9009\u5B9A\u533A\u57DF {range} \u4E2D\u5B9A\u4F4D\u5230 {address}\u3002",
          searchMatchSummary:
            "\u7B2C {index} / {count} \u4E2A\u5339\u914D\u9879\u3002",
          replaceCount:
            "\u5DF2\u66FF\u6362 {count} \u4E2A\u5339\u914D\u5355\u5143\u683C\u3002",
          replaceNoEditableMatches:
            "\u6CA1\u6709\u627E\u5230\u53EF\u7F16\u8F91\u7684\u5339\u914D\u5355\u5143\u683C\u3002",
          replaceNoChanges:
            "\u6CA1\u6709\u5355\u5143\u683C\u503C\u53D1\u751F\u53D8\u5316\u3002",
          debugRenderSummary: "{rowCount}\u884C {columnCount}\u5217",
          debugRenderTooltip:
            "\u5F53\u524D\u6E32\u67D3 {rowCount} \u884C\uFF0C{columnCount} \u5217\u3002",
          searchRegex: "\u4F7F\u7528\u6B63\u5219\u8868\u8FBE\u5F0F",
          searchMatchCase: "\u533A\u5206\u5927\u5C0F\u5199",
          searchWholeWord: "\u5339\u914D\u6574\u4E2A\u5355\u8BCD",
          alignLeft: "\u5DE6\u5BF9\u9F50",
          alignCenter: "\u6C34\u5E73\u5C45\u4E2D",
          alignRight: "\u53F3\u5BF9\u9F50",
          alignTop: "\u9876\u90E8\u5BF9\u9F50",
          alignMiddle: "\u5782\u76F4\u5C45\u4E2D",
          alignBottom: "\u5E95\u90E8\u5BF9\u9F50",
        },
        diffPanel: {
          loading: "\u6B63\u5728\u52A0\u8F7D XLSX \u5BF9\u6BD4...",
          reload: "\u5237\u65B0",
          close: "\u5173\u95ED",
          swap: "\u4EA4\u6362",
          all: "\u5168\u90E8",
          diffs: "\u5DEE\u5F02",
          same: "\u76F8\u540C",
          diffRows: "\u5DEE\u5F02\u884C",
          sameRows: "\u76F8\u540C\u884C",
          prevDiff: "\u4E0A\u4E00\u5904\u5DEE\u5F02",
          nextDiff: "\u4E0B\u4E00\u5904\u5DEE\u5F02",
          sheets: "\u5DE5\u4F5C\u8868",
          moreSheets: "\u66F4\u591A",
          diffCells: "\u5DEE\u5F02\u5355\u5143\u683C",
          workbookStructure: "\u5DE5\u4F5C\u7C3F\u7ED3\u6784",
          structure: "\u7ED3\u6784\u53D8\u5316",
          definedNames: "\u547D\u540D\u533A\u57DF",
          sheetAdded: "\u65B0\u589E\u5DE5\u4F5C\u8868",
          sheetRemoved: "\u5220\u9664\u5DE5\u4F5C\u8868",
          sheetRenamed: "\u91CD\u547D\u540D\u5DE5\u4F5C\u8868",
          mergedRanges: "\u5408\u5E76\u533A\u57DF",
          freezePanes: "\u51BB\u7ED3\u7A97\u683C",
          sheetVisibility: "\u663E\u793A\u72B6\u6001",
          sheetOrder: "\u5DE5\u4F5C\u8868\u987A\u5E8F",
          rows: "\u884C",
          filter: "\u7B5B\u9009",
          lockRows: "\u9501\u5B9A\u884C",
          unlockRows: "\u53D6\u6D88\u9501\u5B9A\u884C",
          visibleRows: "\u53EF\u89C1\u884C",
          currentDiff: "\u5F53\u524D\u5DEE\u5F02",
          selected: "\u9009\u4E2D",
          viewDetails: "\u67E5\u770B\u8BE6\u7EC6",
          acceptLeft: "\u63A5\u53D7\u5DE6\u4FA7",
          acceptRight: "\u63A5\u53D7\u53F3\u4FA7",
          copyToLeft: "\u590D\u5236\u5230\u5DE6\u4FA7",
          copyToRight: "\u590D\u5236\u5230\u53F3\u4FA7",
          useLeftValue: "\u4F7F\u7528\u5DE6\u4FA7\u503C\uFF08{value}\uFF09",
          useRightValue: "\u4F7F\u7528\u53F3\u4FA7\u503C\uFF08{value}\uFF09",
          useLeftRow: "\u4F7F\u7528\u5DE6\u4FA7\u6574\u884C",
          useRightRow: "\u4F7F\u7528\u53F3\u4FA7\u6574\u884C",
          useLeftColumn: "\u4F7F\u7528\u5DE6\u4FA7\u6574\u5217",
          useRightColumn: "\u4F7F\u7528\u53F3\u4FA7\u6574\u5217",
          useLeftSheet: "\u4F7F\u7528\u5DE6\u4FA7\u6574\u9875",
          useRightSheet: "\u4F7F\u7528\u53F3\u4FA7\u6574\u9875",
          undo: "\u64A4\u9500",
          redo: "\u91CD\u505A",
          save: "\u4FDD\u5B58",
          savedRefreshing:
            "\u5DF2\u4FDD\u5B58\uFF0C\u6B63\u5728\u5237\u65B0\u6BD4\u8F83\u2026",
          savedRefreshFailed:
            "\u6587\u4EF6\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u6BD4\u8F83\u5237\u65B0\u5931\u8D25\u3002\u8BF7\u91CD\u65B0\u52A0\u8F7D\u540E\u7EE7\u7EED\u7F16\u8F91\u3002",
          none: "-",
          emptyValue: "\u7A7A\u503C",
          modified: "\u4FEE\u6539\u65F6\u95F4",
          size: "\u5927\u5C0F",
          readOnly: "\u53EA\u8BFB",
          noSheet:
            "\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DE5\u4F5C\u8868\u3002",
          noRows:
            "\u5F53\u524D\u5DE5\u4F5C\u8868\u6CA1\u6709\u53EF\u663E\u793A\u7684\u884C\u3002",
        },
        mergePanel: {
          loading: "\u6B63\u5728\u52A0\u8F7D XLSX \u5408\u5E76...",
          reload: "\u5237\u65B0",
          provider: "\u63D0\u4F9B\u65B9",
          source: "\u6765\u6E90",
          modified: "\u4FEE\u6539\u65F6\u95F4",
          base: "Base",
          ours: "Ours",
          theirs: "Theirs",
          result: "Result",
          statusReady: "\u5DF2\u5C31\u7EEA",
          statusError: "\u4E0D\u53EF\u7528",
          unavailable: "\u4E0D\u53EF\u7528",
          failedToLoad:
            "\u65E0\u6CD5\u52A0\u8F7D\u5DE5\u4F5C\u7C3F\u6570\u636E\u3002",
          readOnly: "\u53EA\u8BFB",
          size: "\u5927\u5C0F",
          sheets: "\u5DE5\u4F5C\u8868",
          cells: "\u5355\u5143\u683C",
          noDetails:
            "\u8FD9\u4E2A\u6765\u6E90\u6CA1\u6709\u66F4\u591A\u53EF\u663E\u793A\u7684\u8BE6\u7EC6\u4FE1\u606F\u3002",
        },
      },
    };
  });
function Pe(e = Uc()) {
  return ns(e);
}
var On = Oe(() => {
  "use strict";
  Hc();
  rs();
  rs();
});
function Zc(e) {
  if (!(e.scheme !== "git" || !e.query))
    try {
      let t = JSON.parse(e.query);
      return typeof t == "object" && t !== null ? t : void 0;
    } catch {
      return;
    }
}
async function is(e, t) {
  try {
    let { stdout: n } = await Kc("git", ["-C", e, ...t]),
      r = n.trim();
    return r.length > 0 ? r : void 0;
  } catch {
    return;
  }
}
async function Yc(e) {
  return is(Wt.dirname(e), ["rev-parse", "--show-toplevel"]);
}
function xb(e, t) {
  return Wt.relative(e, t).split(Wt.sep).join("/");
}
function yb(e, t) {
  if (t === "") return `:${e}`;
  let n = /^~(\d)$/.exec(t);
  return n ? `:${n[1]}:${e}` : `${t === "~" ? "HEAD" : t}:${e}`;
}
async function Cb(e, t, n) {
  let [r, o] = await Promise.all([
      (0, os.realpath)(e).catch(() => e),
      (0, os.realpath)(t).catch(() => t),
    ]),
    i = xb(r, o),
    s = yb(i, n);
  try {
    let { stdout: l } = await Kc("git", ["-C", e, "show", s], {
        encoding: "buffer",
        maxBuffer: 67108864,
      }),
      a = l instanceof Buffer ? l : Buffer.from(l ?? "");
    return new Uint8Array(a);
  } catch {
    return;
  }
}
async function kb(e, t) {
  let n = Wt.relative(e, t);
  return !!(await is(e, ["diff", "--cached", "--name-only", "--", n]));
}
function vb(e, t) {
  let n = e?.trim(),
    r = t?.trim();
  if (!(!n && !r)) return n ? (r ? `${n} <${r}>` : n) : r;
}
async function jc(e, t) {
  let n = await is(e, ["show", "-s", "--format=%h%x00%cn%x00%ce", t]);
  if (!n) return;
  let [r, o, i] = n.split("\0"),
    s = { shortCommit: r?.trim() || void 0, committer: vb(o, i) };
  return s.shortCommit || s.committer ? s : void 0;
}
function Rb(e) {
  if (e) return [{ label: Pe().scm.committerLabel, value: e }];
}
function oo(e, t = {}) {
  let { scm: n } = Pe(),
    r = Rb(t.committer);
  return e === ""
    ? { label: n.sourceLabel, value: n.indexLabel }
    : /^~\d$/.test(e)
      ? { label: n.sourceLabel, value: _e(n.stageLabel, { stage: e[1] }) }
      : e === "~"
        ? t.hasStagedChanges
          ? {
              label: n.sourceLabel,
              value: t.resolvedCommit
                ? _e(n.indexBaseLabel, { commit: t.resolvedCommit })
                : n.indexLabel,
              titleValue: t.resolvedCommit,
              extraFacts: r,
            }
          : {
              label: n.commitLabel,
              value: t.resolvedCommit ?? "HEAD",
              titleValue: t.resolvedCommit,
              extraFacts: r,
            }
        : t.resolvedCommit
          ? {
              label: n.commitLabel,
              value: t.resolvedCommit,
              titleValue: t.resolvedCommit,
              extraFacts: r,
            }
          : {
              label: n.sourceLabel,
              value: _e(n.gitRefLabel, { ref: e }),
              extraFacts: r,
            };
}
function Qc(e, t = {}) {
  let { label: n, value: r } = oo(e, t);
  return { label: n, value: r };
}
function Tb(e) {
  if (e.scheme !== "git") return;
  let t = Zc(e);
  return {
    provider: "git",
    uri: e,
    resourcePath: t?.path ?? decodeURIComponent(e.path),
    ref: t?.ref,
  };
}
function Ab(e) {
  if (!(e.provider !== "git" || e.ref === void 0))
    return _e(Pe().scm.gitRefLabel, { ref: e.ref });
}
async function Ib(e) {
  if (e.provider !== "git" || e.ref === void 0) return;
  let t = await Yc(e.resourcePath);
  if (!t) return Qc(e.ref);
  if (e.ref === "~") {
    let [r, o] = await Promise.all([jc(t, "HEAD"), kb(t, e.resourcePath)]);
    return oo(e.ref, {
      resolvedCommit: r?.shortCommit,
      hasStagedChanges: o,
      committer: r?.committer,
    });
  }
  if (e.ref === "" || /^~\d$/.test(e.ref)) return oo(e.ref);
  let n = await jc(t, e.ref);
  return oo(e.ref, { resolvedCommit: n?.shortCommit, committer: n?.committer });
}
var qc,
  os,
  Wt,
  Gc,
  Kc,
  Jc,
  ss = Oe(() => {
    "use strict";
    ((qc = require("node:child_process")),
      (os = require("node:fs/promises")),
      (Wt = Xt(require("node:path"), 1)),
      (Gc = require("node:util")));
    On();
    Kc = (0, Gc.promisify)(qc.execFile);
    Jc = {
      scheme: "git",
      getResourceInfo: Tb,
      getResourceTimeLabel: Ab,
      getResourceDetail: Ib,
      readWorkbookArchive: async (e) => {
        if (e.provider !== "git" || e.ref === void 0) return;
        let t = await Yc(e.resourcePath);
        if (t) return Cb(t, e.resourcePath, e.ref);
      },
      isEmptyWorkbook: (e) =>
        e.provider !== "git" ? !1 : Zc(e.uri)?.missing === !0,
    };
  });
function nf(e) {
  if (!(e.scheme !== "svn" || !e.query))
    try {
      let t = JSON.parse(e.query);
      return typeof t == "object" && t !== null ? t : void 0;
    } catch {
      return;
    }
}
function Mb(e) {
  let t = e.extra?.ref;
  if (typeof t == "string") return t;
  if (typeof t == "number") return String(t);
}
function Fb(e) {
  return e === "svn-tree";
}
function Bn(e) {
  if (!Fb(e.scheme)) return;
  let t = new URLSearchParams(e.query);
  return {
    label: t.get("label") ?? void 0,
    source: t.get("source") ?? "svn",
    target: t.get("target") ?? void 0,
    revision: t.get("revision") ?? void 0,
  };
}
function ls() {
  return Pe().scm.sourceLabel;
}
function io(e) {
  return _e(Pe().scm.svnRefLabel, { ref: e });
}
function rf() {
  return Pe().scm.emptyWorkbookLabel;
}
function Db() {
  return Pe().scm.authorLabel;
}
function Pb(e) {
  return /^\d+$/.test(e) ? `r${e}` : e;
}
function Eb(e) {
  return e
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}
function Wb(e) {
  let n = /<author>([\s\S]*?)<\/author>/.exec(e)?.[1]?.trim();
  return n ? Eb(n) : void 0;
}
function ef(e) {
  let t = Ee.normalize(e);
  return process.platform === "win32" ? t.toLowerCase() : t;
}
function $b(e, t) {
  let n = e.label ?? decodeURIComponent(t.path);
  return n.startsWith("/") ? n.slice(1) : n;
}
function Xb(e) {
  return /^(.+\.(?:xlsx|xltx))(?: \([^()]+\))$/i.exec(e)?.[1] ?? e;
}
function Vb(e) {
  if (e) {
    if (Ee.isAbsolute(e)) return e;
    try {
      return decodeURIComponent(new URL(e).pathname);
    } catch {
      return e;
    }
  }
}
function zb(e, t, n) {
  let r = [t, n]
    .filter((o) => typeof o == "string" && o.length > 0)
    .filter((o) => o !== e);
  if (r.length !== 0) return [...new Set(r)];
}
async function Lb(e, t) {
  try {
    let { stdout: n } = await Nb("svn", e, { cwd: t, maxBuffer: 16777216 }),
      r = n.trim();
    return r.length > 0 ? r : void 0;
  } catch {
    return;
  }
}
function Ob(e) {
  return Ee.isAbsolute(e) ? Ee.dirname(e) : void 0;
}
async function of(e, t) {
  if (!e || !t) return;
  let n = await Lb(["info", "--xml", "-r", t, e], Ob(e));
  return n ? Wb(n) : void 0;
}
function sf(e) {
  if (e) return [{ label: Db(), value: e }];
}
function lf(e, t) {
  return new Promise((n, r) => {
    (0, as.execFile)(
      "svn",
      ["cat", "-r", t, e],
      {
        cwd: Ee.isAbsolute(e) ? Ee.dirname(e) : void 0,
        encoding: "buffer",
        maxBuffer: 64 * 1024 * 1024,
      },
      (o, i, s) => {
        if (o) {
          let a = s instanceof Buffer ? s.toString("utf8").trim() : "";
          r(new Error(a || o.message));
          return;
        }
        let l = i instanceof Buffer ? i : Buffer.from(i ?? "");
        n(new Uint8Array(l));
      },
    );
  });
}
function Bb(e, t) {
  let n = nf(e);
  return n
    ? e.with({ query: JSON.stringify({ ...n, extra: { ...n.extra, ref: t } }) })
    : e;
}
function af(e) {
  let t = nf(e);
  if (!(t?.action !== "SHOW" || typeof t.fsPath != "string"))
    return { provider: "svn", uri: e, resourcePath: t.fsPath, ref: Mb(t) };
}
function Ub(e) {
  let t = Bn(e);
  if (!t) return;
  let n = Xb($b(t, e)),
    r = Vb(t.target),
    o = r && /\.(xlsx|xltx)$/i.test(r) ? r : n;
  if (!(!/\.(xlsx|xltx)$/i.test(n) && !/\.(xlsx|xltx)$/i.test(o)))
    return {
      provider: "svn-tree",
      uri: e,
      resourcePath: o,
      displayPath: n,
      comparisonPaths: zb(o, n, r),
      ref: t.source === "svn" && t.revision ? Pb(t.revision) : void 0,
    };
}
function Hb(e) {
  if (!(e.provider !== "svn" || e.ref === void 0)) return io(e.ref);
}
function _b(e) {
  if (e.provider !== "svn" || e.ref === void 0) return Promise.resolve(void 0);
  let t = e.ref;
  return of(e.resourcePath, t).then((n) => ({
    label: ls(),
    value: io(t),
    titleValue: t,
    extraFacts: sf(n),
  }));
}
function jb(e) {
  if (e.provider !== "svn-tree") return;
  if (Bn(e.uri)?.source === "empty") return rf();
  if (e.ref !== void 0) return io(e.ref);
}
function qb(e) {
  if (e.provider !== "svn-tree") return Promise.resolve(void 0);
  let t = Bn(e.uri);
  if (t?.source === "empty")
    return Promise.resolve({ label: ls(), value: rf() });
  if (e.ref === void 0) return Promise.resolve(void 0);
  let n = e.ref;
  return of(t?.target, t?.revision).then((r) => ({
    label: ls(),
    value: io(n),
    titleValue: n,
    extraFacts: sf(r),
  }));
}
function Gb(e) {
  let t = af(e.original);
  return !t ||
    t.ref?.toUpperCase() !== "HEAD" ||
    e.modified.scheme !== "file" ||
    ef(t.resourcePath) !== ef(e.modified.fsPath)
    ? e
    : { original: Bb(e.original, "BASE"), modified: e.modified };
}
var as,
  Ee,
  tf,
  Nb,
  uf,
  cf,
  ff = Oe(() => {
    "use strict";
    ((as = require("node:child_process")),
      (Ee = Xt(require("node:path"), 1)),
      (tf = require("node:util")));
    On();
    Nb = (0, tf.promisify)(as.execFile);
    ((uf = {
      scheme: "svn",
      getResourceInfo: af,
      getResourceTimeLabel: Hb,
      getResourceDetail: _b,
      readWorkbookArchive: async (e) => {
        if (!(e.provider !== "svn" || e.ref === void 0))
          return lf(e.resourcePath, e.ref).catch(() => {});
      },
      normalizeDiffUris: Gb,
    }),
      (cf = {
        scheme: "svn-tree",
        getResourceInfo: Ub,
        getResourceTimeLabel: jb,
        getResourceDetail: qb,
        readWorkbookArchive: async (e) => {
          if (e.provider !== "svn-tree") return;
          let t = Bn(e.uri);
          if (!(t?.source !== "svn" || !t.target || !t.revision))
            return lf(t.target, t.revision);
        },
        isEmptyWorkbook: (e) =>
          e.provider !== "svn-tree" ? !1 : Bn(e.uri)?.source === "empty",
      }));
  });
function so(e) {
  return df.find((t) => t.scheme === e);
}
function $t(e) {
  for (let t of df) {
    if (e.scheme !== t.scheme) continue;
    let n = t.getResourceInfo(e);
    if (n) return n;
  }
}
function mf(e) {
  return so(e.provider)?.getResourceTimeLabel?.(e);
}
async function hf(e) {
  return so(e.provider)?.getResourceDetail?.(e);
}
async function pf(e) {
  return so(e.provider)?.readWorkbookArchive?.(e);
}
function gf(e) {
  return so(e.provider)?.isEmptyWorkbook?.(e) ?? !1;
}
var df,
  bf = Oe(() => {
    "use strict";
    ss();
    ff();
    df = [Jc, uf, cf];
  });
function Sf(e) {
  let t = $t(e);
  return t
    ? (t.displayPath ?? t.resourcePath)
    : e.scheme === "file"
      ? e.fsPath
      : decodeURIComponent(e.path);
}
function us(e) {
  return lo.basename(Sf(e));
}
function cs(e) {
  let t = Sf(e),
    n = $t(e);
  return n?.ref ? `${t} (${n.ref})` : t;
}
function wf(e) {
  let t = $t(e);
  if (t) {
    let n = mf(t);
    if (n) return n;
  }
  return e.scheme === "file"
    ? void 0
    : _e(Pe().workbook.schemeResource, { scheme: e.scheme.toUpperCase() });
}
async function xf(e) {
  let t = $t(e);
  if (t) return hf(t);
}
function yf(e) {
  let t = $t(e);
  return t ? gf(t) : !1;
}
async function Cf(e) {
  let t = $t(e);
  if (t) return pf(t);
}
function ao(e) {
  let t = tn.fs.isWritableFileSystem(e.scheme);
  return t === !1 || (t === void 0 && e.scheme !== "file");
}
var lo,
  kf = Oe(() => {
    "use strict";
    lo = Xt(require("node:path"), 1);
    zn();
    On();
    bf();
    ss();
  });
var Cs = require("node:worker_threads");
var je = require("node:fs/promises"),
  Le = require("node:path");
var on = class {
  address;
  cachedRevision = -1;
  cachedSnapshot;
  sheet;
  constructor(t, n) {
    ((this.sheet = t), (this.address = n));
  }
  get exists() {
    return this.getSnapshot().exists;
  }
  get formula() {
    return this.getSnapshot().formula;
  }
  get error() {
    return this.getSnapshot().error;
  }
  get rawType() {
    return this.getSnapshot().rawType;
  }
  get styleId() {
    return this.getSnapshot().styleId;
  }
  get style() {
    return this.sheet.getStyle(this.address);
  }
  get alignment() {
    return this.sheet.getAlignment(this.address);
  }
  get font() {
    return this.sheet.getFont(this.address);
  }
  get fill() {
    return this.sheet.getFill(this.address);
  }
  get backgroundColor() {
    return this.sheet.getBackgroundColor(this.address);
  }
  get border() {
    return this.sheet.getBorder(this.address);
  }
  get numberFormat() {
    return this.sheet.getNumberFormat(this.address);
  }
  get type() {
    return this.getSnapshot().type;
  }
  get value() {
    return this.getSnapshot().value;
  }
  get text() {
    return this.sheet.getDisplayValue(this.address);
  }
  recalculate() {
    return this.sheet.recalculateCell(this.address);
  }
  setFormula(t, n = {}) {
    this.sheet.setFormula(this.address, t, n);
  }
  setValue(t) {
    this.sheet.setCell(this.address, t);
  }
  setStyleId(t) {
    this.sheet.setStyleId(this.address, t);
  }
  setStyle(t) {
    return this.sheet.setStyle(this.address, t);
  }
  setAlignment(t) {
    return this.sheet.setAlignment(this.address, t);
  }
  setFont(t) {
    return this.sheet.setFont(this.address, t);
  }
  setFill(t) {
    return this.sheet.setFill(this.address, t);
  }
  setBackgroundColor(t) {
    return this.sheet.setBackgroundColor(this.address, t);
  }
  setBorder(t) {
    return this.sheet.setBorder(this.address, t);
  }
  setNumberFormat(t) {
    return this.sheet.setNumberFormat(this.address, t);
  }
  cloneStyle(t = {}) {
    return this.sheet.cloneStyle(this.address, t);
  }
  getSnapshot() {
    let t = this.sheet.getRevision();
    return this.cachedSnapshot && this.cachedRevision === t
      ? this.cachedSnapshot
      : ((this.cachedSnapshot = this.sheet.readCellSnapshot(this.address)),
        (this.cachedRevision = t),
        this.cachedSnapshot);
  }
};
var cd = /([A-Za-z_][\w:.-]*)\s*=\s*(["'])([\s\S]*?)\2/g,
  fd = /&(#x[0-9a-fA-F]+|#\d+|lt|gt|quot|apos|amp);/g;
function D(e) {
  return !e.includes("&") &&
    !e.includes("<") &&
    !e.includes(">") &&
    !e.includes('"')
    ? e
    : e
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}
function $(e) {
  return e.includes("&")
    ? e.replace(fd, (t, n) => {
        switch (n) {
          case "lt":
            return "<";
          case "gt":
            return ">";
          case "quot":
            return '"';
          case "apos":
            return "'";
          case "amp":
            return "&";
          default:
            return dd(t, n);
        }
      })
    : e;
}
function q(e, t) {
  let n = new RegExp(`${le(t)}\\s*=\\s*(["'])([\\s\\S]*?)\\1`),
    r = e.match(n);
  return r ? $(r[2]) : void 0;
}
function A(e) {
  let t = [];
  for (let n of e.matchAll(cd)) t.push([n[1], $(n[3])]);
  return t;
}
function v(e) {
  return e.map(([t, n]) => `${t}="${D(n)}"`).join(" ");
}
function le(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function dd(e, t) {
  let n = t.startsWith("#x"),
    r = t.slice(n ? 2 : 1),
    o = Number.parseInt(r, n ? 16 : 10);
  if (!Number.isInteger(o) || o < 0 || o > 1114111) return e;
  try {
    return String.fromCodePoint(o);
  } catch {
    return e;
  }
}
var sn = new WeakMap();
function Ns(e, t, n) {
  n ? sn.delete(e) : sn.get(e)?.delete(t);
}
function Ms(e, t) {
  return sn.get(e)?.get(t);
}
function bo(e, t, n, r, o = []) {
  if (
    o.some((u) => {
      let c = r.rows.get(u.rowNumber)?.cellsByColumn[u.columnNumber];
      return c && q(c.formulaAttributesSource, "t") === "shared";
    })
  )
    return;
  let i = new Map();
  for (let u of o) {
    let c = i.get(u.rowNumber);
    (c || ((c = new Map()), i.set(u.rowNumber, c)), c.set(u.columnNumber, u));
  }
  let s = [...new Set([...r.rowNumbers, ...i.keys()])].sort((u, c) => u - c),
    l = [];
  for (let u of s) {
    let c = r.rows.get(u),
      f = i.get(u),
      d = [];
    for (let m of c?.cells ?? []) {
      let h = f?.get(m.columnNumber);
      (h?.kind !== "delete" &&
        d.push({
          columnNumber: m.columnNumber,
          snapshot: h?.snapshot ?? m.snapshot,
        }),
        f?.delete(m.columnNumber));
    }
    for (let m of f?.values() ?? [])
      m.kind === "set" &&
        d.push({ columnNumber: m.columnNumber, snapshot: m.snapshot });
    (f?.size && d.sort((m, h) => m.columnNumber - h.columnNumber),
      (c || d.length) &&
        l.push({
          rowNumber: u,
          attributesSource: c?.attributesSource ?? 'r="' + u + '"',
          cells: d,
        }));
  }
  let a = sn.get(e);
  (a || ((a = new Map()), sn.set(e, a)), a.set(t, { sheetXml: n, rows: l }));
}
var p = class extends Error {
  constructor(t, n) {
    (super(t),
      (this.name = "XlsxError"),
      n && "cause" in n && (this.cause = n.cause));
  }
};
function T(e, t) {
  let n = [],
    r = `<${t}`,
    o = 0;
  for (; o < e.length;) {
    let i = e.indexOf(r, o);
    if (i === -1) break;
    if (!hd(e, i + r.length)) {
      o = i + r.length;
      continue;
    }
    let s = md(e, i + 1);
    if (s === -1) break;
    let l = e.slice(i + 1 + t.length, s);
    if (pd(l)) {
      (n.push({
        attributesSource: Fs(l),
        end: s + 1,
        innerXml: null,
        selfClosing: !0,
        source: e.slice(i, s + 1),
        start: i,
        tagName: t,
      }),
        (o = s + 1));
      continue;
    }
    let u = `</${t}>`,
      c = e.indexOf(u, s + 1);
    if (c === -1) break;
    (n.push({
      attributesSource: Fs(l),
      end: c + u.length,
      innerXml: e.slice(s + 1, c),
      selfClosing: !1,
      source: e.slice(i, c + u.length),
      start: i,
      tagName: t,
    }),
      (o = c + u.length));
  }
  return n;
}
function C(e, t) {
  return T(e, t)[0] ?? null;
}
function b(e, t) {
  return q(e.attributesSource, t);
}
function md(e, t) {
  let n = null;
  for (let r = t; r < e.length; r += 1) {
    let o = e.charCodeAt(r);
    if (n !== null) {
      o === n && (n = null);
      continue;
    }
    if (o === 34 || o === 39) {
      n = o;
      continue;
    }
    if (o === 62) return r;
  }
  return -1;
}
function hd(e, t) {
  if (t >= e.length) return !0;
  let n = e.charCodeAt(t);
  return n === 47 || n === 62 || ln(n);
}
function Fs(e) {
  let t = e.length;
  for (; t > 0 && ln(e.charCodeAt(t - 1));) t -= 1;
  if (t > 0 && e.charCodeAt(t - 1) === 47)
    for (t -= 1; t > 0 && ln(e.charCodeAt(t - 1));) t -= 1;
  let n = 0;
  for (; n < t && ln(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function pd(e) {
  let t = e.length - 1;
  for (; t >= 0 && ln(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function ln(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
function Ds(e) {
  return T(e, "si")
    .filter((t) => t.innerXml !== null)
    .map((t) => So(t.innerXml ?? ""));
}
function So(e) {
  let n = [...T(e, "rPh")]
    .sort((r, o) => o.start - r.start)
    .reduce((r, o) => r.slice(0, o.start) + r.slice(o.end), e);
  return T(n, "t")
    .map((r) => $(r.innerXml ?? ""))
    .join("");
}
function Vt(e) {
  return e.innerXml === null
    ? e.end
    : e.end - e.innerXml.length - `</${e.tagName}>`.length;
}
function z(e, t, n) {
  if (typeof t == "string") {
    let r = e.indexOf(t);
    return r === -1 ? e : e.slice(0, r) + n + e.slice(r + t.length);
  }
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function an(e, t, n, r) {
  let o = Vt(t);
  return e.slice(0, o + n.start) + r + e.slice(o + n.end);
}
function qn(e, t) {
  return [...t]
    .sort((n, r) => r.start - n.start)
    .reduce((n, r) => n.slice(0, r.start) + n.slice(r.end), e);
}
function Ie(e, t, n) {
  let r = T(e, t);
  if (r.length === 0) return e;
  let o = "",
    i = 0;
  for (let s of r) ((o += e.slice(i, s.start)), (o += n(s)), (i = s.end));
  return ((o += e.slice(i)), o);
}
function et(e, t, n, r) {
  let i = [...A(t)],
    s = i.findIndex(([a]) => a === n);
  s === -1 ? i.push([n, String(r.length)]) : (i[s] = [n, String(r.length)]);
  let l = v(i);
  return `<${e}${l ? ` ${l}` : ""}>${r.join("")}</${e}>`;
}
function Ps(e, t, n) {
  let r = v(A(t));
  return `<${e}${r ? ` ${r}` : ""}>${n}</${e}>`;
}
function G(e, t, n) {
  let r = v(t);
  return `<${e}${r ? ` ${r}` : ""}>${n}</${e}>`;
}
function ee(e, t) {
  let n = v(t);
  return `<${e}${n ? ` ${n}` : ""}/>`;
}
function Ne(e, t) {
  let n = -1;
  for (let i of t) {
    let s = e.match(new RegExp(`<${le(i)}\\b`));
    !s || s.index === void 0 || ((n === -1 || s.index < n) && (n = s.index));
  }
  if (n !== -1) return n;
  let o = e.indexOf("</worksheet>");
  if (o === -1) throw new p("Worksheet is missing </worksheet>");
  return o;
}
var $s = [
  "sortState",
  "dataConsolidate",
  "customSheetViews",
  "mergeCells",
  "phoneticPr",
  "conditionalFormatting",
  "dataValidations",
  "hyperlinks",
  "printOptions",
  "pageMargins",
  "pageSetup",
  "headerFooter",
  "rowBreaks",
  "colBreaks",
  "customProperties",
  "cellWatches",
  "ignoredErrors",
  "smartTags",
  "drawing",
  "legacyDrawing",
  "legacyDrawingHF",
  "drawingHF",
  "picture",
  "oleObjects",
  "controls",
  "webPublishItems",
  "tableParts",
  "extLst",
];
function fn(e) {
  return Us(C(e, "autoFilter"), C(e, "sortState"));
}
function Qn(e) {
  return Us(C(e, "autoFilter"), null);
}
function xo(e, t) {
  let n = Ks(t),
    r = rt(C(e, "autoFilter"), C(e, "sortState")),
    o = Hs(r, n),
    i = gt(n.range, o, r?.autoFilterAttributes ?? []),
    s = cn(e, i);
  return ((s = Gs(s, n.sortState ?? null)), s);
}
function Xs(e, t) {
  let n = L(t),
    r = C(e, "autoFilter"),
    o = C(e, "sortState"),
    i = rt(r, o);
  if (!i) return cn(e, ee("autoFilter", [["ref", n]]));
  let s = i.rootItems.map((u) => Td(u, n)).filter((u) => u !== null),
    l = gt(n, s, i.autoFilterAttributes),
    a = cn(e, l);
  if (i.sortStateLocation === "external") {
    let u = C(a, "sortState"),
      c = u ? Qs(u, n) : null;
    u && (a = z(a, u, c ?? ""));
  }
  return a;
}
function Vs(e, t) {
  return Gs(e, t);
}
function zs(e, t) {
  let n = rt(C(e, "autoFilter"), C(e, "sortState"));
  if (!n) throw new p("Worksheet autoFilter range is not set");
  dn(t.columnNumber, n.range);
  let r = _s(n, t),
    o = gt(n.range, r, n.autoFilterAttributes);
  return cn(e, o);
}
function Ls(e, t) {
  let n = rt(C(e, "autoFilter"), C(e, "sortState"));
  if (!n) return e;
  let r = js(n, t),
    o = gt(n.range, r, n.autoFilterAttributes);
  return cn(e, o);
}
function yo(e, t) {
  let n = Ks(t),
    r = rt(C(e, "autoFilter"), null),
    o = Hs(r, n);
  n.sortState &&
    r?.sortStateLocation !== "autoFilter" &&
    Ys(o, { kind: "sortState", source: Co(n.sortState) });
  let i = gt(n.range, o, r?.autoFilterAttributes ?? []);
  return ko(e, i);
}
function Os(e, t) {
  let n = rt(C(e, "autoFilter"), null),
    r = Xd(e),
    o = n?.range ?? r;
  if (!o) throw new p("Table range is missing");
  dn(t.columnNumber, o);
  let i = _s(n ?? Vd(o), t),
    s = gt(o, i, n?.autoFilterAttributes ?? []);
  return ko(e, s);
}
function Bs(e, t) {
  let n = rt(C(e, "autoFilter"), null);
  if (!n) return e;
  let r = js(n, t),
    o = gt(n.range, r, n.autoFilterAttributes);
  return ko(e, o);
}
function Jn(e, t, n, r, o) {
  let i = b(e, "ref");
  if (!i) return e.source;
  let s = L(i),
    l = t(s);
  if (l === null) return null;
  if (e.innerXml === null) return Zn(e, "autoFilter", l, null);
  let { startColumn: a } = O(s),
    { startColumn: u } = O(l),
    c = qe(e.innerXml)
      .map((f) =>
        f.tagName !== "filterColumn" ? f.source : Od(f, a, u, n, r, o),
      )
      .filter((f) => f !== null)
      .join("");
  return Zn(e, "autoFilter", l, c);
}
function er(e, t) {
  let n = b(e, "ref");
  if (!n) return e.source;
  let r = t(L(n));
  if (r === null) return null;
  let o = qe(e.innerXml ?? ""),
    i = 0,
    s = o
      .map((l) => {
        if (l.tagName !== "sortCondition") return l.source;
        let a = Bd(l, t);
        return (a !== null && (i += 1), a);
      })
      .filter((l) => l !== null)
      .join("");
  return i === 0 ? null : Zn(e, "sortState", r, s);
}
function Us(e, t) {
  let n = rt(e, t);
  return n
    ? {
        range: n.range,
        columns: n.rootItems
          .filter((r) => r.kind === "column")
          .map((r) => r.definition)
          .filter((r) => r !== null),
        sortState: n.sortState,
      }
    : null;
}
function rt(e, t) {
  if (!e) return null;
  let n = b(e, "ref");
  if (!n) return null;
  let r = L(n),
    o = O(r),
    i = [],
    s = t ? Es(t) : null,
    l = t ? "external" : null;
  for (let a of qe(e.innerXml ?? "")) {
    if (a.tagName === "filterColumn") {
      let u = gd(a, o.startColumn);
      i.push({
        kind: "column",
        columnNumber: u.columnNumber,
        definition: u.definition,
        source: a.source,
      });
      continue;
    }
    if (a.tagName === "sortState" && l === null) {
      ((s = Es(a)),
        (l = "autoFilter"),
        i.push({ kind: "sortState", source: a.source }));
      continue;
    }
    i.push({ kind: "raw", source: a.source });
  }
  return {
    range: r,
    autoFilterAttributes: A(e.attributesSource),
    rootItems: i,
    sortState: s,
    sortStateLocation: l,
  };
}
function gd(e, t) {
  let n = b(e, "colId"),
    r = n ? Number(n) : 0,
    o = Number.isInteger(r) && r >= 0 ? t + r : t,
    i = qe(e.innerXml ?? ""),
    s = i.find((m) => m.tagName === "filters") ?? null,
    l = i.find((m) => m.tagName === "customFilters") ?? null,
    a = i.find((m) => m.tagName === "colorFilter") ?? null,
    u = i.find((m) => m.tagName === "dynamicFilter") ?? null,
    c = i.find((m) => m.tagName === "top10") ?? null,
    f = i.find((m) => m.tagName === "iconFilter") ?? null,
    d = [s, l, a, u, c, f].filter((m) => m !== null).length;
  return d === 1 && s
    ? { columnNumber: o, definition: bd(s, o) }
    : d === 1 && l
      ? { columnNumber: o, definition: Sd(l, o) }
      : d === 1 && a
        ? { columnNumber: o, definition: wd(a, o) }
        : d === 1 && u
          ? { columnNumber: o, definition: xd(u, o) }
          : d === 1 && c
            ? { columnNumber: o, definition: yd(c, o) }
            : d === 1 && f
              ? { columnNumber: o, definition: Cd(f, o) }
              : { columnNumber: o, definition: null };
}
function bd(e, t) {
  let n = qe(e.innerXml ?? ""),
    r = n.filter((a) => a.tagName === "filter"),
    o = n.filter((a) => a.tagName === "dateGroupItem"),
    i = n.filter(
      (a) => a.tagName !== "filter" && a.tagName !== "dateGroupItem",
    ),
    s = zt(b(e, "blank"));
  if (i.length > 0) return null;
  if (o.length > 0 && r.length === 0) {
    let a = o.map((u) => kd(u)).filter((u) => u !== null);
    return a.length === 0
      ? null
      : { columnNumber: t, kind: "dateGroup", items: a };
  }
  if (r.length === 0)
    return s === null || o.length > 0
      ? null
      : { columnNumber: t, kind: "blank", mode: s ? "blank" : "nonBlank" };
  let l = r.map((a) => b(a, "val")).filter((a) => a !== void 0);
  return {
    columnNumber: t,
    kind: "values",
    values: l,
    ...(s === !0 ? { includeBlank: !0 } : {}),
  };
}
function Sd(e, t) {
  let n = qe(e.innerXml ?? ""),
    r = n.filter((s) => s.tagName === "customFilter"),
    o = n.filter((s) => s.tagName !== "customFilter");
  if (r.length === 0 || o.length > 0) return null;
  let i = r.map((s) => vd(s)).filter((s) => s !== null);
  return i.length !== r.length
    ? null
    : {
        columnNumber: t,
        kind: "custom",
        join: zt(b(e, "and")) ? "and" : "or",
        conditions: i,
      };
}
function wd(e, t) {
  let n = tt(e, "dxfId");
  return n === null || n < 0
    ? null
    : {
        columnNumber: t,
        kind: "color",
        dxfId: n,
        cellColor: zt(b(e, "cellColor")) ?? !1,
      };
}
function xd(e, t) {
  let n = b(e, "type");
  if (!n) return null;
  let r = Yn(e, "val"),
    o = Yn(e, "maxVal"),
    i = b(e, "valIso"),
    s = b(e, "maxValIso");
  return {
    columnNumber: t,
    kind: "dynamic",
    type: n,
    ...(r !== null ? { val: r } : {}),
    ...(o !== null ? { maxVal: o } : {}),
    ...(i !== void 0 ? { valIso: i } : {}),
    ...(s !== void 0 ? { maxValIso: s } : {}),
  };
}
function yd(e, t) {
  let n = Yn(e, "val");
  if (n === null) return null;
  let r = Yn(e, "filterVal");
  return {
    columnNumber: t,
    kind: "top10",
    top: zt(b(e, "top")) ?? !0,
    percent: zt(b(e, "percent")) ?? !1,
    value: n,
    ...(r !== null ? { filterValue: r } : {}),
  };
}
function Cd(e, t) {
  let n = b(e, "iconSet"),
    r = tt(e, "iconId");
  return n === void 0 && r === null
    ? null
    : {
        columnNumber: t,
        kind: "icon",
        ...(n !== void 0 ? { iconSet: n } : {}),
        ...(r !== null ? { iconId: r } : {}),
      };
}
function kd(e) {
  let t = tt(e, "year"),
    n = b(e, "dateTimeGrouping");
  if (t === null || !jd(n)) return null;
  let r = tt(e, "month"),
    o = tt(e, "day"),
    i = tt(e, "hour"),
    s = tt(e, "minute"),
    l = tt(e, "second");
  return {
    year: t,
    ...(r !== null ? { month: r } : {}),
    ...(o !== null ? { day: o } : {}),
    ...(i !== null ? { hour: i } : {}),
    ...(s !== null ? { minute: s } : {}),
    ...(l !== null ? { second: l } : {}),
    dateTimeGrouping: n,
  };
}
function vd(e) {
  let t = b(e, "operator") ?? "equal",
    n = b(e, "val");
  if (n === void 0) return null;
  let r = Rd(t, n);
  if (r) return r;
  switch (t) {
    case "equal":
      return { operator: "equals", value: n };
    case "notEqual":
      return { operator: "notEquals", value: n };
    case "greaterThan":
      return { operator: "greaterThan", value: n };
    case "greaterThanOrEqual":
      return { operator: "greaterThanOrEqual", value: n };
    case "lessThan":
      return { operator: "lessThan", value: n };
    case "lessThanOrEqual":
      return { operator: "lessThanOrEqual", value: n };
    default:
      return null;
  }
}
function Rd(e, t) {
  return e === "equal" && t.startsWith("*") && t.endsWith("*") && t.length >= 2
    ? { operator: "contains", value: Kn(t.slice(1, -1)) }
    : e === "notEqual" && t.startsWith("*") && t.endsWith("*") && t.length >= 2
      ? { operator: "notContains", value: Kn(t.slice(1, -1)) }
      : e === "equal" && t.endsWith("*") && !t.startsWith("*")
        ? { operator: "beginsWith", value: Kn(t.slice(0, -1)) }
        : e === "equal" && t.startsWith("*") && !t.endsWith("*")
          ? { operator: "endsWith", value: Kn(t.slice(1)) }
          : null;
}
function Es(e) {
  let t = b(e, "ref");
  if (!t) return null;
  let n = L(t),
    r = qe(e.innerXml ?? "")
      .filter((o) => o.tagName === "sortCondition")
      .map((o) => {
        let i = b(o, "ref");
        if (!i) return null;
        let s = L(i),
          { startColumn: l } = O(s),
          a = zt(b(o, "descending"));
        return { columnNumber: l, ...(a ? { descending: !0 } : {}) };
      })
      .filter((o) => o !== null);
  return { range: n, conditions: r };
}
function Hs(e, t) {
  let n = new Map(t.columns.map((s) => [s.columnNumber, qs(s, t.range)])),
    r = [],
    o = !1,
    i =
      t.sortState && e?.sortStateLocation === "autoFilter"
        ? { kind: "sortState", source: Co(t.sortState) }
        : null;
  for (let s of e?.rootItems ?? []) {
    if (s.kind === "column") {
      if (!tr(s.columnNumber, t.range)) continue;
      let l = n.get(s.columnNumber);
      if (l) {
        (r.push(l), n.delete(s.columnNumber));
        continue;
      }
      s.definition === null && r.push(s);
      continue;
    }
    if (s.kind === "sortState") {
      i && (r.push(i), (o = !0));
      continue;
    }
    r.push(s);
  }
  for (let s of [...n.values()].sort((l, a) => l.columnNumber - a.columnNumber))
    Zs(r, s);
  return (i && !o && Ys(r, i), r);
}
function _s(e, t) {
  let n = qs(t, e.range),
    r = [],
    o = !1;
  for (let i of e.rootItems) {
    if (i.kind === "column" && i.columnNumber === t.columnNumber) {
      (r.push(n), (o = !0));
      continue;
    }
    r.push(i);
  }
  return (o || Zs(r, n), r);
}
function js(e, t) {
  if (t === void 0) return e.rootItems.filter((r) => r.kind !== "column");
  let n = new Set(t);
  return e.rootItems.filter(
    (r) => r.kind !== "column" || !n.has(r.columnNumber),
  );
}
function Td(e, t) {
  if (e.kind === "column")
    return tr(e.columnNumber, t)
      ? { ...e, source: Ud(e.source, e.columnNumber, t) }
      : null;
  if (e.kind === "sortState") {
    let n = C(e.source, "sortState");
    if (!n) return e;
    let r = Qs(n, t);
    return r ? { kind: "sortState", source: r } : null;
  }
  return e;
}
function qs(e, t) {
  return {
    kind: "column",
    columnNumber: e.columnNumber,
    definition: e,
    source: Ad(e, t),
  };
}
function Ad(e, t) {
  dn(e.columnNumber, t);
  let { startColumn: n } = O(t),
    r = [["colId", String(e.columnNumber - n)]];
  switch (e.kind) {
    case "values":
      return G("filterColumn", r, Id(e));
    case "blank":
      return G("filterColumn", r, Nd(e));
    case "custom":
      return G("filterColumn", r, Md(e));
    case "dateGroup":
      return G("filterColumn", r, Fd(e));
    case "color":
      return G("filterColumn", r, Dd(e));
    case "dynamic":
      return G("filterColumn", r, Pd(e));
    case "top10":
      return G("filterColumn", r, Ed(e));
    case "icon":
      return G("filterColumn", r, Wd(e));
    default:
      return ee("filterColumn", r);
  }
}
function Id(e) {
  let t = [];
  e.includeBlank !== void 0 && t.push(["blank", e.includeBlank ? "1" : "0"]);
  let n = e.values.map((r) => ee("filter", [["val", r]]));
  return n.length === 0 ? ee("filters", t) : G("filters", t, n.join(""));
}
function Nd(e) {
  return ee("filters", [["blank", e.mode === "blank" ? "1" : "0"]]);
}
function Md(e) {
  let t = [];
  e.join === "and" && t.push(["and", "1"]);
  let n = e.conditions.map((r) => ee("customFilter", $d(r)));
  return G("customFilters", t, n.join(""));
}
function Fd(e) {
  let t = e.items.map((n) => {
    let r = [
      ["year", String(n.year)],
      ["dateTimeGrouping", n.dateTimeGrouping],
    ];
    return (
      nt(r, "month", n.month),
      nt(r, "day", n.day),
      nt(r, "hour", n.hour),
      nt(r, "minute", n.minute),
      nt(r, "second", n.second),
      ee("dateGroupItem", r)
    );
  });
  return G("filters", [], t.join(""));
}
function Dd(e) {
  return ee("colorFilter", [
    ["dxfId", String(e.dxfId)],
    ["cellColor", e.cellColor ? "1" : "0"],
  ]);
}
function Pd(e) {
  let t = [["type", e.type]];
  return (
    nt(t, "val", e.val),
    nt(t, "maxVal", e.maxVal),
    wo(t, "valIso", e.valIso),
    wo(t, "maxValIso", e.maxValIso),
    ee("dynamicFilter", t)
  );
}
function Ed(e) {
  let t = [
    ["top", e.top ? "1" : "0"],
    ["percent", e.percent ? "1" : "0"],
    ["val", String(e.value)],
  ];
  return (nt(t, "filterVal", e.filterValue), ee("top10", t));
}
function Wd(e) {
  let t = [];
  return (
    wo(t, "iconSet", e.iconSet),
    e.iconId !== void 0 && t.push(["iconId", String(e.iconId)]),
    ee("iconFilter", t)
  );
}
function $d(e) {
  switch (e.operator) {
    case "equals":
      return [
        ["operator", "equal"],
        ["val", String(e.value)],
      ];
    case "notEquals":
      return [
        ["operator", "notEqual"],
        ["val", String(e.value)],
      ];
    case "greaterThan":
      return [
        ["operator", "greaterThan"],
        ["val", String(e.value)],
      ];
    case "greaterThanOrEqual":
      return [
        ["operator", "greaterThanOrEqual"],
        ["val", String(e.value)],
      ];
    case "lessThan":
      return [
        ["operator", "lessThan"],
        ["val", String(e.value)],
      ];
    case "lessThanOrEqual":
      return [
        ["operator", "lessThanOrEqual"],
        ["val", String(e.value)],
      ];
    case "contains":
      return [
        ["operator", "equal"],
        ["val", `*${Gn(e.value)}*`],
      ];
    case "notContains":
      return [
        ["operator", "notEqual"],
        ["val", `*${Gn(e.value)}*`],
      ];
    case "beginsWith":
      return [
        ["operator", "equal"],
        ["val", `${Gn(e.value)}*`],
      ];
    case "endsWith":
      return [
        ["operator", "equal"],
        ["val", `*${Gn(e.value)}`],
      ];
  }
}
function Co(e) {
  let t = L(e.range),
    { startRow: n, endRow: r } = O(t),
    o = e.conditions.map((i) =>
      ee("sortCondition", [
        ["ref", me(n, i.columnNumber, r, i.columnNumber)],
        ...(i.descending ? [["descending", "1"]] : []),
      ]),
    );
  return G("sortState", [["ref", t]], o.join(""));
}
function gt(e, t, n) {
  let r = L(e),
    o = [...n],
    i = o.findIndex(([l]) => l === "ref");
  i === -1 ? o.push(["ref", r]) : (o[i] = ["ref", r]);
  let s = t.map((l) => l.source).join("");
  return s.length === 0 ? ee("autoFilter", o) : G("autoFilter", o, s);
}
function cn(e, t) {
  let n = C(e, "autoFilter");
  if (n) return z(e, n, t);
  let r = Ne(e, [...$s]);
  return e.slice(0, r) + t + e.slice(r);
}
function Gs(e, t) {
  let n = C(e, "sortState");
  if (!t) return n ? z(e, n, "") : e;
  let r = Co(t);
  if (n) return z(e, n, r);
  let o = C(e, "autoFilter");
  if (!o) {
    let i = Ne(e, [...$s]);
    return e.slice(0, i) + r + e.slice(i);
  }
  return e.slice(0, o.end) + r + e.slice(o.end);
}
function ko(e, t) {
  let n = C(e, "autoFilter");
  if (n) return z(e, n, t);
  let r = C(e, "table");
  if (!r) throw new p("Table XML is missing <table>");
  let o = qe(r.innerXml ?? ""),
    i = o.length > 0 ? Vt(r) + o[0].start : Vt(r);
  return e.slice(0, i) + t + e.slice(i);
}
function Xd(e) {
  let t = C(e, "table");
  if (!t) return null;
  let n = b(t, "ref");
  return n ? L(n) : null;
}
function Vd(e) {
  return {
    range: L(e),
    autoFilterAttributes: [],
    rootItems: [],
    sortState: null,
    sortStateLocation: null,
  };
}
function Ks(e) {
  let t = L(e.range),
    n = new Set(),
    r = [...e.columns]
      .map((i) => zd(i, t))
      .sort((i, s) => i.columnNumber - s.columnNumber);
  for (let i of r) {
    if (n.has(i.columnNumber))
      throw new p(`Duplicate autoFilter column: ${i.columnNumber}`);
    n.add(i.columnNumber);
  }
  let o = e.sortState ? Ld(e.sortState, t) : null;
  return { range: t, columns: r, sortState: o };
}
function zd(e, t) {
  switch ((dn(e.columnNumber, t), e.kind)) {
    case "values":
      return {
        columnNumber: e.columnNumber,
        kind: "values",
        values: [...e.values],
        ...(e.includeBlank !== void 0 ? { includeBlank: e.includeBlank } : {}),
      };
    case "blank":
      return { columnNumber: e.columnNumber, kind: "blank", mode: e.mode };
    case "custom":
      if (e.conditions.length === 0 || e.conditions.length > 2)
        throw new p(
          `Invalid custom autoFilter condition count for column ${e.columnNumber}`,
        );
      return {
        columnNumber: e.columnNumber,
        kind: "custom",
        join: e.join,
        conditions: e.conditions.map((n) => ({ ...n })),
      };
    case "dateGroup":
      if (e.items.length === 0)
        throw new p(
          `Date-group autoFilter column must include at least one item: ${e.columnNumber}`,
        );
      return {
        columnNumber: e.columnNumber,
        kind: "dateGroup",
        items: e.items.map((n) => ({ ...n })),
      };
    case "color":
      if (!Number.isInteger(e.dxfId) || e.dxfId < 0)
        throw new p(
          `Invalid color autoFilter dxfId for column ${e.columnNumber}`,
        );
      return {
        columnNumber: e.columnNumber,
        kind: "color",
        dxfId: e.dxfId,
        cellColor: e.cellColor,
      };
    case "dynamic":
      return {
        columnNumber: e.columnNumber,
        kind: "dynamic",
        type: e.type,
        ...(e.val !== void 0 ? { val: e.val } : {}),
        ...(e.maxVal !== void 0 ? { maxVal: e.maxVal } : {}),
        ...(e.valIso !== void 0 ? { valIso: e.valIso } : {}),
        ...(e.maxValIso !== void 0 ? { maxValIso: e.maxValIso } : {}),
      };
    case "top10":
      return {
        columnNumber: e.columnNumber,
        kind: "top10",
        top: e.top,
        percent: e.percent,
        value: e.value,
        ...(e.filterValue !== void 0 ? { filterValue: e.filterValue } : {}),
      };
    case "icon":
      if (e.iconId !== void 0 && (!Number.isInteger(e.iconId) || e.iconId < 0))
        throw new p(
          `Invalid icon autoFilter iconId for column ${e.columnNumber}`,
        );
      return {
        columnNumber: e.columnNumber,
        kind: "icon",
        ...(e.iconSet !== void 0 ? { iconSet: e.iconSet } : {}),
        ...(e.iconId !== void 0 ? { iconId: e.iconId } : {}),
      };
    default:
      return e;
  }
}
function Ld(e, t) {
  let n = L(e.range);
  for (let r of e.conditions) dn(r.columnNumber, t);
  return { range: n, conditions: e.conditions.map((r) => ({ ...r })) };
}
function dn(e, t) {
  if (!tr(e, t)) throw new p(`AutoFilter column ${e} is outside range ${L(t)}`);
}
function tr(e, t) {
  let { startColumn: n, endColumn: r } = O(t);
  return e >= n && e <= r;
}
function Zs(e, t) {
  let n = null;
  for (let r = 0; r < e.length; r += 1) {
    let o = e[r];
    if (o.kind === "column") {
      if (o.columnNumber > t.columnNumber) {
        e.splice(r, 0, t);
        return;
      }
      continue;
    }
    n === null && (n = r);
  }
  e.splice(n ?? e.length, 0, t);
}
function Ys(e, t) {
  let n = e.findIndex((r) => r.kind === "raw");
  e.splice(n === -1 ? e.length : n, 0, t);
}
function Od(e, t, n, r, o, i) {
  let s = A(e.attributesSource),
    l = s.findIndex(([d]) => d === "colId");
  if (l === -1) return e.source;
  let a = Number(s[l]?.[1] ?? "");
  if (!Number.isInteger(a) || a < 0) return e.source;
  let u = t + a,
    c = i === "shift" ? Hd(u, r, o) : _d(u, r, o);
  if (c === null || c < n) return null;
  let f = [...s];
  return (
    (f[l] = ["colId", String(c - n)]),
    e.innerXml === null
      ? ee("filterColumn", f)
      : G("filterColumn", f, e.innerXml)
  );
}
function Bd(e, t) {
  let n = A(e.attributesSource),
    r = n.findIndex(([l]) => l === "ref");
  if (r === -1) return null;
  let o = n[r]?.[1] ?? "",
    i = t(L(o));
  if (i === null) return null;
  let s = [...n];
  return (
    (s[r] = ["ref", i]),
    e.innerXml === null
      ? ee("sortCondition", s)
      : G("sortCondition", s, e.innerXml)
  );
}
function Ud(e, t, n) {
  let r = C(e, "filterColumn");
  if (!r) return e;
  let { startColumn: o } = O(n),
    s = [...A(r.attributesSource)],
    l = s.findIndex(([u]) => u === "colId"),
    a = String(t - o);
  return (
    l === -1 ? s.push(["colId", a]) : (s[l] = ["colId", a]),
    r.innerXml === null
      ? ee("filterColumn", s)
      : G("filterColumn", s, r.innerXml)
  );
}
function Qs(e, t) {
  let n = L(t),
    { startRow: r, endRow: o } = O(n),
    i = qe(e.innerXml ?? ""),
    s = 0,
    l = i
      .map((a) => {
        if (a.tagName !== "sortCondition") return a.source;
        let u = b(a, "ref");
        if (!u) return null;
        let { startColumn: c } = O(L(u));
        if (!tr(c, n)) return null;
        s += 1;
        let d = [...A(a.attributesSource)],
          m = d.findIndex(([g]) => g === "ref"),
          h = me(r, c, o, c);
        return (
          m === -1 ? d.push(["ref", h]) : (d[m] = ["ref", h]),
          a.innerXml === null
            ? ee("sortCondition", d)
            : G("sortCondition", d, a.innerXml)
        );
      })
      .filter((a) => a !== null)
      .join("");
  return s === 0 ? null : Zn(e, "sortState", n, l);
}
function Zn(e, t, n, r) {
  let o = A(e.attributesSource),
    i = o.findIndex(([l]) => l === "ref"),
    s = [...o];
  return (
    i === -1 ? s.push(["ref", n]) : (s[i] = ["ref", n]),
    r === null || r.length === 0 ? ee(t, s) : G(t, s, r)
  );
}
function Hd(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function _d(e, t, n) {
  return t <= 0 || n <= 0
    ? e
    : e >= t && e <= t + n - 1
      ? null
      : e > t + n - 1
        ? e - n
        : e;
}
function nt(e, t, n) {
  n !== void 0 && e.push([t, String(n)]);
}
function wo(e, t, n) {
  n !== void 0 && e.push([t, n]);
}
function tt(e, t) {
  let n = b(e, t);
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isInteger(r) ? r : null;
}
function Yn(e, t) {
  let n = b(e, t);
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isFinite(r) ? r : null;
}
function zt(e) {
  return e === void 0 ? null : e === "1" || e.toLowerCase() === "true";
}
function jd(e) {
  return (
    e === "year" ||
    e === "month" ||
    e === "day" ||
    e === "hour" ||
    e === "minute" ||
    e === "second"
  );
}
function Gn(e) {
  return e.replaceAll("~", "~~").replaceAll("*", "~*").replaceAll("?", "~?");
}
function Kn(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 1) {
    let r = e[n];
    if (r === "~" && n + 1 < e.length) {
      ((t += e[n + 1]), (n += 1));
      continue;
    }
    t += r;
  }
  return t;
}
function qe(e) {
  let t = [],
    n = 0;
  for (; n < e.length;) {
    let r = e.indexOf("<", n);
    if (r === -1) break;
    if (e.startsWith("<!--", r)) {
      let f = e.indexOf("-->", r + 4);
      n = f === -1 ? e.length : f + 3;
      continue;
    }
    if (e.startsWith("<?", r)) {
      let f = e.indexOf("?>", r + 2);
      n = f === -1 ? e.length : f + 2;
      continue;
    }
    if (e[r + 1] === "/") {
      n = r + 2;
      continue;
    }
    let o = e.slice(r + 1).match(/^([A-Za-z_][\w:.-]*)/);
    if (!o) {
      n = r + 1;
      continue;
    }
    let i = o[1];
    if (!Gd(e, r + 1 + i.length)) {
      n = r + 1 + i.length;
      continue;
    }
    let s = qd(e, r + 1);
    if (s === -1) break;
    let l = e.slice(r + 1 + i.length, s);
    if (Kd(l)) {
      (t.push({
        attributesSource: Ws(l),
        end: s + 1,
        innerXml: null,
        selfClosing: !0,
        source: e.slice(r, s + 1),
        start: r,
        tagName: i,
      }),
        (n = s + 1));
      continue;
    }
    let u = `</${i}>`,
      c = e.indexOf(u, s + 1);
    if (c === -1) break;
    (t.push({
      attributesSource: Ws(l),
      end: c + u.length,
      innerXml: e.slice(s + 1, c),
      selfClosing: !1,
      source: e.slice(r, c + u.length),
      start: r,
      tagName: i,
    }),
      (n = c + u.length));
  }
  return t;
}
function qd(e, t) {
  let n = null;
  for (let r = t; r < e.length; r += 1) {
    let o = e.charCodeAt(r);
    if (n !== null) {
      o === n && (n = null);
      continue;
    }
    if (o === 34 || o === 39) {
      n = o;
      continue;
    }
    if (o === 62) return r;
  }
  return -1;
}
function Ws(e) {
  let t = e.length;
  for (; t > 0 && un(e.charCodeAt(t - 1));) t -= 1;
  if (t > 0 && e.charCodeAt(t - 1) === 47)
    for (t -= 1; t > 0 && un(e.charCodeAt(t - 1));) t -= 1;
  let n = 0;
  for (; n < t && un(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function Gd(e, t) {
  if (t >= e.length) return !0;
  let n = e.charCodeAt(t);
  return n === 47 || n === 62 || un(n);
}
function Kd(e) {
  let t = e.length - 1;
  for (; t >= 0 && un(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function un(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
var Zd = ["hyperlink"],
  Yd = [
    "conditionalFormatting",
    "dataValidation",
    "selection",
    "protectedRange",
    "ignoredError",
  ],
  Qd = [
    ["selection", "activeCell"],
    ["pane", "topLeftCell"],
  ];
function To(e, t, n, r, o, i, s) {
  let a = A(t.attributesSource).map(([d, m]) =>
      d === "r"
        ? [d, String(bt(Number(m), i, s))]
        : d === "spans"
          ? [d, lm(m, r, o)]
          : [d, m],
    ),
    u = `<row ${v(a)}>`,
    c = "",
    f = t.innerStart;
  for (let d of t.cells)
    ((c += e.slice(f, d.start)),
      (c += Jd(e.slice(d.start, d.end), d, n, r, o, i, s)),
      (f = d.end));
  return ((c += e.slice(f, t.innerEnd)), `${u}${c}</row>`);
}
function nl(e, t, n, r, o) {
  let i = lr(t.rowNumber, r, o),
    s = A(t.attributesSource)
      .filter(([u]) => u !== "r")
      .map(([u, c]) => [u, c]),
    l = [["r", String(i)], ...s];
  if (t.selfClosing || t.cells.length === 0) return `<row ${v(l)}/>`;
  let a = t.cells.map((u) => em(e.slice(u.start, u.end), u, n, r, o));
  return `<row ${v(l)}>${a.join("")}</row>`;
}
function rl(e, t, n, r, o) {
  let i = t.cells
      .filter((c) => !Ao(c.columnNumber, r, o))
      .map((c) => ({
        columnNumber: sr(c.columnNumber, r, o),
        xml: tm(e.slice(c.start, c.end), c, n, r, o),
      })),
    s = A(t.attributesSource)
      .filter(([c]) => c !== "spans")
      .map(([c, f]) => [c, f]);
  if (i.length === 0) return `<row ${v(s)}/>`;
  let l = [...s],
    a = l.findIndex(([c]) => c === "spans"),
    u = `${i[0].columnNumber}:${i[i.length - 1].columnNumber}`;
  return (
    a === -1 ? l.push(["spans", u]) : (l[a] = ["spans", u]),
    `<row ${v(l)}>${i.map((c) => c.xml).join("")}</row>`
  );
}
function ol(e, t, n) {
  return Ot(e, t, n, 0, 0);
}
function il(e, t, n) {
  return Ot(e, 0, 0, t, n);
}
function sl(e, t, n) {
  return Bt(e, t, n, 0, 0);
}
function ll(e, t, n) {
  return Bt(e, 0, 0, t, n);
}
function Ot(e, t, n, r, o) {
  let { startRow: i, endRow: s, startColumn: l, endColumn: a } = O(e);
  return me(bt(i, r, o), Lt(l, t, n), bt(s, r, o), Lt(a, t, n));
}
function Bt(e, t, n, r, o) {
  let { startRow: i, endRow: s, startColumn: l, endColumn: a } = O(e),
    u = nr(l, a, t, n),
    c = nr(i, s, r, o);
  return !u || !c ? null : me(c.start, u.start, c.end, u.end);
}
function mn(e, t, n, r, o, i) {
  let s = (a) => (i === "shift" ? Ot(a, t, n, r, o) : Bt(a, t, n, r, o)),
    l = e;
  ((l = Ie(l, "autoFilter", (a) => Jn(a, s, t, n, i) ?? "")),
    (l = Ie(l, "sortState", (a) => er(a, s) ?? "")));
  for (let a of Zd) l = Js(l, a, "ref", !1, s);
  for (let a of Yd) l = Js(l, a, "sqref", !0, s);
  for (let [a, u] of Qd) l = im(l, a, u, i, t, n, r, o);
  return (
    (l = rm(l, "dataValidations", "dataValidation", "count")),
    (l = om(l, "hyperlinks", "hyperlink")),
    l
  );
}
function Ut(e, t, n, r, o, i, s = !0) {
  let l = "",
    a = 0,
    u = !1;
  for (; a < e.length;) {
    let c = e[a];
    if (c === '"') {
      if (((l += c), u && e[a + 1] === '"')) {
        ((l += '"'), (a += 2));
        continue;
      }
      ((u = !u), (a += 1));
      continue;
    }
    if (u) {
      ((l += c), (a += 1));
      continue;
    }
    let f = e.slice(a),
      d = f.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      ),
      m = e[a - 1];
    if (d) {
      let [F, P, ne, E, K, J, re, fe, ie, I, R] = d;
      if (!rr(P, t, s, m) || (re !== void 0 && !St(re, t))) {
        ((l += F), (a += F.length));
        continue;
      }
      let M = Lt(Be(E), n, r),
        B = Lt(Be(ie), n, r),
        se = bt(Number(J), o, i),
        be = bt(Number(R), o, i),
        Ae = `${P ?? ""}${ne}${Se(M)}${K}${se}`,
        ht = `${re ?? ""}${fe}${Se(B)}${I}${be}`;
      ((l += `${Ae}:${ht}`), (a += F.length));
      continue;
    }
    let h = f.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!h) {
      ((l += c), (a += 1));
      continue;
    }
    let [g, S, w, y, x, k] = h;
    if (!rr(S, t, s, m)) {
      ((l += g), (a += g.length));
      continue;
    }
    let N = Be(y),
      W = Lt(N, n, r),
      X = bt(Number(k), o, i);
    ((l += `${S ?? ""}${w}${Se(W)}${x}${String(X)}`), (a += g.length));
  }
  return l;
}
function wt(e, t, n) {
  if (t === 0 && n === 0) return e;
  let r = "",
    o = 0,
    i = !1;
  for (; o < e.length;) {
    let s = e[o];
    if (s === '"') {
      if (((r += s), i && e[o + 1] === '"')) {
        ((r += '"'), (o += 2));
        continue;
      }
      ((i = !i), (o += 1));
      continue;
    }
    if (i) {
      ((r += s), (o += 1));
      continue;
    }
    if (s === "'") {
      let f = um(e, o);
      if (f) {
        ((r += f), (o += f.length));
        continue;
      }
    }
    let l = e.slice(o),
      a = e[o - 1],
      u = l.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (u && el(a)) {
      let [f, d, m, h, g, S, w, y, x, k, N] = u,
        W = Ro(d, m, h, g, S, t, n),
        X = Ro(w, y, x, k, N, t, n);
      ((r += W === null || X === null ? "#REF!" : `${W}:${X}`),
        (o += f.length));
      continue;
    }
    let c = l.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (c && el(a)) {
      let [f, d, m, h, g, S] = c,
        w = Ro(d, m, h, g, S, t, n);
      ((r += w ?? "#REF!"), (o += f.length));
      continue;
    }
    ((r += s), (o += 1));
  }
  return r;
}
function Ht(e, t, n, r, o, i, s = !0) {
  let l = "",
    a = 0,
    u = !1;
  for (; a < e.length;) {
    let c = e[a];
    if (c === '"') {
      if (((l += c), u && e[a + 1] === '"')) {
        ((l += '"'), (a += 2));
        continue;
      }
      ((u = !u), (a += 1));
      continue;
    }
    if (u) {
      ((l += c), (a += 1));
      continue;
    }
    let f = e.slice(a),
      d = f.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (d) {
      let [X, F, P, ne, E, K, J, re, fe, ie, I] = d,
        R = e[a - 1];
      if (!rr(F, t, s, R) || (J !== void 0 && !St(J, t))) {
        ((l += X), (a += X.length));
        continue;
      }
      let M = nr(Be(ne), Be(fe), n, r),
        B = nr(Number(K), Number(I), o, i);
      if (!M || !B) l += "#REF!";
      else {
        let se = `${F ?? ""}${P}${Se(M.start)}${E}${B.start}`,
          Ae = `${J ?? ""}${re}${Se(M.end)}${ie}${B.end}`;
        l += `${se}:${Ae}`;
      }
      a += X.length;
      continue;
    }
    let m = f.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!m) {
      ((l += c), (a += 1));
      continue;
    }
    let [h, g, S, w, y, x] = m,
      k = e[a - 1];
    if (!rr(g, t, s, k)) {
      ((l += h), (a += h.length));
      continue;
    }
    let N = Be(w),
      W = Number(x);
    (Ao(N, n, r) || cl(W, o, i)
      ? (l += "#REF!")
      : (l += `${g ?? ""}${S}${Se(sr(N, n, r))}${y}${lr(W, o, i)}`),
      (a += h.length));
  }
  return l;
}
function or(e, t) {
  let n = "",
    r = 0,
    o = !1;
  for (; r < e.length;) {
    let i = e[r];
    if (i === '"') {
      if (((n += i), o && e[r + 1] === '"')) {
        ((n += '"'), (r += 2));
        continue;
      }
      ((o = !o), (r += 1));
      continue;
    }
    if (o) {
      ((n += i), (r += 1));
      continue;
    }
    let s = e.slice(r),
      l = s.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (l) {
      let [f, d, , , , , m] = l;
      (St(d, t) || St(m, t) ? (n += "#REF!") : (n += f), (r += f.length));
      continue;
    }
    let a = s.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!a) {
      ((n += i), (r += 1));
      continue;
    }
    let [u, c] = a;
    ((n += St(c, t) ? "#REF!" : u), (r += u.length));
  }
  return n;
}
function ir(e, t, n) {
  let r = "",
    o = 0,
    i = !1;
  for (; o < e.length;) {
    let s = e[o];
    if (s === '"') {
      if (((r += s), i && e[o + 1] === '"')) {
        ((r += '"'), (o += 2));
        continue;
      }
      ((i = !i), (o += 1));
      continue;
    }
    if (i) {
      ((r += s), (o += 1));
      continue;
    }
    let l = e.slice(o),
      a = l.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (a) {
      let [w, y, x, k, N, W, X, F, P, ne, E] = a,
        K = vo(y, t, n),
        J = vo(X, t, n);
      ((r +=
        K === y && J === X
          ? w
          : `${K ?? ""}${x}${k}${N}${W}:${J ?? ""}${F}${P}${ne}${E}`),
        (o += w.length));
      continue;
    }
    let u = l.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!u) {
      ((r += s), (o += 1));
      continue;
    }
    let [c, f, d, m, h, g] = u,
      S = vo(f, t, n);
    ((r += S === f ? c : `${S ?? ""}${d}${m}${h}${g}`), (o += c.length));
  }
  return r;
}
function Jd(e, t, n, r, o, i, s) {
  let a = A(t.attributesSource).map(([m, h]) =>
      m === "r" ? [m, ul(h, r, o, i, s)] : [m, h],
    ),
    u = `<c ${v(a)}`;
  if (!e.includes("</c>")) return `${u}/>`;
  let c = e.indexOf(">") + 1,
    f = e.lastIndexOf("</c>"),
    d = e.slice(c, f);
  return (
    (d = Ie(d, "f", (m) => {
      let g = A(m.attributesSource).map(([y, x]) =>
          y === "ref" ? [y, Ot(x, r, o, i, s)] : [y, x],
        ),
        S = v(g),
        w = Ut($(m.innerXml ?? ""), n, r, o, i, s);
      return `<f${S ? ` ${S}` : ""}>${D(w)}</f>`;
    })),
    `${u}>${d}</c>`
  );
}
function em(e, t, n, r, o) {
  let i = A(t.attributesSource).map(([s, l]) => {
    if (s === "r") {
      let { columnNumber: a, rowNumber: u } = Z(l);
      return [s, U(lr(u, r, o), a)];
    }
    return [s, l];
  });
  return al(e, i, n, 0, 0, r, o);
}
function tm(e, t, n, r, o) {
  let i = A(t.attributesSource).map(([s, l]) => {
    if (s === "r") {
      let { rowNumber: a, columnNumber: u } = Z(l);
      return [s, U(a, sr(u, r, o))];
    }
    return [s, l];
  });
  return al(e, i, n, r, o, 0, 0);
}
function al(e, t, n, r, o, i, s) {
  let l = `<c ${v(t)}`;
  if (!e.includes("</c>")) return `${l}/>`;
  let a = e.indexOf(">") + 1,
    u = e.lastIndexOf("</c>"),
    c = e.slice(a, u);
  return (
    (c = Ie(c, "f", (f) => {
      let m = A(f.attributesSource).map(([S, w]) => {
          if (S === "ref") {
            let y = Bt(w, r, o, i, s);
            return y === null ? [S, "#REF!"] : [S, y];
          }
          return [S, w];
        }),
        h = Ht($(f.innerXml ?? ""), n, r, o, i, s),
        g = v(m);
      return `<f${g ? ` ${g}` : ""}>${D(h)}</f>`;
    })),
    `${l}>${c}</c>`
  );
}
function ul(e, t, n, r, o) {
  let { rowNumber: i, columnNumber: s } = Z(e);
  return U(bt(i, r, o), Lt(s, t, n));
}
function Lt(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function bt(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function sr(e, t, n) {
  return t <= 0 || n <= 0 ? e : e > t + n - 1 ? e - n : e;
}
function lr(e, t, n) {
  return t <= 0 || n <= 0 ? e : e > t + n - 1 ? e - n : e;
}
function Ao(e, t, n) {
  return t > 0 && e >= t && e <= t + n - 1;
}
function cl(e, t, n) {
  return t > 0 && e >= t && e <= t + n - 1;
}
function nr(e, t, n, r) {
  if (n <= 0 || r <= 0) return { start: e, end: t };
  let o = n + r - 1;
  if (t < n) return { start: e, end: t };
  if (e > o) return { start: e - r, end: t - r };
  let i = e < n,
    s = t > o;
  if (!i && !s) return null;
  let l = i ? e : n,
    a = s ? t - r : o >= e ? n - 1 : t;
  return l > a ? null : { start: l, end: a };
}
function Js(e, t, n, r, o) {
  let i = new RegExp(
    `<${le(t)}\\b([^>]*?)(\\/>|>[\\s\\S]*?<\\/${le(t)}>)`,
    "g",
  );
  return e.replace(i, (s, l, a) => {
    let u = A(l),
      c = u.findIndex(([y]) => y === n);
    if (c === -1) return s;
    let f = u[c]?.[1] ?? "",
      d = nm(f, r, o);
    if (d === f) return s;
    if (d === null) return "";
    let m = [...u];
    m[c] = [n, d];
    let h = v(m),
      g = h.length > 0 ? `<${t} ${h}` : `<${t}`;
    if (a === "/>") return `${g}/>`;
    let S = `</${t}>`,
      w = a.slice(1, -S.length);
    return `${g}>${w}${S}`;
  });
}
function nm(e, t, n) {
  if (t) {
    let r = e
      .trim()
      .split(/\s+/)
      .filter((o) => o.length > 0)
      .map((o) => n(o))
      .filter((o) => o !== null);
    return r.length > 0 ? r.join(" ") : null;
  }
  return n(e);
}
function rm(e, t, n, r) {
  let o = new RegExp(`<${le(t)}\\b([^>]*)>([\\s\\S]*?)<\\/${le(t)}>`, "g");
  return e.replace(o, (i, s, l) => {
    let a = l.match(new RegExp(`<${le(n)}\\b`, "g")) ?? [];
    if (a.length === 0) return "";
    let u = A(s),
      c = u.findIndex(([m]) => m === r),
      f = [...u];
    c === -1 ? f.push([r, String(a.length)]) : (f[c] = [r, String(a.length)]);
    let d = v(f);
    return `<${t}${d ? ` ${d}` : ""}>${l}</${t}>`;
  });
}
function om(e, t, n) {
  let r = new RegExp(`<${le(t)}\\b([^>]*)>([\\s\\S]*?)<\\/${le(t)}>`, "g");
  return e.replace(r, (o, i, s) =>
    new RegExp(`<${le(n)}\\b`).test(s) ? o : "",
  );
}
function im(e, t, n, r, o, i, s, l) {
  let a = new RegExp(
    `<${le(t)}\\b([^>]*?)(\\/?>|>[\\s\\S]*?<\\/${le(t)}>)`,
    "g",
  );
  return e.replace(a, (u, c, f) => {
    let d = A(c),
      m = d.findIndex(([N]) => N === n);
    if (m === -1) return u;
    let h = d[m]?.[1] ?? "",
      g = r === "shift" ? ul(h, o, i, s, l) : sm(h, o, i, s, l);
    if (g === h) return u;
    let S = [...d];
    g === null ? S.splice(m, 1) : (S[m] = [n, g]);
    let w = v(S),
      y = w.length > 0 ? `<${t} ${w}` : `<${t}`;
    if (f === "/>") return `${y}/>`;
    let x = `</${t}>`,
      k = f.slice(1, -x.length);
    return `${y}>${k}${x}`;
  });
}
function sm(e, t, n, r, o) {
  let { rowNumber: i, columnNumber: s } = Z(e);
  return Ao(s, t, n) || cl(i, r, o) ? null : U(lr(i, r, o), sr(s, t, n));
}
function lm(e, t, n) {
  let r = e.match(/^(\d+):(\d+)$/);
  if (!r) return e;
  let o = Number(r[1]),
    i = Number(r[2]);
  return `${o >= t ? o + n : o}:${i >= t ? i + n : i}`;
}
function rr(e, t, n, r) {
  return e ? St(e, t) : n && !(r && /[A-Za-z0-9_.]/.test(r));
}
function el(e) {
  return !(e && /[A-Za-z0-9_.]/.test(e));
}
function St(e, t) {
  if (!e) return !1;
  let n = e.slice(0, -1),
    r =
      n.startsWith("'") && n.endsWith("'")
        ? n.slice(1, -1).replaceAll("''", "'")
        : n;
  return tl(r) === tl(t);
}
function vo(e, t, n) {
  return St(e, t) ? `${am(n)}!` : e;
}
function am(e) {
  return /^[A-Za-z_][A-Za-z0-9_.]*$/.test(e)
    ? e
    : `'${e.replaceAll("'", "''")}'`;
}
function um(e, t) {
  let n = t + 1;
  for (; n < e.length;) {
    if (e[n] !== "'") {
      n += 1;
      continue;
    }
    if (e[n + 1] === "'") {
      n += 2;
      continue;
    }
    return e[n + 1] === "!" ? e.slice(t, n + 2) : null;
  }
  return null;
}
function Ro(e, t, n, r, o, i, s) {
  let l = t === "$" ? Be(n) : Be(n) + i,
    a = r === "$" ? Number(o) : Number(o) + s;
  return l < 1 || a < 1 ? null : `${e ?? ""}${t}${Se(l)}${r}${String(a)}`;
}
function tl(e) {
  return e.toUpperCase();
}
function Io(e) {
  return e
    ? e.snapshot
    : {
        exists: !1,
        error: null,
        formula: null,
        rawType: null,
        styleId: null,
        type: "missing",
        value: null,
      };
}
function xt(e, t) {
  let n = t.indexOf("<sheetData");
  if (n === -1) throw new p("Worksheet is missing <sheetData>");
  let r = t.indexOf(">", n),
    o = t.indexOf("</sheetData>", r + 1);
  if (r === -1 || o === -1) throw new p("Worksheet is missing <sheetData>");
  let i = r + 1,
    s = o,
    l = new Map(),
    a = [],
    u = 0,
    c = !0,
    f = i;
  for (; f < s;) {
    let d = t.indexOf("<row", f);
    if (d === -1 || d >= s) break;
    let m = t.indexOf(">", d + 4);
    if (m === -1 || m >= s) break;
    let h = t.slice(d + 4, m),
      g = Fo(h),
      S = g.selfClosing,
      w = g.attributesSource,
      y = g.rowNumberText,
      x = S ? m + 1 : t.indexOf("</row>", m + 1);
    if (!y || x === -1) {
      f = m + 1;
      continue;
    }
    let k = Number(y),
      N = S ? x : m + 1,
      W = x,
      X = {
        start: d,
        end: S ? x : x + Sm.length,
        attributesSource: w,
        selfClosing: S,
        rowNumber: k,
        innerStart: N,
        innerEnd: W,
        cells: [],
        cellsByColumn: [],
        maxColumnNumber: 0,
      };
    if (!S) {
      let F = N,
        P = 0,
        ne = !0;
      for (; F < W;) {
        let E = t.indexOf("<c", F);
        if (E === -1 || E >= W) break;
        let K = t.indexOf(">", E + 2);
        if (K === -1 || K > W) break;
        let J = t.slice(E + 2, K),
          re = gn(J),
          fe = re.selfClosing,
          ie = re.attributesSource,
          I = re.addressSource,
          R = fe ? K + 1 : t.indexOf(dl, K + 1);
        if (!I || R === -1) {
          F = K + 1;
          continue;
        }
        let M = I.toUpperCase(),
          B = gm(M),
          se = fe ? R : K + 1,
          be = R,
          Ae = re.rawType,
          ht = re.styleIdText === void 0 ? null : Number(re.styleIdText),
          Je = pn(e, Ae, ht, t, se, be),
          pt = {
            address: M,
            start: E,
            end: fe ? R : R + dl.length,
            attributesSource: ie,
            formulaAttributesSource: Je.formulaAttributesSource,
            innerStart: se,
            innerEnd: be,
            rawType: Ae,
            snapshot: Je.snapshot,
            styleId: ht,
            rowNumber: k,
            columnNumber: B,
          };
        (X.cells.push(pt),
          (X.cellsByColumn[B] = pt),
          B < P && (ne = !1),
          (P = B),
          (F = pt.end));
      }
      ne || X.cells.sort((E, K) => E.columnNumber - K.columnNumber);
    }
    (l.set(k, X), a.push(k), k < u && (c = !1), (u = k), (f = X.end));
  }
  return (
    c || a.sort((d, m) => d - m),
    pm(l, a),
    {
      xml: t,
      rows: l,
      rowNumbers: a,
      usedBounds: No(l, a),
      sheetDataInnerStart: i,
      sheetDataInnerEnd: s,
    }
  );
}
function hn(e, t) {
  let { rowNumber: n, columnNumber: r } = Mo(t);
  return e.rows.get(n)?.cellsByColumn[r];
}
function cm(e) {
  if (e.length === 0) return { hasUsedCells: !1, maxColumnNumber: 0 };
  let t = -1;
  for (let r = e.length - 1; r >= 0; r -= 1)
    if (fl(e[r]?.snapshot)) {
      t = r;
      break;
    }
  if (t === -1) {
    let r = e[0]?.columnNumber ?? 0;
    for (let o = 1; o < e.length; o += 1) {
      let i = e[o]?.columnNumber ?? 0;
      if (i > r + 1) break;
      r = i;
    }
    return { hasUsedCells: !1, maxColumnNumber: r };
  }
  let n = e[t]?.columnNumber ?? 0;
  for (let r = t + 1; r < e.length; r += 1) {
    let o = e[r];
    if (!o || fl(o.snapshot) || o.columnNumber > n + 1) break;
    n = o.columnNumber;
  }
  return { hasUsedCells: !0, maxColumnNumber: n };
}
function No(e, t) {
  let n = Number.POSITIVE_INFINITY,
    r = 0,
    o = Number.POSITIVE_INFINITY,
    i = 0,
    s = !1;
  for (let l of t) {
    let a = e.get(l);
    if (!a) continue;
    let u = cm(a.cells);
    ((a.maxColumnNumber = u.maxColumnNumber),
      a.maxColumnNumber > 0 &&
        ((o = Math.min(o, a.cells[0]?.columnNumber ?? a.maxColumnNumber)),
        (i = Math.max(i, a.maxColumnNumber))),
      u.hasUsedCells && ((s = !0), (n = Math.min(n, l)), (r = Math.max(r, l))));
  }
  return s ? { minRow: n, maxRow: r, minColumn: o, maxColumn: i } : null;
}
function fl(e) {
  return e !== void 0 && (e.type === "formula" || e.value !== null);
}
function Mo(e) {
  let t = 0,
    n = 0,
    r = 0;
  for (; r < e.length;) {
    let o = e.charCodeAt(r);
    if (o === 36) {
      r += 1;
      continue;
    }
    if ((o >= 97 && o <= 122 && (o -= 32), o < 65 || o > 90)) break;
    ((t = t * 26 + (o - 64)), (r += 1));
  }
  for (; r < e.length;) {
    let o = e.charCodeAt(r);
    if (o === 36) {
      r += 1;
      continue;
    }
    if (o < 48 || o > 57) throw new p(`Invalid cell address: ${e}`);
    ((n = n * 10 + (o - 48)), (r += 1));
  }
  if (t === 0 || n === 0) throw new p(`Invalid cell address: ${e}`);
  return { rowNumber: n, columnNumber: t };
}
function fm(e, t, n, r, o) {
  if (t === "inlineStr") return r ?? "";
  if (t === "str") return n !== void 0 ? $(n) : o ? "" : null;
  if (t === "s") {
    let s = n;
    return s ? e.getSharedString(Number(s)) : null;
  }
  if (t === "b") return n === "1";
  if (t === "e") return n === void 0 ? null : $(n);
  if (n === void 0) return null;
  let i = Number(n);
  return Number.isFinite(i) ? i : $(n);
}
function pn(e, t, n, r, o, i) {
  let {
      formulaAttributesSource: s,
      formulaSource: l,
      hasSelfClosingValue: a,
      valueSource: u,
    } = hm(r, o, i),
    c = t === "inlineStr" ? So(r.slice(o, i)) : null,
    f = l === null ? null : $(l),
    d = fm(e, t, u, c, a),
    m = dm(t, u);
  return f !== null
    ? {
        formulaAttributesSource: s,
        snapshot: {
          exists: !0,
          error: m,
          formula: f,
          rawType: t,
          styleId: n,
          type: "formula",
          value: d,
        },
      }
    : {
        formulaAttributesSource: s,
        snapshot: {
          exists: !0,
          error: m,
          formula: null,
          rawType: t,
          styleId: n,
          type:
            m !== null
              ? "error"
              : d === null
                ? "blank"
                : typeof d == "string"
                  ? "string"
                  : typeof d == "number"
                    ? "number"
                    : "boolean",
          value: d,
        },
      };
}
function dm(e, t) {
  if (e !== "e" || t === void 0) return null;
  let n = $(t);
  return { code: wm[n] ?? null, text: n };
}
function Fo(e) {
  let t = Po(e),
    n = Do(e);
  return { attributesSource: n, rowNumberText: mm(n, "r"), selfClosing: t };
}
function gn(e) {
  let t = Po(e),
    n = Do(e),
    r,
    o = null,
    i,
    s = 0;
  for (; s < n.length;) {
    for (; s < n.length && Me(n.charCodeAt(s));) s += 1;
    let l = s;
    for (; s < n.length;) {
      let m = n.charCodeAt(s);
      if (m === 61 || Me(m)) break;
      s += 1;
    }
    if (s <= l) break;
    let a = n.slice(l, s);
    for (; s < n.length && Me(n.charCodeAt(s));) s += 1;
    if (n.charCodeAt(s) !== 61) {
      for (; s < n.length && !Me(n.charCodeAt(s));) s += 1;
      continue;
    }
    for (s += 1; s < n.length && Me(n.charCodeAt(s));) s += 1;
    let u = n.charCodeAt(s);
    if (u !== 34 && u !== 39) continue;
    let c = s + 1,
      f = n.indexOf(String.fromCharCode(u), c);
    if (f === -1) break;
    let d = n.slice(c, f);
    (a === "r" ? (r = d) : a === "t" ? (o = d) : a === "s" && (i = d),
      (s = f + 1));
  }
  return {
    addressSource: r,
    attributesSource: n,
    rawType: o,
    selfClosing: t,
    styleIdText: i,
  };
}
function Do(e) {
  let t = e.length;
  for (; t > 0 && Me(e.charCodeAt(t - 1));) t -= 1;
  for (
    e.charCodeAt(t - 1) === 47 && (t -= 1);
    t > 0 && Me(e.charCodeAt(t - 1));
  )
    t -= 1;
  let n = 0;
  for (; n < t && Me(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function Po(e) {
  let t = e.length - 1;
  for (; t >= 0 && Me(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function mm(e, t) {
  let n = t,
    r = 0;
  for (; r < e.length;) {
    let o = e.indexOf(n, r);
    if (o === -1) return;
    let i = o === 0 ? 32 : e.charCodeAt(o - 1);
    if (bm(i)) {
      let s = o + n.length;
      for (; s < e.length && Me(e.charCodeAt(s));) s += 1;
      if (e.charCodeAt(s) !== 61) {
        r = o + n.length;
        continue;
      }
      for (s += 1; s < e.length && Me(e.charCodeAt(s));) s += 1;
      let l = e.charCodeAt(s);
      if (l !== 34 && l !== 39) {
        r = o + n.length;
        continue;
      }
      let a = s + 1,
        u = e.indexOf(String.fromCharCode(l), a);
      return u === -1 ? void 0 : e.slice(a, u);
    }
    r = o + n.length;
  }
}
function hm(e, t, n) {
  let r = "",
    o = null,
    i,
    s = !1,
    l = t;
  for (; l < n;) {
    let a = e.indexOf("<", l);
    if (a === -1 || a >= n) break;
    let u = e.charCodeAt(a + 1);
    if (u === 47 || u === 33 || u === 63) {
      l = a + 1;
      continue;
    }
    let c = e.indexOf(">", a + 1);
    if (c === -1 || c >= n) break;
    let f = a + 1,
      d = f;
    for (; d < c;) {
      let h = e.charCodeAt(d);
      if (h === 47 || h === 62 || Me(h)) break;
      d += 1;
    }
    let m = e.slice(f, d);
    if (m === "f" || m === "v") {
      let h = Po(e.slice(d, c));
      if ((m === "f" && (r = Do(e.slice(d, c))), m === "v" && h)) s = !0;
      else if (!h) {
        let g = `</${m}>`,
          S = e.indexOf(g, c + 1);
        if (S !== -1 && S < n) {
          let w = e.slice(c + 1, S);
          (m === "f" ? (o = w) : (i = w), (l = S + g.length));
          continue;
        }
      }
    }
    l = c + 1;
  }
  return {
    formulaAttributesSource: r,
    formulaSource: o,
    hasSelfClosingValue: s,
    valueSource: i,
  };
}
function pm(e, t) {
  let n = new Map(),
    r = [];
  for (let o of t) {
    let i = e.get(o);
    if (i)
      for (let s of i.cells) {
        if (s.formulaAttributesSource.length === 0) continue;
        let l = new Map(A(s.formulaAttributesSource));
        if (l.get("t") !== "shared") continue;
        let a = l.get("si");
        if (a) {
          if (
            l.has("ref") ||
            (s.snapshot.formula !== null && s.snapshot.formula.length > 0)
          ) {
            s.snapshot.formula !== null &&
              s.snapshot.formula.length > 0 &&
              n.set(a, {
                columnNumber: s.columnNumber,
                formula: s.snapshot.formula,
                rowNumber: s.rowNumber,
              });
            continue;
          }
          r.push({ cell: s, sharedIndex: a });
        }
      }
  }
  for (let { cell: o, sharedIndex: i } of r) {
    let s = n.get(i);
    if (!s) continue;
    let l = o.snapshot,
      a = o.columnNumber - s.columnNumber,
      u = o.rowNumber - s.rowNumber,
      c;
    ((l.type = "formula"),
      Object.defineProperty(l, "formula", {
        configurable: !0,
        enumerable: !0,
        get() {
          return (
            c === void 0 && (c = wt(s.formula, a, u)),
            Object.getOwnPropertyDescriptor(l, "formula")?.configurable &&
              Object.defineProperty(l, "formula", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: c,
              }),
            c
          );
        },
        set(f) {
          if (Object.isFrozen(l))
            throw new TypeError(
              "Cannot assign formula on a frozen cell snapshot",
            );
          ((c = f),
            Object.getOwnPropertyDescriptor(l, "formula")?.configurable &&
              Object.defineProperty(l, "formula", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: f,
              }));
        },
      }));
  }
}
function gm(e) {
  let t = 0,
    n = 0;
  for (; n < e.length;) {
    let r = e.charCodeAt(n);
    if (r === 36) {
      n += 1;
      continue;
    }
    if ((r >= 97 && r <= 122 && (r -= 32), r < 65 || r > 90)) break;
    ((t = t * 26 + (r - 64)), (n += 1));
  }
  if (t === 0) throw new p(`Invalid cell address: ${e}`);
  return t;
}
function Me(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
function bm(e) {
  return e === 47 || Me(e);
}
var Sm = "</row>",
  dl = "</c>",
  wm = {
    "#NULL!": 0,
    "#DIV/0!": 7,
    "#VALUE!": 15,
    "#REF!": 23,
    "#NAME?": 29,
    "#NUM!": 36,
    "#N/A": 42,
    "#GETTING_DATA": 43,
  };
function Z(e) {
  return Mo(e);
}
function Be(e) {
  let t = 0;
  for (let n of e.toUpperCase()) t = t * 26 + (n.charCodeAt(0) - 64);
  return t;
}
function we(e) {
  if (typeof e == "number") return (hl(e), e);
  if (!/^[A-Z]+$/i.test(e)) throw new p(`Invalid column label: ${e}`);
  return Be(e.toUpperCase());
}
function xm(e) {
  if (!/^[A-Z]+[1-9]\d*$/i.test(e)) throw new p(`Invalid cell address: ${e}`);
}
function H(e) {
  return (xm(e), e.toUpperCase());
}
function L(e) {
  let { startRow: t, endRow: n, startColumn: r, endColumn: o } = O(e);
  return me(t, r, n, o);
}
function xe(e) {
  let t = e
    .trim()
    .split(/\s+/)
    .filter((n) => n.length > 0)
    .map((n) => L(n));
  if (t.length === 0) throw new p(`Invalid sqref: ${e}`);
  return t.join(" ");
}
function O(e) {
  let t = e.toUpperCase(),
    [n, r = t] = t.split(":");
  if (!n || !r) throw new p(`Invalid range reference: ${e}`);
  let o = Z(n),
    i = Z(r);
  return {
    startRow: Math.min(o.rowNumber, i.rowNumber),
    endRow: Math.max(o.rowNumber, i.rowNumber),
    startColumn: Math.min(o.columnNumber, i.columnNumber),
    endColumn: Math.max(o.columnNumber, i.columnNumber),
  };
}
function U(e, t) {
  return `${Se(t)}${e}`;
}
function me(e, t, n, r) {
  let o = U(e, t),
    i = U(n, r);
  return o === i ? o : `${o}:${i}`;
}
function Se(e) {
  hl(e);
  let t = e,
    n = "";
  for (; t > 0;) {
    let r = (t - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (t = Math.floor((t - 1) / 26)));
  }
  return n;
}
function Ge(e, t) {
  let n = Z(e),
    r = Z(t);
  return n.rowNumber - r.rowNumber || n.columnNumber - r.columnNumber;
}
function ml(e, t) {
  let n = O(e),
    r = O(t);
  return (
    n.startRow - r.startRow ||
    n.startColumn - r.startColumn ||
    n.endRow - r.endRow ||
    n.endColumn - r.endColumn
  );
}
function hl(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid column number: ${e}`);
}
function ur() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData></sheetData></worksheet>`;
}
function gl(e, t, n) {
  let r = e.startsWith("#") ? "#" : "",
    o = r ? e.slice(1) : e,
    i = o.indexOf("!");
  if (i === -1) return e;
  let s = o.slice(0, i),
    l =
      s.startsWith("'") && s.endsWith("'")
        ? s.slice(1, -1).replaceAll("''", "'")
        : s;
  return pl(l) !== pl(t) ? e : `${r}${cr(n)}${o.slice(i)}`;
}
function bl(e, t) {
  for (let n of T(e, "Relationship"))
    if (b(n, "Id") === t) return ar(e, n.source, "");
  return e;
}
function Sl(e, t) {
  for (let n of T(e, "Override"))
    if (b(n, "PartName") === `/${t}`) return ar(e, n.source, "");
  return e;
}
function wl(e, t) {
  let n = C(e, "HeadingPairs") !== null,
    r = C(e, "TitlesOfParts") !== null;
  if (!n && !r) return e;
  let o = e;
  if (n) {
    let i = `<HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>${t.length}</vt:i4></vt:variant></vt:vector></HeadingPairs>`,
      s = C(o, "HeadingPairs");
    s && (o = ar(o, s.source, i));
  }
  if (r) {
    let i =
        `<TitlesOfParts><vt:vector size="${t.length}" baseType="lpstr">` +
        t.map((l) => `<vt:lpstr>${D(l)}</vt:lpstr>`).join("") +
        "</vt:vector></TitlesOfParts>",
      s = C(o, "TitlesOfParts");
    s && (o = ar(o, s.source, i));
  }
  return o;
}
function cr(e) {
  return /^[A-Za-z_][A-Za-z0-9_.]*$/.test(e)
    ? e
    : `'${e.replaceAll("'", "''")}'`;
}
function ar(e, t, n) {
  let r = e.indexOf(t);
  if (r === -1) throw new p("XML tag source not found");
  return e.slice(0, r) + n + e.slice(r + t.length);
}
function pl(e) {
  return e.toUpperCase();
}
function fr(e, t, n) {
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function Eo(e, t, n) {
  let r = T(e, t);
  if (r.length === 0) return e;
  let o = "",
    i = 0;
  for (let s of r) ((o += e.slice(i, s.start)), (o += n(s)), (i = s.end));
  return ((o += e.slice(i)), o);
}
function yt(e) {
  return e.toUpperCase();
}
function xl(e, t) {
  return yt(e) === yt(t);
}
function Ct(e, t) {
  let n = yt(t);
  return e.findIndex((r) => yt(r.name) === n);
}
function kt(e, t) {
  let n = _t(e, t);
  if (!n) throw new p(`Sheet not found: ${t}`);
  return n;
}
function _t(e, t) {
  let n = Ct(e, t);
  return n === -1 ? null : (e[n] ?? null);
}
function Wo(e, t) {
  if (t === null) return null;
  let n = Ct(e, t);
  if (n === -1) throw new p(`Sheet not found: ${t}`);
  return n;
}
function yl(e, t, n) {
  return t.filter((r) => n(e, r.relationshipId) === "visible").length;
}
function Cl(e, t) {
  let n = !1,
    r = Eo(e, "f", (o) => {
      let i = $(o.innerXml ?? ""),
        s = t(i);
      if (s === i) return o.source;
      n = !0;
      let l = v(A(o.attributesSource));
      return `<f${l ? ` ${l}` : ""}>${D(s)}</f>`;
    });
  return { changed: n, sheetXml: r };
}
function kl(e, t, n) {
  let r = !1,
    o = Eo(e, "hyperlink", (i) => {
      let s = A(i.attributesSource),
        l = s.findIndex(([d]) => d === "location");
      if (l === -1) return i.source;
      let a = s[l]?.[1] ?? "",
        u = gl(a, t, n);
      if (u === a) return i.source;
      r = !0;
      let c = [...s];
      c[l] = ["location", u];
      let f = v(c);
      return `<hyperlink${f ? ` ${f}` : ""}/>`;
    });
  return { changed: r, sheetXml: o };
}
var Ml = {
    "#NULL!": 0,
    "#DIV/0!": 7,
    "#VALUE!": 15,
    "#REF!": 23,
    "#NAME?": 29,
    "#NUM!": 36,
    "#N/A": 42,
    "#GETTING_DATA": 43,
    "#SPILL!": 44,
    "#CALC!": 45,
    "#FIELD!": 46,
    "#BLOCKED!": 47,
    "#UNKNOWN!": 48,
  },
  ym = Object.keys(Ml).sort((e, t) => t.length - e.length),
  $o = class {
    index = 0;
    tokens;
    constructor(t) {
      this.tokens = Wm(t);
    }
    parse() {
      let t = this.parseComparison();
      return (this.expect("eof"), t);
    }
    parseComparison() {
      let t = this.parseConcat();
      for (; this.matchOperator("=", "<>", "<", ">", "<=", ">=");) {
        let n = this.previous().value,
          r = this.parseConcat();
        t = { kind: "binary", left: t, operator: n, right: r };
      }
      return t;
    }
    parseConcat() {
      let t = this.parseAdditive();
      for (; this.matchOperator("&");) {
        let n = this.previous().value,
          r = this.parseAdditive();
        t = { kind: "binary", left: t, operator: n, right: r };
      }
      return t;
    }
    parseAdditive() {
      let t = this.parseMultiplicative();
      for (; this.matchOperator("+", "-");) {
        let n = this.previous().value,
          r = this.parseMultiplicative();
        t = { kind: "binary", left: t, operator: n, right: r };
      }
      return t;
    }
    parseMultiplicative() {
      let t = this.parsePower();
      for (; this.matchOperator("*", "/");) {
        let n = this.previous().value,
          r = this.parsePower();
        t = { kind: "binary", left: t, operator: n, right: r };
      }
      return t;
    }
    parsePower() {
      let t = this.parseUnary();
      for (; this.matchOperator("^");) {
        let n = this.previous().value,
          r = this.parseUnary();
        t = { kind: "binary", left: t, operator: n, right: r };
      }
      return t;
    }
    parseUnary() {
      if (this.matchOperator("+", "-")) {
        let t = this.previous().value;
        return { kind: "unary", operand: this.parseUnary(), operator: t };
      }
      return this.parsePrimary();
    }
    parsePrimary() {
      let t = this.peek();
      if (this.match("number"))
        return { kind: "number", value: Number(t.value) };
      if (this.match("string")) return { kind: "string", value: t.value };
      if (this.match("error")) return { kind: "error", errorText: t.value };
      if (this.match("lparen")) {
        let i = this.parseComparison();
        return (this.expect("rparen"), i);
      }
      let n = null;
      (t.type === "identifier" || t.type === "quoted_identifier") &&
        this.peek(1).type === "bang" &&
        ((n = t.value), this.advance(), this.advance());
      let r = this.peek();
      if (r.type !== "identifier")
        throw new p(`Unsupported formula token: ${r.value || r.type}`);
      if (n === null && this.peek(1).type === "lparen") {
        let i = r.value;
        (this.advance(), this.expect("lparen"));
        let s = [];
        if (!this.check("rparen"))
          do s.push(this.parseComparison());
          while (this.match("comma"));
        return (
          this.expect("rparen"),
          { kind: "function", arguments: s, name: i }
        );
      }
      let o = r.value;
      if ((this.advance(), n !== null || Am(o))) {
        let i = Al(o);
        if (this.match("colon")) {
          let s = this.expect("identifier");
          return {
            kind: "range",
            endAddress: Al(s.value),
            sheetName: n,
            startAddress: i,
          };
        }
        return { kind: "reference", address: i, sheetName: n };
      }
      return o.toUpperCase() === "TRUE"
        ? { kind: "boolean", value: !0 }
        : o.toUpperCase() === "FALSE"
          ? { kind: "boolean", value: !1 }
          : { kind: "name", name: o };
    }
    check(t) {
      return this.peek().type === t;
    }
    expect(t) {
      let n = this.peek();
      if (n.type !== t)
        throw new p(`Expected ${t} in formula, received ${n.value || n.type}`);
      return ((this.index += 1), n);
    }
    match(t) {
      return this.check(t) ? ((this.index += 1), !0) : !1;
    }
    matchOperator(...t) {
      let n = this.peek();
      return n.type !== "operator" || !t.includes(n.value)
        ? !1
        : ((this.index += 1), !0);
    }
    peek(t = 0) {
      return this.tokens[this.index + t] ?? this.tokens[this.tokens.length - 1];
    }
    previous() {
      return this.tokens[this.index - 1];
    }
    advance() {
      let t = this.peek();
      return ((this.index += 1), t);
    }
  },
  Xo = class {
    workbook;
    astCache = new Map();
    formulaCellCaches = new Map();
    formulaResults = new Map();
    nameResults = new Map();
    activeKeys = [];
    sheets = new Map();
    constructor(t) {
      this.workbook = t;
      for (let n of t.getSheets()) this.sheets.set(yt(n.name), n);
    }
    evaluateFormulaCell(t, n) {
      let r = this.resolveSheetName(t),
        o = Nm(r, n),
        i = this.formulaResults.get(o);
      if (i) return i;
      let s = this.getFormulaCellDefinition(r, n);
      if (!s) return Il(this.requireSheet(r).readCellSnapshot(n));
      if (s.formulaAttributesSource.length > 0)
        throw new p(
          `Unsupported formula shape at ${s.sheetName}!${s.address}: <f ${s.formulaAttributesSource}>`,
        );
      this.enterStack(
        o,
        `Circular formula reference: ${s.sheetName}!${s.address}`,
      );
      try {
        let l = this.evaluateExpression(s.formula, s.sheetName),
          a = ke(l);
        return (this.formulaResults.set(o, a), a);
      } finally {
        this.leaveStack(o);
      }
    }
    evaluateExpression(t, n) {
      let r = this.resolveSheetName(n),
        o = t.startsWith("=") ? t.slice(1) : t,
        i = this.getParsedAst(o);
      return this.evaluateNode(i, r);
    }
    getFormulaResults() {
      return this.formulaResults;
    }
    listFormulaAddresses(t) {
      return [...this.getFormulaCellsForSheet(this.resolveSheetName(t)).keys()];
    }
    enterStack(t, n) {
      if (this.activeKeys.includes(t)) throw new p(n);
      this.activeKeys.push(t);
    }
    evaluateFunction(t, n) {
      let r = t.name.toUpperCase();
      switch (r) {
        case "IF": {
          if (t.arguments.length < 2 || t.arguments.length > 3)
            throw new p("IF expects two or three arguments");
          let l = ke(this.evaluateNode(t.arguments[0], n));
          if (l.error !== null) return V(l);
          let a = bn(l) ? 1 : 2;
          return t.arguments[a]
            ? this.evaluateNode(t.arguments[a], n)
            : V({ error: null, value: null });
        }
        case "LEN": {
          if (t.arguments.length !== 1) throw new p("LEN expects one argument");
          let l = ke(this.evaluateNode(t.arguments[0], n));
          return l.error !== null
            ? V(l)
            : V({ error: null, value: jt(l).length });
        }
        case "NOT": {
          if (t.arguments.length !== 1) throw new p("NOT expects one argument");
          let l = ke(this.evaluateNode(t.arguments[0], n));
          return l.error !== null ? V(l) : V({ error: null, value: !bn(l) });
        }
        case "MATCH":
          return this.evaluateMatchFunction(t, n);
        case "VLOOKUP":
          return this.evaluateVlookupFunction(t, n);
      }
      let o = t.arguments.map((l) => this.evaluateNode(l, n)),
        i = o.flatMap(El),
        s = Mm(i);
      if (s) return V(s);
      switch (r) {
        case "AND":
          return V({ error: null, value: o.every((l) => bn(ke(l))) });
        case "AVERAGE": {
          let l = dr(o, { ignoreText: !0, includeBlankAsZero: !1 });
          return Array.isArray(l)
            ? l.length === 0
              ? V(he("#DIV/0!"))
              : V({
                  error: null,
                  value: l.reduce((a, u) => a + u, 0) / l.length,
                })
            : V(l);
        }
        case "CONCAT":
        case "CONCATENATE":
          return V({ error: null, value: i.map(jt).join("") });
        case "COUNT":
          return V({
            error: null,
            value: i.filter((l) => typeof l.value == "number").length,
          });
        case "COUNTA":
          return V({
            error: null,
            value: i.filter((l) => l.value !== null).length,
          });
        case "MAX": {
          let l = dr(o, { ignoreText: !0, includeBlankAsZero: !1 });
          return Array.isArray(l)
            ? V({ error: null, value: l.length === 0 ? 0 : Math.max(...l) })
            : V(l);
        }
        case "MIN": {
          let l = dr(o, { ignoreText: !0, includeBlankAsZero: !1 });
          return Array.isArray(l)
            ? V({ error: null, value: l.length === 0 ? 0 : Math.min(...l) })
            : V(l);
        }
        case "OR":
          return V({ error: null, value: o.some((l) => bn(ke(l))) });
        case "SUM": {
          let l = dr(o, { ignoreText: !0, includeBlankAsZero: !0 });
          return Array.isArray(l)
            ? V({ error: null, value: l.reduce((a, u) => a + u, 0) })
            : V(l);
        }
        default:
          return V(he("#NAME?"));
      }
    }
    evaluateMatchFunction(t, n) {
      if (t.arguments.length < 2 || t.arguments.length > 3)
        throw new p("MATCH expects two or three arguments");
      let r = ke(this.evaluateNode(t.arguments[0], n));
      if (r.error !== null) return V(r);
      let o = vl(this.evaluateNode(t.arguments[1], n)),
        i = Rm(o);
      if (!i) return V(he("#N/A"));
      let s = Dm(
        t.arguments[2] ? ke(this.evaluateNode(t.arguments[2], n)) : null,
      );
      if (typeof s != "number") return V(s);
      let l = s === 0 ? Tl(i, r) : Rl(i, r, s);
      return V(l === -1 ? he("#N/A") : { error: null, value: l + 1 });
    }
    evaluateVlookupFunction(t, n) {
      if (t.arguments.length < 3 || t.arguments.length > 4)
        throw new p("VLOOKUP expects three or four arguments");
      let r = ke(this.evaluateNode(t.arguments[0], n));
      if (r.error !== null) return V(r);
      let o = vl(this.evaluateNode(t.arguments[1], n)),
        i = Fm(ke(this.evaluateNode(t.arguments[2], n)), o.width);
      if (typeof i != "number") return V(i);
      let s = Pm(
        t.arguments[3] ? ke(this.evaluateNode(t.arguments[3], n)) : null,
      );
      if (typeof s != "boolean") return V(s);
      let l = Tm(o, 0),
        a = s ? Rl(l, r, 1) : Tl(l, r);
      return V(a === -1 ? he("#N/A") : $l(o, a, i - 1));
    }
    evaluateName(t, n) {
      let r = `name:${n}:${t.name.toUpperCase()}`,
        o = this.nameResults.get(r);
      if (o) return o;
      let i =
        this.workbook.getDefinedName(t.name, n) ??
        this.workbook.getDefinedName(t.name);
      if (i === null) return V(he("#NAME?"));
      this.enterStack(r, `Circular defined name reference: ${t.name}`);
      try {
        let s = this.evaluateExpression(i, n);
        return (this.nameResults.set(r, s), s);
      } finally {
        this.leaveStack(r);
      }
    }
    evaluateNode(t, n) {
      switch (t.kind) {
        case "boolean":
          return V({ error: null, value: t.value });
        case "error":
          return V(he(t.errorText));
        case "function":
          return this.evaluateFunction(t, n);
        case "name":
          return this.evaluateName(t, n);
        case "number":
          return V({ error: null, value: t.value });
        case "range":
          return Cm(this, t.sheetName ?? n, t.startAddress, t.endAddress);
        case "reference":
          return V(this.readCellValue(t.sheetName ?? n, t.address));
        case "string":
          return V({ error: null, value: t.value });
        case "unary":
          return V(vm(t.operator, ke(this.evaluateNode(t.operand, n))));
        case "binary":
          return V(
            km(
              t.operator,
              ke(this.evaluateNode(t.left, n)),
              ke(this.evaluateNode(t.right, n)),
            ),
          );
      }
    }
    getFormulaCellDefinition(t, n) {
      return this.getFormulaCellsForSheet(t).get(H(n));
    }
    getFormulaCellsForSheet(t) {
      let n = this.formulaCellCaches.get(t);
      if (n) return n;
      let r = this.requireSheet(t);
      r.finalizeBatchWrite();
      let o = this.workbook.readEntryText(r.path),
        i = xt(this.workbook, o);
      n = new Map();
      for (let s of i.rowNumbers) {
        let l = i.rows.get(s);
        if (l)
          for (let a of l.cells) {
            if (a.snapshot.formula === null) continue;
            let u = o.slice(a.start, a.end);
            n.set(a.address, {
              address: a.address,
              cellXml: u,
              formula: a.snapshot.formula,
              formulaAttributesSource: a.formulaAttributesSource,
              sheetName: t,
            });
          }
      }
      return (this.formulaCellCaches.set(t, n), n);
    }
    getParsedAst(t) {
      let n = this.astCache.get(t);
      return n || ((n = new $o(t).parse()), this.astCache.set(t, n), n);
    }
    leaveStack(t) {
      if (this.activeKeys.pop() !== t)
        throw new p("Formula evaluation stack became inconsistent");
    }
    readCellValue(t, n) {
      let r = this.resolveSheetName(t),
        o = H(n),
        s = this.requireSheet(r).readCellSnapshot(o);
      return s.formula !== null ? this.evaluateFormulaCell(r, o) : Il(s);
    }
    requireSheet(t) {
      let n = this.sheets.get(yt(t));
      if (!n) throw new p(`Sheet not found during formula evaluation: ${t}`);
      return n;
    }
    resolveSheetName(t) {
      return this.requireSheet(t).name;
    }
  };
function Fl(e, t, n) {
  let r = H(n),
    o = t.readCellSnapshot(r);
  if (o.formula === null) return o;
  let i = zo(e);
  return (
    i.evaluateFormulaCell(t.name, r),
    Vo(e, i.getFormulaResults()),
    t.readCellSnapshot(r)
  );
}
function Dl(e, t) {
  let n = zo(e);
  for (let r of n.listFormulaAddresses(t.name))
    n.evaluateFormulaCell(t.name, r);
  return Vo(e, n.getFormulaResults(), new Set([t.name]));
}
function Pl(e) {
  let t = zo(e),
    n = new Set(e.getSheetNames());
  for (let r of n)
    for (let o of t.listFormulaAddresses(r)) t.evaluateFormulaCell(r, o);
  return Vo(e, t.getFormulaResults(), n);
}
function Vo(e, t, n) {
  let r = 0;
  return (
    e.batch((o) => {
      for (let [i, s] of t) {
        let { address: l, sheetName: a } = Nl(i),
          u = o.getSheet(a),
          c = u.readCellSnapshot(l);
        Im(c, s) &&
          ((r += 1), u.applyRecalculatedFormulaValue(l, s.value, s.error));
      }
    }),
    {
      cells: t.size,
      sheets:
        n?.size ?? new Set([...t.keys()].map((o) => Nl(o).sheetName)).size,
      updated: r,
    }
  );
}
function dr(e, t) {
  let n = [];
  for (let r of e.flatMap(El)) {
    if (r.value === null) {
      t.includeBlankAsZero && n.push(0);
      continue;
    }
    if (typeof r.value == "number") {
      n.push(r.value);
      continue;
    }
    if (typeof r.value == "boolean") {
      n.push(r.value ? 1 : 0);
      continue;
    }
    let o = r.value.trim();
    if (o.length === 0) {
      t.includeBlankAsZero && n.push(0);
      continue;
    }
    let i = Number(o);
    if (Number.isFinite(i)) {
      n.push(i);
      continue;
    }
    if (!t.ignoreText) return he("#VALUE!");
  }
  return n;
}
function Cm(e, t, n, r) {
  let o = Z(n),
    i = Z(r),
    s = O(
      `${U(o.rowNumber, o.columnNumber)}:${U(i.rowNumber, i.columnNumber)}`,
    ),
    l = s.endColumn - s.startColumn + 1,
    a = s.endRow - s.startRow + 1,
    u = [];
  for (let c = s.startRow; c <= s.endRow; c += 1)
    for (let f = s.startColumn; f <= s.endColumn; f += 1)
      u.push(e.evaluateFormulaCell(t, U(c, f)));
  return Xl(u, l, a);
}
function zo(e) {
  for (let t of e.getSheets()) t.finalizeBatchWrite();
  return new Xo(e);
}
function ke(e) {
  return e.kind === "scalar"
    ? e.value
    : e.values.length === 1
      ? e.values[0]
      : he("#VALUE!");
}
function km(e, t, n) {
  if (t.error !== null) return t;
  if (n.error !== null) return n;
  if (e === "&") return { error: null, value: jt(t) + jt(n) };
  if (
    e === "=" ||
    e === "<>" ||
    e === "<" ||
    e === ">" ||
    e === "<=" ||
    e === ">="
  ) {
    let i = Wl(t, n);
    return {
      error: null,
      value:
        e === "="
          ? i === 0
          : e === "<>"
            ? i !== 0
            : e === "<"
              ? i < 0
              : e === ">"
                ? i > 0
                : e === "<="
                  ? i <= 0
                  : i >= 0,
    };
  }
  let r = vt(t);
  if (r.error !== null) return r;
  let o = vt(n);
  if (o.error !== null) return o;
  switch (e) {
    case "+":
      return { error: null, value: r.value + o.value };
    case "-":
      return { error: null, value: r.value - o.value };
    case "*":
      return { error: null, value: r.value * o.value };
    case "/":
      return o.value === 0
        ? he("#DIV/0!")
        : { error: null, value: r.value / o.value };
    case "^":
      return { error: null, value: r.value ** o.value };
    default:
      throw new p(`Unsupported binary operator: ${e}`);
  }
}
function vm(e, t) {
  if (t.error !== null) return t;
  let n = vt(t);
  return n.error !== null
    ? n
    : { error: null, value: e === "-" ? -n.value : n.value };
}
function El(e) {
  return e.kind === "range" ? e.values : [e.value];
}
function vl(e) {
  return e.kind === "range" ? e : Xl([e.value], 1, 1);
}
function Rm(e) {
  return e.width === 1 || e.height === 1 ? e.values : null;
}
function Tm(e, t) {
  let n = [];
  for (let r = 0; r < e.height; r += 1) n.push($l(e, r, t));
  return n;
}
function Rl(e, t, n) {
  let r = -1,
    o;
  for (let [i, s] of e.entries()) {
    if (s.error !== null) continue;
    let l = mr(s, t);
    (n > 0 && l > 0) ||
      (n < 0 && l < 0) ||
      ((o === void 0 || (n > 0 && mr(s, o) >= 0) || (n < 0 && mr(s, o) <= 0)) &&
        ((r = i), (o = s)));
  }
  return r;
}
function Tl(e, t) {
  for (let [n, r] of e.entries())
    if (r.error === null && mr(r, t) === 0) return n;
  return -1;
}
function Am(e) {
  return /^\$?[A-Z]+\$?\d+$/i.test(e);
}
function Im(e, t) {
  let n = t.error?.text ?? null;
  return (e.error?.text ?? null) !== n ? !0 : e.value !== t.value;
}
function he(e) {
  return { error: { code: Ml[e] ?? null, text: e }, value: e };
}
function Nm(e, t) {
  return `${e}::${H(t)}`;
}
function Al(e) {
  return H(e.replaceAll("$", ""));
}
function Il(e) {
  return e.error !== null
    ? { error: e.error, value: e.error.text }
    : { error: null, value: e.value };
}
function V(e) {
  return { kind: "scalar", value: e };
}
function Wl(e, t) {
  if (e.value === null && t.value === null) return 0;
  let n = vt(e, !0),
    r = vt(t, !0);
  return n.error === null && r.error === null
    ? n.value - r.value
    : Em(jt(e), jt(t));
}
function mr(e, t) {
  return Wl(e, t);
}
function Nl(e) {
  let t = e.indexOf("::");
  return { address: e.slice(t + 2), sheetName: e.slice(0, t) };
}
function jt(e) {
  return e.error !== null
    ? e.error.text
    : e.value === null
      ? ""
      : typeof e.value == "boolean"
        ? e.value
          ? "TRUE"
          : "FALSE"
        : String(e.value);
}
function bn(e) {
  if (e.value === null) return !1;
  if (typeof e.value == "boolean") return e.value;
  if (typeof e.value == "number") return e.value !== 0;
  let t = e.value.trim().toUpperCase();
  if (t === "TRUE") return !0;
  if (t === "FALSE" || t.length === 0) return !1;
  let n = Number(t);
  return Number.isFinite(n) ? n !== 0 : !0;
}
function Mm(e) {
  return e.find((t) => t.error !== null) ?? null;
}
function $l(e, t, n) {
  return e.values[t * e.width + n];
}
function Xl(e, t, n) {
  return { height: n, kind: "range", values: e, width: t };
}
function Fm(e, t) {
  if (e.error !== null) return e;
  let n = vt(e);
  if (
    n.error !== null ||
    typeof n.value != "number" ||
    !Number.isFinite(n.value)
  )
    return he("#VALUE!");
  let r = Math.trunc(n.value);
  return r < 1 ? he("#VALUE!") : r > t ? he("#REF!") : r;
}
function Dm(e) {
  if (e === null) return 1;
  if (e.error !== null) return e;
  let t = vt(e);
  return t.error !== null ||
    typeof t.value != "number" ||
    !Number.isFinite(t.value)
    ? he("#VALUE!")
    : t.value === 0
      ? 0
      : t.value > 0
        ? 1
        : -1;
}
function Pm(e) {
  return e === null ? !0 : e.error !== null ? e : bn(e);
}
function Em(e, t) {
  let n = e.toUpperCase(),
    r = t.toUpperCase();
  return n < r ? -1 : n > r ? 1 : 0;
}
function vt(e, t = !1) {
  if (e.error !== null) return e;
  if (e.value === null) return { error: null, value: 0 };
  if (typeof e.value == "number") return e;
  if (typeof e.value == "boolean")
    return { error: null, value: e.value ? 1 : 0 };
  let n = e.value.trim();
  if (n.length === 0) return { error: null, value: 0 };
  let r = Number(n);
  return Number.isFinite(r)
    ? { error: null, value: r }
    : t
      ? { error: he("#VALUE!").error, value: null }
      : he("#VALUE!");
}
function Wm(e) {
  let t = [],
    n = 0;
  for (; n < e.length;) {
    let r = e[n];
    if (/\s/.test(r)) {
      n += 1;
      continue;
    }
    if (r === '"') {
      let l = "";
      for (n += 1; n < e.length;) {
        let a = e[n];
        if (a === '"') {
          if (e[n + 1] === '"') {
            ((l += '"'), (n += 2));
            continue;
          }
          n += 1;
          break;
        }
        ((l += a), (n += 1));
      }
      t.push({ type: "string", value: l });
      continue;
    }
    if (r === "'") {
      let l = "";
      for (n += 1; n < e.length;) {
        let a = e[n];
        if (a === "'") {
          if (e[n + 1] === "'") {
            ((l += "'"), (n += 2));
            continue;
          }
          n += 1;
          break;
        }
        ((l += a), (n += 1));
      }
      t.push({ type: "quoted_identifier", value: l });
      continue;
    }
    let o = ym.find((l) => e.slice(n, n + l.length).toUpperCase() === l);
    if (o) {
      (t.push({ type: "error", value: o }), (n += o.length));
      continue;
    }
    let i = e.slice(n, n + 2);
    if (i === "<=" || i === ">=" || i === "<>") {
      (t.push({ type: "operator", value: i }), (n += 2));
      continue;
    }
    if ("=<>+-*/^&".includes(r)) {
      (t.push({ type: "operator", value: r }), (n += 1));
      continue;
    }
    if (r === "(") {
      (t.push({ type: "lparen", value: r }), (n += 1));
      continue;
    }
    if (r === ")") {
      (t.push({ type: "rparen", value: r }), (n += 1));
      continue;
    }
    if (r === ",") {
      (t.push({ type: "comma", value: r }), (n += 1));
      continue;
    }
    if (r === ":") {
      (t.push({ type: "colon", value: r }), (n += 1));
      continue;
    }
    if (r === "!") {
      (t.push({ type: "bang", value: r }), (n += 1));
      continue;
    }
    if (/\d/.test(r) || (r === "." && /\d/.test(e[n + 1] ?? ""))) {
      let l = n + 1;
      for (; l < e.length && /[\d.]/.test(e[l]);) l += 1;
      if (/[Ee]/.test(e[l] ?? "")) {
        let a = l + 1;
        for (
          /[+-]/.test(e[a] ?? "") && (a += 1);
          a < e.length && /\d/.test(e[a]);
        )
          a += 1;
        l = a;
      }
      (t.push({ type: "number", value: e.slice(n, l) }), (n = l));
      continue;
    }
    let s = n + 1;
    for (; s < e.length && !/[\s()+\-*/^&,<>:=!]/.test(e[s]);) s += 1;
    (t.push({ type: "identifier", value: e.slice(n, s) }), (n = s));
  }
  return (t.push({ type: "eof", value: "" }), t);
}
function Vl(e, t) {
  if (!Number.isInteger(e) || e < 0)
    throw new p(`Invalid freeze column count: ${e}`);
  if (!Number.isInteger(t) || t < 0)
    throw new p(`Invalid freeze row count: ${t}`);
  if (e === 0 && t === 0)
    throw new p("Freeze pane requires at least one frozen row or column");
}
function j(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid row number: ${e}`);
}
function ot(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid column number: ${e}`);
}
function Sn(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid insert count: ${e}`);
}
function te(e, t) {
  if (typeof e == "string") {
    if (t !== void 0)
      throw new p("Column argument is not allowed when address is a string");
    return H(e);
  }
  if ((j(e), t === void 0)) throw new p(`Missing column index for row: ${e}`);
  return U(e, we(t));
}
function wn(e) {
  return {
    address: e.address,
    rowNumber: e.rowNumber,
    columnNumber: e.columnNumber,
    ...e.snapshot,
  };
}
function Lo(e) {
  return e.replace(/>\s*<\/row>$/, "></row>");
}
function zl(e, t, n, r) {
  if (typeof e == "string") {
    if (typeof t != "string")
      throw new p("Missing target address for copyStyle");
    return { sourceAddress: te(e), targetAddress: te(t) };
  }
  if (n === void 0 || r === void 0)
    throw new p("Missing target row or column for copyStyle");
  return { sourceAddress: te(e, t), targetAddress: te(n, r) };
}
function hr(e) {
  let t = pr(e.usedBounds),
    n = C(e.xml, "dimension");
  if (!t) return n ? z(e.xml, n, "") : e.xml;
  let r = `<dimension ref="${t}"/>`;
  if (n) return z(e.xml, n, r);
  let o = C(e.xml, "worksheet");
  if (!o) throw new p("Worksheet is missing opening tag");
  let i = Vt(o);
  return e.xml.slice(0, i) + r + e.xml.slice(i);
}
function pr(e) {
  return e ? me(e.minRow, e.minColumn, e.maxRow, e.maxColumn) : null;
}
var Oo =
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink";
var $m = [
    "hyperlinks",
    "printOptions",
    "pageMargins",
    "pageSetup",
    "headerFooter",
    "rowBreaks",
    "colBreaks",
    "customProperties",
    "cellWatches",
    "ignoredErrors",
    "smartTags",
    "drawing",
    "legacyDrawing",
    "legacyDrawingHF",
    "picture",
    "oleObjects",
    "controls",
    "webPublishItems",
    "tableParts",
    "extLst",
  ],
  Xm = [
    "protectedRanges",
    "scenarios",
    "autoFilter",
    "sortState",
    "mergeCells",
    "phoneticPr",
    "conditionalFormatting",
    "dataValidations",
    "hyperlinks",
    "printOptions",
    "pageMargins",
    "pageSetup",
    "headerFooter",
    "rowBreaks",
    "colBreaks",
    "customProperties",
    "cellWatches",
    "ignoredErrors",
    "smartTags",
    "drawing",
    "legacyDrawing",
    "legacyDrawingHF",
    "picture",
    "oleObjects",
    "controls",
    "webPublishItems",
    "tableParts",
    "extLst",
  ],
  Vm = [
    "sheet",
    "objects",
    "scenarios",
    "formatCells",
    "formatColumns",
    "formatRows",
    "insertColumns",
    "insertRows",
    "insertHyperlinks",
    "deleteColumns",
    "deleteRows",
    "selectLockedCells",
    "sort",
    "autoFilter",
    "pivotTables",
    "selectUnlockedCells",
  ];
function Ll(e) {
  let t = C(e, "autoFilter");
  if (!t) return null;
  let n = b(t, "ref");
  return n ? L(n) : null;
}
function Ol(e) {
  let t = e,
    n = C(t, "autoFilter");
  n && (t = z(t, n, ""));
  let r = C(t, "sortState");
  return (r && (t = z(t, r, "")), t);
}
function Bl(e) {
  let t = C(e, "dataValidations");
  return !t || t.innerXml === null
    ? []
    : Ho(t.innerXml)
        .map((n) => {
          let r = b(n, "sqref");
          if (!r) return null;
          let o = b(n, "errorTitle"),
            i = b(n, "error"),
            s = b(n, "promptTitle"),
            l = b(n, "prompt"),
            a = C(n.innerXml ?? "", "formula1")?.innerXml,
            u = C(n.innerXml ?? "", "formula2")?.innerXml;
          return {
            range: xe(r),
            type: b(n, "type") ?? null,
            operator: b(n, "operator") ?? null,
            allowBlank: ae(b(n, "allowBlank")),
            showInputMessage: ae(b(n, "showInputMessage")),
            showErrorMessage: ae(b(n, "showErrorMessage")),
            showDropDown: ae(b(n, "showDropDown")),
            errorStyle: b(n, "errorStyle") ?? null,
            errorTitle: o ? $(o) : null,
            error: i ? $(i) : null,
            promptTitle: s ? $(s) : null,
            prompt: l ? $(l) : null,
            imeMode: b(n, "imeMode") ?? null,
            formula1: a ? $(a) : null,
            formula2: u ? $(u) : null,
          };
        })
        .filter((n) => n !== null);
}
function Ul(e, t) {
  let n = [["sqref", xe(e)]];
  (it(n, "type", t.type),
    it(n, "operator", t.operator),
    gr(n, "allowBlank", t.allowBlank),
    gr(n, "showInputMessage", t.showInputMessage),
    gr(n, "showErrorMessage", t.showErrorMessage),
    gr(n, "showDropDown", t.showDropDown),
    it(n, "errorStyle", t.errorStyle),
    it(n, "errorTitle", t.errorTitle),
    it(n, "error", t.error),
    it(n, "promptTitle", t.promptTitle),
    it(n, "prompt", t.prompt),
    it(n, "imeMode", t.imeMode));
  let r = [];
  return (
    t.formula1 !== void 0 && r.push(`<formula1>${D(t.formula1)}</formula1>`),
    t.formula2 !== void 0 && r.push(`<formula2>${D(t.formula2)}</formula2>`),
    r.length === 0
      ? `<dataValidation ${v(n)}/>`
      : `<dataValidation ${v(n)}>${r.join("")}</dataValidation>`
  );
}
function Hl(e, t, n) {
  let r = xe(n),
    o = C(e, "dataValidations"),
    i = (
      (o?.innerXml ?? "")
        ? Ho(o?.innerXml ?? "").map((a) => ({
            range: xe(b(a, "sqref") ?? ""),
            xml: a.source,
          }))
        : []
    ).filter((a) => a.range !== r);
  i.push({ range: r, xml: t });
  let s = et(
    "dataValidations",
    o?.attributesSource ?? "",
    "count",
    i.map((a) => a.xml),
  );
  if (o) return z(e, o, s);
  let l = Ne(e, $m);
  return e.slice(0, l) + s + e.slice(l);
}
function _l(e, t) {
  let n = xe(t),
    r = C(e, "dataValidations");
  if (!r || r.innerXml === null) return e;
  let o = Ho(r.innerXml).filter((s) => xe(b(s, "sqref") ?? "") !== n),
    i =
      o.length === 0
        ? ""
        : et(
            "dataValidations",
            r.attributesSource,
            "count",
            o.map((s) => s.source),
          );
  return z(e, r, i);
}
function jl(e) {
  let t = C(e, "sheetProtection");
  return t
    ? {
        autoFilter: ae(b(t, "autoFilter")),
        deleteColumns: ae(b(t, "deleteColumns")),
        deleteRows: ae(b(t, "deleteRows")),
        formatCells: ae(b(t, "formatCells")),
        formatColumns: ae(b(t, "formatColumns")),
        formatRows: ae(b(t, "formatRows")),
        insertColumns: ae(b(t, "insertColumns")),
        insertHyperlinks: ae(b(t, "insertHyperlinks")),
        insertRows: ae(b(t, "insertRows")),
        objects: ae(b(t, "objects")),
        passwordHash: b(t, "password") ?? null,
        pivotTables: ae(b(t, "pivotTables")),
        scenarios: ae(b(t, "scenarios")),
        selectLockedCells: ae(b(t, "selectLockedCells")),
        selectUnlockedCells: ae(b(t, "selectUnlockedCells")),
        sheet: ae(b(t, "sheet")) ?? !0,
        sort: ae(b(t, "sort")),
      }
    : null;
}
function ql(e, t = {}) {
  let n = [["sheet", "1"]];
  for (let s of Vm) {
    if (s === "sheet") continue;
    let l = t[s];
    l !== void 0 && n.push([s, l ? "1" : "0"]);
  }
  t.passwordHash !== void 0 && n.push(["password", t.passwordHash]);
  let r = `<sheetProtection ${v(n)}/>`,
    o = C(e, "sheetProtection");
  if (o) return z(e, o, r);
  let i = Ne(e, Xm);
  return e.slice(0, i) + r + e.slice(i);
}
function Gl(e) {
  let t = C(e, "sheetProtection");
  return t ? z(e, t, "") : e;
}
function Kl(e, t) {
  return T(e, "hyperlink")
    .map((n) => {
      let r = b(n, "ref"),
        o = b(n, "r:id"),
        i = b(n, "location"),
        s = b(n, "tooltip") ?? null;
      if (!r) return null;
      if (o) {
        let l = t.get(o);
        return l
          ? { address: H(r), target: l, tooltip: s, type: "external" }
          : null;
      }
      return i
        ? { address: H(r), target: i, tooltip: s, type: "internal" }
        : null;
    })
    .filter((n) => n !== null);
}
function Zl(e) {
  let t = new Map();
  for (let n of T(e, "Relationship")) {
    if (!n.selfClosing) continue;
    let r = b(n, "Id"),
      o = b(n, "Type"),
      i = b(n, "Target");
    !r || !o || !i || o !== Oo || t.set(r, $(i));
  }
  return t;
}
function Bo(e, t) {
  let n = H(t);
  for (let r of T(e, "hyperlink")) {
    let o = b(r, "ref");
    if (!(!o || H(o) !== n)) return b(r, "r:id") ?? null;
  }
  return null;
}
function Yl(e, t, n) {
  let r = [
    ["ref", e],
    ["location", t],
  ];
  return (n && r.push(["tooltip", n]), `<hyperlink ${v(r)}/>`);
}
function Ql(e, t, n) {
  let r = [
    ["ref", e],
    ["r:id", t],
  ];
  return (n && r.push(["tooltip", n]), `<hyperlink ${v(r)}/>`);
}
function Uo(e, t, n) {
  let r = H(n),
    o = C(e, "hyperlinks"),
    i = o?.innerXml ?? "",
    s = (
      i
        ? T(i, "hyperlink").map((c) => {
            let f = b(c, "ref");
            return { address: f ? H(f) : "", xml: c.source };
          })
        : []
    ).filter((c) => c.address !== r);
  (s.push({ address: r, xml: t }), s.sort((c, f) => Ge(c.address, f.address)));
  let l = `<hyperlinks>${s.map((c) => c.xml).join("")}</hyperlinks>`;
  if (o) return z(e, o, l);
  let u = e.indexOf("</worksheet>");
  if (u === -1) throw new p("Worksheet is missing </worksheet>");
  return e.slice(0, u) + l + e.slice(u);
}
function Jl(e, t) {
  let n = H(t),
    r = C(e, "hyperlinks");
  if (!r) return e;
  let o = T(r.innerXml ?? "", "hyperlink")
      .map((s) => {
        let l = b(s, "ref");
        return { address: l ? H(l) : "", xml: s.source };
      })
      .filter((s) => s.address !== n),
    i =
      o.length === 0
        ? ""
        : `<hyperlinks>${o.map((s) => s.xml).join("")}</hyperlinks>`;
  return z(e, r, i);
}
function Ho(e) {
  return T(e, "dataValidation");
}
function it(e, t, n) {
  n !== void 0 && e.push([t, n]);
}
function gr(e, t, n) {
  n !== void 0 && e.push([t, n ? "1" : "0"]);
}
function ae(e) {
  return e === void 0 ? null : e === "1" || e.toLowerCase() === "true";
}
var ea =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml",
  ta =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/table";
function na(e, t) {
  let n = [];
  for (let r of e) {
    let o = xn(t(r.path), r.path);
    o && n.push(o);
  }
  return n;
}
function xn(e, t) {
  let n = C(e, "table");
  if (!n) return null;
  let r = b(n, "name"),
    o = b(n, "displayName"),
    i = b(n, "ref");
  return !r || !o || !i
    ? null
    : { name: r, displayName: o, range: L(i), path: t };
}
function _o(e, t, n) {
  return (
    e.find((r) => {
      let o = t(r.path),
        i = C(o, "table");
      return i ? b(i, "name") === n || b(i, "displayName") === n : !1;
    }) ?? null
  );
}
function ra(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/tables\/table(\d+)\.xml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `xl/tables/table${t}.xml`;
}
function oa(e, t) {
  let n = 1;
  for (let r of e) {
    if (!/^xl\/tables\/table\d+\.xml$/.test(r)) continue;
    let o = t(r),
      i = C(o, "table"),
      s = i ? b(i, "id") : void 0;
    s && (n = Math.max(n, Number(s) + 1));
  }
  return n;
}
function ia(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/tables\/table(\d+)\.xml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `Table${t}`;
}
function sa(e) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e))
    throw new p(`Invalid table name: ${e}`);
}
function la(e, t, n, r) {
  let o = O(e),
    i = o.endColumn - o.startColumn + 1,
    s = zm(r, i);
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<table xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" id="${t}" name="${D(n)}" displayName="${D(n)}" ref="${e}" totalsRowShown="0"><autoFilter ref="${e}"/><tableColumns count="${s.length}">` +
    s.map((l, a) => `<tableColumn id="${a + 1}" name="${D(l)}"/>`).join("") +
    '</tableColumns><tableStyleInfo name="TableStyleMedium2" showFirstColumn="0" showLastColumn="0" showRowStripes="1" showColumnStripes="0"/></table>'
  );
}
function st(e) {
  let t = 1;
  for (let n of T(e, "Relationship")) {
    let r = b(n, "Id");
    r?.startsWith("rId") && (t = Math.max(t, Number(r.slice(3)) + 1));
  }
  return `rId${t}`;
}
function yn(e, t, n, r, o) {
  let s = e.indexOf("</Relationships>");
  if (s === -1)
    throw new p("Worksheet relationships file is missing </Relationships>");
  let l = [
    ["Id", t],
    ["Type", n],
    ["Target", r],
  ];
  o && l.push(["TargetMode", o]);
  let a = `<Relationship ${v(l)}/>`;
  return e.slice(0, s) + a + e.slice(s);
}
function Cn(e, t, n, r, o) {
  let i = Lm(t, n, r, o);
  for (let s of T(e, "Relationship"))
    if (b(s, "Id") === t) return z(e, s.source, i);
  return yn(e, t, n, r, o);
}
function Ue(e, t) {
  for (let n of T(e, "Relationship"))
    if (b(n, "Id") === t) return z(e, n.source, "");
  return e;
}
function qt(e, t) {
  let n = e
      .split("/")
      .slice(0, -1)
      .filter((l) => l.length > 0),
    r = t.split("/").filter((l) => l.length > 0),
    o = 0;
  for (; o < n.length && o < r.length && n[o] === r[o];) o += 1;
  let i = n.slice(o).map(() => ".."),
    s = r.slice(o);
  return [...i, ...s].join("/");
}
function aa(e, t) {
  let n = C(e, "tableParts");
  if (n && n.innerXml !== null) {
    let i = T(n.innerXml, "tablePart")
      .filter((l) => l.selfClosing)
      .map((l) => l.source);
    i.push(`<tablePart r:id="${t}"/>`);
    let s = et("tableParts", n.attributesSource, "count", i);
    return z(e, n.source, s);
  }
  let o = e.indexOf("</worksheet>");
  if (o === -1) throw new p("Worksheet is missing </worksheet>");
  return (
    e.slice(0, o) +
    `<tableParts count="1"><tablePart r:id="${t}"/></tableParts>` +
    e.slice(o)
  );
}
function jo(e, t) {
  let n = C(e, "tableParts");
  if (!n || n.innerXml === null) return e;
  let r = T(n.innerXml, "tablePart")
      .map((i) => ({ relationshipId: b(i, "r:id"), xml: i.source }))
      .filter((i) => i.relationshipId && !t.includes(i.relationshipId)),
    o =
      r.length === 0
        ? ""
        : et(
            "tableParts",
            n.attributesSource,
            "count",
            r.map((i) => i.xml),
          );
  return z(e, n.source, o);
}
function br(e, t, n) {
  if (new RegExp(`PartName\\s*=\\s*["']/${le(t)}["']`).test(e)) return e;
  let o = e.indexOf("</Types>");
  if (o === -1) throw new p("Content types file is missing </Types>");
  return (
    e.slice(0, o) +
    `<Override PartName="/${D(t)}" ContentType="${D(n)}"/>` +
    e.slice(o)
  );
}
function kn(e, t) {
  for (let n of T(e, "Override"))
    if (b(n, "PartName") === `/${t}`) return z(e, n.source, "");
  return e;
}
function zm(e, t) {
  let n = [],
    r = new Map();
  for (let o = 0; o < t; o += 1) {
    let i = e[o],
      s =
        typeof i == "string" && i.trim().length > 0
          ? i.trim()
          : `Column${o + 1}`,
      l = (r.get(s) ?? 0) + 1;
    (r.set(s, l), n.push(l === 1 ? s : `${s}_${l}`));
  }
  return n;
}
function Lm(e, t, n, r) {
  let o = [
    ["Id", e],
    ["Type", t],
    ["Target", n],
  ];
  return (r && o.push(["TargetMode", r]), `<Relationship ${v(o)}/>`);
}
function ua(e, t, n, r, o = {}) {
  let i = Bo(e, n),
    s = t;
  if (r.startsWith("#"))
    return (
      i && (s = Ue(s, i)),
      { sheetXml: Uo(e, Yl(n, r, o.tooltip), n), relationshipsXml: s }
    );
  let l = i ?? st(s);
  return (
    (s = Cn(s, l, Oo, r, "External")),
    { sheetXml: Uo(e, Ql(n, l, o.tooltip), n), relationshipsXml: s }
  );
}
function ca(e, t, n) {
  let r = Bo(e, n);
  return { sheetXml: Jl(e, n), relationshipsXml: r ? Ue(t, r) : t };
}
function vn(e) {
  let t = C(e, "mergeCells");
  return t?.innerXml
    ? T(t.innerXml, "mergeCell")
        .filter((n) => n.selfClosing)
        .map((n) => b(n, "ref"))
        .filter((n) => n !== void 0)
        .map((n) => L(n))
    : [];
}
function Ke(e, t) {
  let n = [...new Set(t.map(L))].sort(ml),
    r = C(e, "mergeCells");
  if (n.length === 0) return r ? z(e, r, "") : e;
  let o = et(
    "mergeCells",
    r?.attributesSource ?? "",
    "count",
    n.map((a) => `<mergeCell ref="${a}"/>`),
  );
  if (r) return z(e, r, o);
  let i = "</sheetData>",
    s = e.indexOf(i);
  if (s === -1) throw new p("Worksheet is missing </sheetData>");
  let l = s + i.length;
  return e.slice(0, l) + o + e.slice(l);
}
function fa(e) {
  let t = new Map();
  return (
    e.forEach((n, r) => {
      typeof n == "string" && n.length > 0 && !t.has(n) && t.set(n, r + 1);
    }),
    t
  );
}
function da(e, t, n, r, o) {
  let i = Object.keys(t);
  for (let s of i) if (!n.has(s)) throw new p(`Header not found: ${s}`);
  if (r) {
    for (let [s, l] of n) {
      let a = Object.hasOwn(t, s) ? (t[s] ?? null) : null;
      o(U(e, l), a);
    }
    return;
  }
  for (let s of i) {
    let l = n.get(s);
    l && o(U(e, l), t[s] ?? null);
  }
}
function Sr(e) {
  if (e !== null && (!Number.isInteger(e) || e < 0))
    throw new p(`Invalid style id: ${e}`);
}
function ma(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : (t ?? {});
}
function ha(e, t, n) {
  return typeof e == "number" ? (n === void 0 ? {} : n) : t;
}
function pa(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : t;
}
function ga(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : t;
}
function ba(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : t;
}
function Sa(e, t, n) {
  let r = typeof e == "number" ? (n ?? null) : t;
  return (Sr(r), r);
}
var Om = [
  "sheetData",
  "autoFilter",
  "sortState",
  "mergeCells",
  "phoneticPr",
  "conditionalFormatting",
  "dataValidations",
  "hyperlinks",
  "printOptions",
  "pageMargins",
  "pageSetup",
  "headerFooter",
  "rowBreaks",
  "colBreaks",
  "customProperties",
  "cellWatches",
  "ignoredErrors",
  "smartTags",
  "drawing",
  "legacyDrawing",
  "legacyDrawingHF",
  "picture",
  "oleObjects",
  "controls",
  "webPublishItems",
  "tableParts",
  "extLst",
];
function wr(e) {
  return e ? Ma(A(e), "s") : null;
}
function xa(e, t) {
  let n = null;
  for (let r of Ze(e))
    t < r.min || t > r.max || (n = Ma(r.attributes, "style"));
  return n;
}
function ya(e, t) {
  let n = !1;
  for (let r of Ze(e))
    t < r.min || t > r.max || (n = Cr(r.attributes, "hidden") ?? !1);
  return n;
}
function Ca(e, t) {
  let n = null;
  for (let r of Ze(e))
    t < r.min || t > r.max || (n = at(r.attributes, "width"));
  return n;
}
function xr(e) {
  return e ? (Cr(A(e), "hidden") ?? !1) : !1;
}
function Rn(e) {
  return e ? at(A(e), "ht") : null;
}
function ka(e, t, n) {
  let r = v(yr(t.rowNumber, t.attributesSource, { styleId: n }));
  return t.selfClosing
    ? `<row ${r}/>`
    : `<row ${r}>${e.slice(t.innerStart, t.innerEnd)}</row>`;
}
function va(e, t) {
  return `<row ${v(yr(e, "", { styleId: t }))}/>`;
}
function qo(e, t, n) {
  let r = v(yr(t.rowNumber, t.attributesSource, n));
  return t.selfClosing
    ? `<row ${r}/>`
    : `<row ${r}>${e.slice(t.innerStart, t.innerEnd)}</row>`;
}
function Go(e, t) {
  let n = yr(e, "", t);
  return n.length === 1 ? null : `<row ${v(n)}/>`;
}
function Ra(e, t, n) {
  return Zo(e, t, { styleId: n });
}
function Ta(e, t, n) {
  return Zo(e, t, { hidden: n });
}
function Aa(e, t, n) {
  return Zo(e, t, { width: n });
}
function Ko(e, t, n, r) {
  let o = Ze(e);
  if (o.length === 0) return e;
  let i = [];
  for (let s of o) {
    if (r === "shift") {
      if (s.max < t) {
        i.push(s);
        continue;
      }
      if (s.min >= t) {
        i.push(lt(s.min + n, s.max + n, s.attributes));
        continue;
      }
      (i.push(lt(s.min, t - 1, s.attributes)),
        i.push(lt(t + n, s.max + n, s.attributes)));
      continue;
    }
    let l = t + n - 1;
    if (s.max < t) {
      i.push(s);
      continue;
    }
    if (s.min > l) {
      i.push(lt(s.min - n, s.max - n, s.attributes));
      continue;
    }
    (s.min < t && i.push(lt(s.min, t - 1, s.attributes)),
      s.max > l && i.push(lt(t, s.max - n, s.attributes)));
  }
  return Ia(e, Na(i));
}
function yr(e, t = "", n = {}) {
  let r = A(t),
    o = r.filter(
      ([a]) =>
        a !== "r" &&
        a !== "s" &&
        a !== "customFormat" &&
        a !== "hidden" &&
        a !== "ht" &&
        a !== "customHeight",
    ),
    i = [["r", String(e)]];
  if (n.styleId !== void 0 ? n.styleId !== null : at(r, "s") !== null) {
    let a = n.styleId ?? at(r, "s");
    a !== null && i.push(["s", String(a)], ["customFormat", "1"]);
  }
  (n.hidden ?? Cr(r, "hidden") ?? !1) && i.push(["hidden", "1"]);
  let l = n.height !== void 0 ? n.height : at(r, "ht");
  return (
    l !== null && i.push(["ht", String(l)], ["customHeight", "1"]),
    i.push(...o),
    i
  );
}
function Ze(e) {
  let t = C(e, "cols");
  return !t || t.innerXml === null
    ? []
    : T(t.innerXml, "col")
        .map((n) => {
          let r = A(n.attributesSource),
            o = Number(b(n, "min") ?? "0"),
            i = Number(b(n, "max") ?? "0");
          return { min: o, max: i, attributes: r };
        })
        .filter(
          (n) =>
            Number.isInteger(n.min) &&
            Number.isInteger(n.max) &&
            n.min > 0 &&
            n.max >= n.min,
        );
}
function Ia(e, t) {
  let n = C(e, "cols"),
    r =
      t.length === 0
        ? ""
        : Ps("cols", n?.attributesSource ?? "", t.map((i) => Bm(i)).join(""));
  if (n) return z(e, n, r);
  if (t.length === 0) return e;
  let o = Ne(e, Om);
  return e.slice(0, o) + r + e.slice(o);
}
function Na(e) {
  let t = e
      .filter((r) => r.min <= r.max)
      .sort((r, o) => r.min - o.min || r.max - o.max),
    n = [];
  for (let r of t) {
    let o = n.at(-1);
    if (o && o.max + 1 === r.min && Um(o.attributes, r.attributes)) {
      o.max = r.max;
      continue;
    }
    n.push({ min: r.min, max: r.max, attributes: [...r.attributes] });
  }
  return n;
}
function lt(e, t, n) {
  let r = n.filter(([o]) => o !== "min" && o !== "max");
  return {
    min: e,
    max: t,
    attributes: [["min", String(e)], ["max", String(t)], ...r],
  };
}
function wa(e, t, n, r) {
  let o = n.filter(
      ([u]) =>
        u !== "min" &&
        u !== "max" &&
        u !== "style" &&
        u !== "hidden" &&
        u !== "width" &&
        u !== "customWidth",
    ),
    i = [
      ["min", String(e)],
      ["max", String(t)],
    ],
    s = r.styleId !== void 0 ? r.styleId : at(n, "style");
  (s !== null && i.push(["style", String(s)]),
    (r.hidden !== void 0 ? r.hidden : Cr(n, "hidden")) &&
      i.push(["hidden", "1"]));
  let a = r.width !== void 0 ? r.width : at(n, "width");
  return (
    a !== null && i.push(["width", String(a)], ["customWidth", "1"]),
    i.push(...o),
    i.length === 2 ? null : { min: e, max: t, attributes: i }
  );
}
function Zo(e, t, n) {
  let r = Ze(e),
    o = [],
    i = !1;
  for (let s of r) {
    if (t < s.min || t > s.max) {
      o.push(s);
      continue;
    }
    ((i = !0), s.min < t && o.push(lt(s.min, t - 1, s.attributes)));
    let l = wa(t, t, s.attributes, n);
    (l && o.push(l), t < s.max && o.push(lt(t + 1, s.max, s.attributes)));
  }
  if (!i) {
    let s = wa(t, t, [], n);
    s && o.push(s);
  }
  return Ia(e, Na(o));
}
function Bm(e) {
  let t = e.attributes.map(([n, r]) =>
    n === "min"
      ? [n, String(e.min)]
      : n === "max"
        ? [n, String(e.max)]
        : [n, r],
  );
  return `<col ${v(t)}/>`;
}
function Um(e, t) {
  let n = (r) => v(r.filter(([o]) => o !== "min" && o !== "max"));
  return n(e) === n(t);
}
function Cr(e, t) {
  let n = e.find(([r]) => r === t)?.[1];
  return n === void 0 ? null : n === "1" || n.toLowerCase() === "true";
}
function at(e, t) {
  let n = e.find(([o]) => o === t)?.[1];
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isFinite(r) ? r : null;
}
function Ma(e, t) {
  let n = at(e, t);
  return Number.isInteger(n) ? n : null;
}
function Gt(e) {
  let t = e.split("/");
  return t[t.length - 1] ?? e;
}
function Ye(e) {
  let t = e.lastIndexOf("/");
  return t === -1 ? "" : e.slice(0, t);
}
function Hm(e, t) {
  let n = e ? e.split("/") : [];
  for (let r of t.split("/"))
    if (!(!r || r === ".")) {
      if (r === "..") {
        n.pop();
        continue;
      }
      n.push(r);
    }
  return n.join("/");
}
function ut(e, t) {
  let n = t.replace(/^\/+/, "");
  return t.startsWith("/") ? n : Hm(e, n);
}
var Fa =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>';
function Da(e, t, n, r) {
  let o = T(e, "tablePart")
    .filter((u) => u.selfClosing)
    .map((u) => b(u, "r:id"))
    .filter((u) => u !== void 0);
  if (o.length === 0) return [];
  let i = kr(t);
  if (!n.includes(i)) return [];
  let s = r(i),
    l = Ye(t),
    a = [];
  for (let u of T(s, "Relationship")) {
    if (!u.selfClosing) continue;
    let c = b(u, "Id"),
      f = b(u, "Type"),
      d = b(u, "Target");
    !c ||
      !f ||
      !d ||
      !o.includes(c) ||
      !/\/table$/.test(f) ||
      a.push({ relationshipId: c, path: ut(l, d) });
  }
  return a;
}
function Pa(e, t, n, r, o) {
  let i = C(e, "table");
  if (!i) return e;
  let s = A(i.attributesSource),
    l = s.findIndex(([d]) => d === "ref");
  if (l === -1) return e;
  let a = s[l]?.[1] ?? "",
    u = t(a);
  if (u === null) return null;
  let c = [...s];
  c[l] = ["ref", u];
  let f = z(e, i, G("table", c, i.innerXml ?? ""));
  return (
    (f = Ie(f, "autoFilter", (d) => Jn(d, t, n, r, o) ?? "")),
    (f = Ie(f, "sortState", (d) => er(d, t) ?? "")),
    f
  );
}
function kr(e) {
  return `${Ye(e)}/_rels/${Gt(e)}.rels`;
}
var Yo =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",
  vr =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
  Qo = "application/vnd.openxmlformats-officedocument.vmlDrawing",
  Rr =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
  _m = [
    "legacyDrawingHF",
    "picture",
    "oleObjects",
    "controls",
    "webPublishItems",
    "tableParts",
    "extLst",
  ];
function Tr(e) {
  let t = C(e, "authors"),
    n = C(e, "commentList"),
    r = t?.innerXml
      ? T(t.innerXml, "author").map((i) => $(i.innerXml ?? ""))
      : [],
    o = n?.innerXml
      ? T(n.innerXml, "comment")
          .map((i) => {
            let s = b(i, "ref");
            if (!s) return null;
            let l = Number(b(i, "authorId") ?? "-1"),
              a = C(i.innerXml ?? "", "text"),
              u = a ? jm(a.innerXml ?? "") : "";
            return {
              address: H(s),
              author: Number.isInteger(l) && l >= 0 ? (r[l] ?? null) : null,
              text: u,
            };
          })
          .filter((i) => i !== null)
      : [];
  return (
    o.sort((i, s) => Ge(i.address, s.address)),
    { authors: r, comments: o }
  );
}
function Ar(e) {
  let t = [...e].sort((s, l) => Ge(s.address, l.address)),
    n = [],
    r = new Map();
  for (let s of t) {
    let l = s.author ?? "fastxlsx";
    r.has(l) || (r.set(l, n.length), n.push(l));
  }
  let o = n.map((s) => `<author>${D(s)}</author>`).join(""),
    i = t
      .map((s) => {
        let l = s.author ?? "fastxlsx",
          a = r.get(l);
        if (a === void 0) throw new p(`Comment author not found: ${l}`);
        return `<comment ref="${D(s.address)}" authorId="${a}"><text><t>${D(s.text)}</t></text></comment>`;
      })
      .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<comments xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><authors>${o}</authors><commentList>${i}</commentList></comments>`;
}
function Ir(e) {
  return (
    `<?xml version="1.0" encoding="UTF-8"?>
<xml xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><o:shapelayout v:ext="edit"><o:idmap v:ext="edit" data="1"/></o:shapelayout><v:shapetype id="_x0000_t202" coordsize="21600,21600" o:spt="202" path="m,l,21600r21600,l21600,xe"><v:stroke joinstyle="miter"/><v:path gradientshapeok="t" o:connecttype="rect"/></v:shapetype>` +
    [...e]
      .sort((n, r) => Ge(n.address, r.address))
      .map((n, r) => {
        let { rowNumber: o, columnNumber: i } = Z(n.address);
        return `<v:shape id="_x0000_s${1025 + r}" type="#_x0000_t202" style="position:absolute;margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:${r + 1};visibility:hidden" fillcolor="#ffffe1" o:insetmode="auto"><v:fill color2="#ffffe1"/><v:shadow on="t" color="black" obscured="t"/><v:path o:connecttype="none"/><v:textbox style="mso-direction-alt:auto"/><x:ClientData ObjectType="Note"><x:MoveWithCells/><x:SizeWithCells/><x:Row>${o - 1}</x:Row><x:Column>${i - 1}</x:Column></x:ClientData></v:shape>`;
      })
      .join("") +
    "</xml>"
  );
}
function Tn(e, t, n) {
  let r = Ye(t),
    o = Ea(n, vr),
    i = C(e, "legacyDrawing"),
    s = i ? (b(i, "r:id") ?? null) : null,
    l = s !== null ? qm(n, s) : Ea(n, Rr);
  return {
    commentsPath: o?.target !== void 0 ? ut(r, o.target) : null,
    commentsRelationshipId: o?.id ?? null,
    legacyDrawingRelationshipId: s,
    vmlPath: l?.target !== void 0 ? ut(r, l.target) : null,
    vmlRelationshipId: l?.id ?? null,
  };
}
function Jo(e, t) {
  let n = C(e, "legacyDrawing"),
    r = ee("legacyDrawing", [["r:id", t]]);
  if (n) return z(e, n, r);
  let o = Ne(e, _m);
  return e.slice(0, o) + r + e.slice(o);
}
function ei(e) {
  let t = C(e, "legacyDrawing");
  return t ? z(e, t, "") : e;
}
function ti(e, t, n) {
  if (
    new RegExp(`<Default\\b[^>]*Extension\\s*=\\s*["']${le(t)}["']`, "i").test(
      e,
    )
  )
    return e;
  let o = e.indexOf("</Types>");
  if (o === -1) throw new p("Content types file is missing </Types>");
  return (
    e.slice(0, o) +
    `<Default Extension="${D(t)}" ContentType="${D(n)}"/>` +
    e.slice(o)
  );
}
function ni(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/comments(\d+)\.xml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `xl/comments${t}.xml`;
}
function ri(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/drawings\/vmlDrawing(\d+)\.vml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `xl/drawings/vmlDrawing${t}.vml`;
}
function Wa(e) {
  if (e.length === 0) return null;
  let t = Number.POSITIVE_INFINITY,
    n = 0,
    r = Number.POSITIVE_INFINITY,
    o = 0;
  for (let i of e) {
    let { rowNumber: s, columnNumber: l } = Z(i.address);
    ((t = Math.min(t, s)),
      (n = Math.max(n, s)),
      (r = Math.min(r, l)),
      (o = Math.max(o, l)));
  }
  return { maxColumn: o, maxRow: n, minColumn: r, minRow: t };
}
function Nr(e, t, n, r, o) {
  return e.filter((i) => {
    let { rowNumber: s, columnNumber: l } = Z(i.address);
    return s >= t && s <= n && l >= r && l <= o;
  });
}
function oi(e, t, n, r, o) {
  return e.map((i) => {
    let { rowNumber: s, columnNumber: l } = Z(i.address);
    return { ...i, address: U(Km(s, r, o), Gm(l, t, n)) };
  });
}
function ii(e, t, n, r, o) {
  return e
    .filter((i) => {
      let { rowNumber: s, columnNumber: l } = Z(i.address);
      return !Jm(s, r, o) && !Qm(l, t, n);
    })
    .map((i) => {
      let { rowNumber: s, columnNumber: l } = Z(i.address);
      return { ...i, address: U(Ym(s, r, o), Zm(l, t, n)) };
    });
}
function jm(e) {
  let t = T(e, "t");
  return t.length === 0 ? "" : t.map((n) => $(n.innerXml ?? "")).join("");
}
function Ea(e, t) {
  for (let n of T(e, "Relationship")) {
    let r = b(n, "Id"),
      o = b(n, "Type"),
      i = b(n, "Target");
    if (r && o === t && i) return { id: r, target: i };
  }
  return null;
}
function qm(e, t) {
  for (let n of T(e, "Relationship")) {
    let r = b(n, "Id"),
      o = b(n, "Target");
    if (r === t && o) return { id: r, target: o };
  }
  return null;
}
function Gm(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function Km(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function Zm(e, t, n) {
  return t <= 0 || n <= 0 || e < t ? e : e - n;
}
function Ym(e, t, n) {
  return t <= 0 || n <= 0 || e < t ? e : e - n;
}
function Qm(e, t, n) {
  return t <= 0 || n <= 0 ? !1 : e >= t && e < t + n;
}
function Jm(e, t, n) {
  return t <= 0 || n <= 0 ? !1 : e >= t && e < t + n;
}
function $a(e, t, n, r) {
  let { attributesSource: o, innerXml: i } = eh(t),
    l = A(o).filter(([S]) => S !== "r" && S !== "t"),
    a = [["r", e]];
  (r !== null
    ? a.push(["t", "e"])
    : typeof n == "string"
      ? a.push(["t", "str"])
      : typeof n == "boolean" && a.push(["t", "b"]),
    a.push(...l));
  let u = i.indexOf("<f");
  if (u === -1) throw new p("Formula cell XML is missing <f>");
  let c = i.indexOf(">", u + 2);
  if (c === -1)
    throw new p("Formula cell XML is missing a closing <f> tag opener");
  if (nh(i.slice(u + 2, c)))
    throw new p("Self-closing formula tags are not supported");
  let f = i.indexOf("</f>", c + 1);
  if (f === -1) throw new p("Formula cell XML is missing </f>");
  let d = f + 4,
    m = i.replace(/<v(?:\s[^>]*)?\/>|<v(?:\s[^>]*)?>[\s\S]*?<\/v>/g, ""),
    h = th(n, r),
    g = h.length === 0 ? m : m.slice(0, d) + h + m.slice(d);
  return `<c ${v(a)}>${g}</c>`;
}
function eh(e) {
  let t = e.indexOf(">");
  if (t === -1) throw new p("Cell XML is missing opening tag");
  let n = e.lastIndexOf("</c>");
  if (n === -1) throw new p("Cell XML is missing closing tag");
  return {
    attributesSource: e.slice(2, t).trim(),
    innerXml: e.slice(t + 1, n),
  };
}
function th(e, t) {
  return t !== null
    ? `<v>${D(t)}</v>`
    : e === null
      ? ""
      : typeof e == "string"
        ? `<v>${D(e)}</v>`
        : typeof e == "boolean"
          ? `<v>${e ? "1" : "0"}</v>`
          : `<v>${String(e)}</v>`;
}
function nh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    let n = e[t];
    if (!(!n || /\s/.test(n))) return n === "/";
  }
  return !1;
}
function Xa(e, t, n) {
  let o = A(n ?? "").filter(([l]) => l !== "r" && l !== "t"),
    i = [["r", e]];
  (typeof t == "string"
    ? i.push(["t", "inlineStr"])
    : typeof t == "boolean" && i.push(["t", "b"]),
    i.push(...o));
  let s = v(i);
  if (t === null) return `<c ${s}/>`;
  if (typeof t == "string") {
    let a = t.trim() !== t ? ' xml:space="preserve"' : "";
    return `<c ${s}><is><t${a}>${D(t)}</t></is></c>`;
  }
  return typeof t == "boolean"
    ? `<c ${s}><v>${t ? "1" : "0"}</v></c>`
    : `<c ${s}><v>${String(t)}</v></c>`;
}
function Va(e, t, n, r) {
  let o = v(rh(e, t, n));
  if (!r || r.endsWith("/>")) return `<c ${o}/>`;
  let i = r.indexOf(">");
  if (i === -1) throw new p("Cell XML is missing opening tag");
  return `<c ${o}>${r.slice(i + 1)}`;
}
function za(e, t, n, r) {
  let i = A(r ?? "").filter(([u]) => u !== "r" && u !== "t"),
    s = [["r", e]];
  (typeof n == "string"
    ? s.push(["t", "str"])
    : typeof n == "boolean" && s.push(["t", "b"]),
    s.push(...i));
  let l = v(s),
    a = oh(n);
  return `<c ${l}><f>${D(t)}</f>${a}</c>`;
}
function La(e, t, n) {
  let { rowNumber: r, columnNumber: o } = Z(t),
    i = e.rows.get(r);
  if (i) {
    if (i.selfClosing) {
      let u = `<row ${i.attributesSource}>${n}</row>`;
      return e.xml.slice(0, i.start) + u + e.xml.slice(i.end);
    }
    let a = ih(i, o);
    return e.xml.slice(0, a) + n + e.xml.slice(a);
  }
  let s = `<row r="${r}">${n}</row>`,
    l = Kt(e, r);
  return e.xml.slice(0, l) + s + e.xml.slice(l);
}
function Kt(e, t) {
  for (let n of e.rowNumbers)
    if (n > t) {
      let r = e.rows.get(n);
      if (!r) break;
      return r.start;
    }
  return e.sheetDataInnerEnd;
}
function Oa(e, t, n) {
  if (typeof e == "string") return t;
  if (n === void 0) throw new p(`Missing cell value for row ${e}`);
  return n;
}
function Ba(e, t, n, r) {
  if (typeof e == "string") {
    if (typeof t != "string") throw new p(`Invalid formula: ${String(t)}`);
    return { formula: t, formulaOptions: n ?? {} };
  }
  if (typeof n != "string") throw new p(`Missing formula for row ${e}`);
  return { formula: n, formulaOptions: r };
}
function rh(e, t, n = "") {
  let o = A(n).filter(([s]) => s !== "r" && s !== "s"),
    i = [["r", e]];
  return (t !== null && i.push(["s", String(t)]), i.push(...o), i);
}
function oh(e) {
  return e === null
    ? ""
    : typeof e == "string"
      ? `<v>${D(e)}</v>`
      : typeof e == "boolean"
        ? `<v>${e ? "1" : "0"}</v>`
        : `<v>${String(e)}</v>`;
}
function ih(e, t) {
  for (let n of e.cells) if (n.columnNumber > t) return n.start;
  return e.innerEnd;
}
var Ua = [
  "sheetFormatPr",
  "cols",
  "sheetData",
  "autoFilter",
  "sortState",
  "mergeCells",
  "phoneticPr",
  "conditionalFormatting",
  "dataValidations",
  "hyperlinks",
  "printOptions",
  "pageMargins",
  "pageSetup",
  "headerFooter",
  "rowBreaks",
  "colBreaks",
  "customProperties",
  "cellWatches",
  "ignoredErrors",
  "smartTags",
  "drawing",
  "legacyDrawing",
  "legacyDrawingHF",
  "picture",
  "oleObjects",
  "controls",
  "webPublishItems",
  "tableParts",
  "extLst",
];
function Zt(e) {
  let { sheetViewTag: t } = Yt(e),
    n = t && t.innerXml !== null ? C(t.innerXml, "pane") : null;
  if (!n) return null;
  let r = b(n, "state");
  if (r && r !== "frozen" && r !== "frozenSplit") return null;
  let o = Number(b(n, "xSplit") ?? "0"),
    i = Number(b(n, "ySplit") ?? "0");
  return ((!Number.isFinite(o) || o < 0) && (!Number.isFinite(i) || i < 0)) ||
    (o === 0 && i === 0)
    ? null
    : {
        columnCount: Number.isFinite(o) ? o : 0,
        rowCount: Number.isFinite(i) ? i : 0,
        topLeftCell: b(n, "topLeftCell") ?? U(i + 1, o + 1),
        activePane: Fr(b(n, "activePane")),
      };
}
function Ha(e) {
  let t = Zt(e),
    n = ah(e);
  if (n.length === 0) return null;
  let r = t?.activePane ?? null;
  return (
    n.find((i) => i.pane === r) ??
    n.find((i) => i.activeCell !== null || i.range !== null) ??
    n[0] ??
    null
  );
}
function _a(e, t, n) {
  let r = sh(t, n),
    o = lh(t, n),
    { sheetViewsTag: i, sheetViewTag: s } = Yt(e);
  if (!i) {
    let d = Ne(e, Ua);
    return (
      e.slice(0, d) +
      `<sheetViews><sheetView workbookViewId="0">${r}${o}</sheetView></sheetViews>` +
      e.slice(d)
    );
  }
  if (!s)
    return z(
      e,
      i,
      `<sheetViews><sheetView workbookViewId="0">${r}${o}</sheetView></sheetViews>`,
    );
  let l = A(s.attributesSource);
  Mr(l, "workbookViewId", "0");
  let a = s.innerXml ?? "",
    u = qn(a, [...T(a, "pane"), ...T(a, "selection")]),
    c = v(l),
    f = `<sheetView${c ? ` ${c}` : ""}>${r}${o}${u}</sheetView>`;
  return an(e, i, s, f);
}
function ja(e) {
  let { sheetViewsTag: t, sheetViewTag: n } = Yt(e);
  if (!t || !n) return e;
  let r = A(n.attributesSource);
  Mr(r, "workbookViewId", "0");
  let o = n.innerXml ?? "",
    i = C(o, "pane");
  if (!i) return e;
  let s = Fr(b(i, "activePane")),
    l = T(o, "selection"),
    a = l.map((h) => ({ attributes: A(h.attributesSource), xml: h.source })),
    u =
      a.find((h) => h.attributes.find(([g]) => g === "pane")?.[1] === s) ??
      a.find((h) =>
        h.attributes.some(([g]) => g === "activeCell" || g === "sqref"),
      ) ??
      a[0],
    c = u ? Rt(u.attributes.filter(([h]) => h !== "pane")) : "",
    f = qn(o, [i, ...l]),
    d = v(r),
    m = `<sheetView${d ? ` ${d}` : ""}>${c}${f}</sheetView>`;
  return an(e, t, n, m);
}
function qa(e, t, n) {
  let o = Zt(e)?.activePane ?? null,
    i = Rt([...(o ? [["pane", o]] : []), ["activeCell", t], ["sqref", n]]),
    { sheetViewsTag: s, sheetViewTag: l } = Yt(e);
  if (!s) {
    let S = Ne(e, Ua);
    return (
      e.slice(0, S) +
      `<sheetViews><sheetView workbookViewId="0">${i}</sheetView></sheetViews>` +
      e.slice(S)
    );
  }
  if (!l)
    return z(
      e,
      s,
      `<sheetViews><sheetView workbookViewId="0">${i}</sheetView></sheetViews>`,
    );
  let a = A(l.attributesSource);
  Mr(a, "workbookViewId", "0");
  let u = l.innerXml ?? "",
    c = T(u, "selection"),
    f = !1,
    d = 0,
    m = "";
  for (let S of c) {
    m += u.slice(d, S.start);
    let w = Fr(b(S, "pane"));
    (w === o || (!f && o === null && w === null)
      ? ((f = !0), (m += i))
      : (m += S.source),
      (d = S.end));
  }
  ((m += u.slice(d)), f || (m += i));
  let h = v(a),
    g = `<sheetView${h ? ` ${h}` : ""}>${m}</sheetView>`;
  return an(e, s, l, g);
}
function Ga(e) {
  let { sheetViewsTag: t, sheetViewTag: n } = Yt(e);
  if (!t || !n) return e;
  let r = A(n.attributesSource);
  Mr(r, "workbookViewId", "0");
  let o = n.innerXml ?? "",
    i = T(o, "selection");
  if (i.length === 0) return e;
  let s = qn(o, i),
    l = v(r),
    a = `<sheetView${l ? ` ${l}` : ""}>${s}</sheetView>`;
  return an(e, t, n, a);
}
function Yt(e) {
  let t = C(e, "sheetViews");
  return {
    sheetViewTag: t && t.innerXml !== null ? C(t.innerXml, "sheetView") : null,
    sheetViewsTag: t,
  };
}
function Mr(e, t, n) {
  e.some(([r]) => r === t) || e.push([t, n]);
}
function sh(e, t) {
  let n = [["state", "frozen"]];
  (e > 0 && n.push(["xSplit", String(e)]),
    t > 0 && n.push(["ySplit", String(t)]),
    n.push(["topLeftCell", U(t + 1, e + 1)]));
  let r = uh(e, t);
  return (r && n.push(["activePane", r]), `<pane ${v(n)}/>`);
}
function lh(e, t) {
  let n = U(t + 1, e + 1);
  return e > 0 && t > 0
    ? [
        Rt([["pane", "topRight"]]),
        Rt([["pane", "bottomLeft"]]),
        Rt([
          ["pane", "bottomRight"],
          ["activeCell", n],
          ["sqref", n],
        ]),
      ].join("")
    : e > 0
      ? Rt([
          ["pane", "topRight"],
          ["activeCell", n],
          ["sqref", n],
        ])
      : Rt([
          ["pane", "bottomLeft"],
          ["activeCell", n],
          ["sqref", n],
        ]);
}
function ah(e) {
  let { sheetViewTag: t } = Yt(e);
  return T(t?.innerXml ?? e, "selection").map((n) => {
    let r = b(n, "activeCell"),
      o = b(n, "sqref");
    return {
      activeCell: r ? H(r) : null,
      range: o ? xe(o) : null,
      pane: Fr(b(n, "pane")),
    };
  });
}
function Rt(e) {
  return e.length === 0 ? "<selection/>" : `<selection ${v(e)}/>`;
}
function uh(e, t) {
  return e > 0 && t > 0
    ? "bottomRight"
    : e > 0
      ? "topRight"
      : t > 0
        ? "bottomLeft"
        : null;
}
function Fr(e) {
  return e === "bottomLeft" || e === "topRight" || e === "bottomRight"
    ? e
    : null;
}
function Ka(e) {
  let t = e.length;
  for (; t > 0 && pe(e.charCodeAt(t - 1));) t -= 1;
  for (
    t > 0 && e.charCodeAt(t - 1) === 47 && (t -= 1);
    t > 0 && pe(e.charCodeAt(t - 1));
  )
    t -= 1;
  let n = 0;
  for (; n < t && pe(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function ch(e, t, n, r) {
  return (
    si(e, t, n, "f") ||
    si(e, t, n, "v") ||
    (r === "inlineStr" && si(e, t, n, "is"))
  );
}
function Za(e) {
  let t = e.length - 1;
  for (; t >= 0 && pe(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function pe(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
function An(e) {
  let t = 0,
    n = 0;
  for (; n < e.length;) {
    let r = e.charCodeAt(n);
    if (r === 36) {
      n += 1;
      continue;
    }
    if ((r >= 97 && r <= 122 && (r -= 32), r < 65 || r > 90)) break;
    ((t = t * 26 + (r - 64)), (n += 1));
  }
  if (t === 0) throw new p(`Invalid cell address: ${e}`);
  return t;
}
function Dr(e, t) {
  let n = t,
    r = 0;
  for (; r < e.length;) {
    let o = e.indexOf(n, r);
    if (o === -1) return;
    let i = o === 0 ? 32 : e.charCodeAt(o - 1);
    if (mh(i)) {
      let s = o + n.length;
      for (; s < e.length && pe(e.charCodeAt(s));) s += 1;
      if (e.charCodeAt(s) !== 61) {
        r = o + n.length;
        continue;
      }
      for (s += 1; s < e.length && pe(e.charCodeAt(s));) s += 1;
      let l = e.charCodeAt(s);
      if (l !== 34 && l !== 39) {
        r = o + n.length;
        continue;
      }
      let a = s + 1,
        u = e.indexOf(String.fromCharCode(l), a);
      return u === -1 ? void 0 : e.slice(a, u);
    }
    r = o + n.length;
  }
}
function Tt(e, t, n) {
  for (; n < t;) {
    let r = e.indexOf("<c", n);
    if (r === -1 || r >= t) return null;
    let o = e.charCodeAt(r + 2);
    if (!Ya(o)) {
      n = r + 2;
      continue;
    }
    let i = e.indexOf(">", r + 2);
    if (i === -1 || i > t) return null;
    let s = fh(e, r + 2, i),
      l = s.selfClosing ? i + 1 : e.indexOf("</c>", i + 1);
    if (!s.addressSource || l === -1) {
      n = i + 1;
      continue;
    }
    let a = s.selfClosing ? l : i + 1,
      u = l;
    return {
      addressSource: s.addressSource,
      columnNumber: An(s.addressSource),
      innerEnd: u,
      innerStart: a,
      logical: ch(e, a, u, s.rawType),
      nextCursor: s.selfClosing ? l : l + 4,
      rawType: s.rawType,
    };
  }
  return null;
}
function fh(e, t, n) {
  let r,
    o = null,
    i = t;
  for (; i < n;) {
    for (; i < n && pe(e.charCodeAt(i));) i += 1;
    if (i >= n || e.charCodeAt(i) === 47) break;
    let s = i;
    for (; i < n;) {
      let f = e.charCodeAt(i);
      if (f === 61 || f === 47 || pe(f)) break;
      i += 1;
    }
    let l = i - s;
    for (; i < n && pe(e.charCodeAt(i));) i += 1;
    if (i >= n || e.charCodeAt(i) !== 61) {
      for (; i < n && !pe(e.charCodeAt(i));) i += 1;
      continue;
    }
    for (i += 1; i < n && pe(e.charCodeAt(i));) i += 1;
    if (i >= n) break;
    let a = e.charCodeAt(i);
    if (a !== 34 && a !== 39) continue;
    let u = i + 1,
      c = e.indexOf(String.fromCharCode(a), u);
    if (c === -1 || c > n) break;
    if (l === 1) {
      let f = e.charCodeAt(s);
      f === 114 ? (r = e.slice(u, c)) : f === 116 && (o = e.slice(u, c));
    }
    i = c + 1;
  }
  return { addressSource: r, rawType: o, selfClosing: dh(e, t, n) };
}
function si(e, t, n, r) {
  let o = `<${r}`,
    i = t;
  for (; i < n;) {
    let s = e.indexOf(o, i);
    if (s === -1 || s >= n) return !1;
    let l = e.charCodeAt(s + o.length);
    if (Ya(l)) return !0;
    i = s + o.length;
  }
  return !1;
}
function dh(e, t, n) {
  let r = n - 1;
  for (; r >= t && pe(e.charCodeAt(r));) r -= 1;
  return r >= t && e.charCodeAt(r) === 47;
}
function Ya(e) {
  return e === 47 || e === 62 || pe(e);
}
function mh(e) {
  return e === 47 || pe(e);
}
var ai = new WeakMap();
function fi(e) {
  ai.delete(e);
}
function tu(e) {
  let t = di(e);
  if (!t.manifest) {
    let r = e
      .getSheetNames()
      .map((o) => ({ name: o, visibility: e.getSheetVisibility(o) }));
    t.manifest = {
      activeSheetName: r.length === 0 ? null : e.getActiveSheet().name,
      definedNames: e.getDefinedNames().map(eu),
      sheetCount: r.length,
      sheets: r,
      visibleSheetCount: r.filter((o) => o.visibility === "visible").length,
    };
  }
  return {
    activeSheetName: t.manifest.activeSheetName,
    definedNames: t.manifest.definedNames.map(eu),
    sheetCount: t.manifest.sheetCount,
    sheets: t.manifest.sheets.map((n) => ({ ...n })),
    visibleSheetCount: t.manifest.visibleSheetCount,
  };
}
function nu(e, t, n) {
  au(n);
  let r = ph(e, t),
    o = ou(n, r.usedBounds),
    i = new Map(),
    s = ui(r.base.rowInfos, n.startRow, n.endRow),
    l = Ah(e, r, s, n.startColumn, n.endColumn, i);
  if (!o.viewport)
    return {
      ...Mh(
        t.name,
        o.requestedRange,
        o.sheetRange,
        o.rowCount,
        o.columnCount,
        r,
      ),
      cellAlignments: l.cellAlignments,
    };
  let a = o.viewport,
    u = ui(r.base.rowInfos, a.clampedStartRow, a.clampedEndRow),
    c = Rh(e, r.base.rowInfos, u, i),
    f = Th(e, r.columnDefinitions, a.clampedStartColumn, a.clampedEndColumn, i);
  return {
    autoFilter: cu(r.autoFilter),
    cellAlignments: l.cellAlignments,
    cells: l.cells,
    clampedRange: a.clampedRange,
    comments: Nr(
      r.comments,
      a.clampedStartRow,
      a.clampedEndRow,
      a.clampedStartColumn,
      a.clampedEndColumn,
    ).map((d) => ({ ...d })),
    columnAlignments: f.columnAlignments,
    columnCount: o.columnCount,
    columnStyleIds: f.columnStyleIds,
    columnWidths: f.columnWidths,
    freezePane: uu(r.freezePane),
    hiddenColumns: f.hiddenColumns,
    hiddenRows: c.hiddenRows,
    mergedRanges: r.mergedRanges
      .filter((d) =>
        Ph(
          d,
          a.clampedStartRow,
          a.clampedEndRow,
          a.clampedStartColumn,
          a.clampedEndColumn,
        ),
      )
      .map((d) => d.ref),
    requestedRange: o.requestedRange,
    rowAlignments: c.rowAlignments,
    rowCount: o.rowCount,
    rowHeights: c.rowHeights,
    rowStyleIds: c.rowStyleIds,
    sheetName: t.name,
    sheetRange: o.sheetRange,
  };
}
function ru(e, t, n) {
  au(n);
  let r = hh(e, t),
    o = ou(n, r.usedBounds);
  if (!o.viewport)
    return Fh(
      t.name,
      o.requestedRange,
      o.sheetRange,
      o.rowCount,
      o.columnCount,
    );
  let i = o.viewport,
    s = ui(r.rowInfos, i.clampedStartRow, i.clampedEndRow);
  return {
    cells: Ih(e, r, s, i.clampedStartColumn, i.clampedEndColumn).cells,
    clampedRange: i.clampedRange,
    columnCount: o.columnCount,
    requestedRange: o.requestedRange,
    rowCount: o.rowCount,
    sheetName: t.name,
    sheetRange: o.sheetRange,
  };
}
function ou(e, t) {
  let n = me(e.startRow, e.startColumn, e.endRow, e.endColumn),
    r = t?.maxRow ?? 0,
    o = t?.maxColumn ?? 0,
    i = t ? me(t.minRow, t.minColumn, t.maxRow, t.maxColumn) : null;
  if (r === 0 || o === 0 || e.startRow > r || e.startColumn > o)
    return {
      columnCount: o,
      requestedRange: n,
      rowCount: r,
      sheetRange: i,
      viewport: null,
    };
  let s = Math.max(1, Math.min(e.startRow, r)),
    l = Math.max(1, Math.min(e.endRow, r)),
    a = Math.max(1, Math.min(e.startColumn, o)),
    u = Math.max(1, Math.min(e.endColumn, o));
  return s > l || a > u
    ? {
        columnCount: o,
        requestedRange: n,
        rowCount: r,
        sheetRange: i,
        viewport: null,
      }
    : {
        columnCount: o,
        requestedRange: n,
        rowCount: r,
        sheetRange: i,
        viewport: {
          clampedEndColumn: u,
          clampedEndRow: l,
          clampedRange: me(s, a, l, u),
          clampedStartColumn: a,
          clampedStartRow: s,
        },
      };
}
function di(e) {
  let t = ai.get(e);
  return (
    t ||
      ((t = { baseSheetCaches: new Map(), fullSheetCaches: new Map() }),
      ai.set(e, t)),
    t
  );
}
function hh(e, t) {
  let n = di(e),
    r = n.baseSheetCaches.get(t.path);
  return (r || ((r = iu(e, t).base), n.baseSheetCaches.set(t.path, r)), r);
}
function ph(e, t) {
  let n = di(e),
    r = n.fullSheetCaches.get(t.path);
  if (r) return r;
  let o = Ms(e, t.path);
  if (o) {
    let l = o.rows.map((u) => {
        let c = su(u.cells);
        return {
          attributesSource: u.attributesSource,
          rowNumber: u.rowNumber,
          innerStart: 0,
          innerEnd: 0,
          minColumnNumber: u.cells[0]?.columnNumber ?? 0,
          physicalMaxColumnNumber:
            u.cells[u.cells.length - 1]?.columnNumber ?? 0,
          maxColumnNumber: c.maxColumnNumber,
          used: c.used,
        };
      }),
      a = {
        sheetXml: o.sheetXml,
        rowInfos: l,
        usedBounds: lu(l),
        preparedCells: new Map(o.rows.map((u) => [u.rowNumber, u.cells])),
      };
    return ((r = Qa(t, a, new Map())), n.fullSheetCaches.set(t.path, r), r);
  }
  let i = n.baseSheetCaches.get(t.path),
    s;
  if (i) s = kh(i);
  else {
    let l = iu(e, t, { collectSharedFormulaAnchors: !0 });
    ((i = l.base),
      (s = l.sharedFormulaAnchors),
      n.baseSheetCaches.set(t.path, i));
  }
  return ((r = Qa(t, i, s)), n.fullSheetCaches.set(t.path, r), r);
}
function Qa(e, t, n) {
  let r = t.sheetXml,
    o = e.getComments();
  return {
    base: t,
    autoFilter: fn(r),
    columnDefinitions: Ze(r).map((i) => ({
      hidden: zh(i.attributes),
      max: i.max,
      min: i.min,
      styleId: Vh(i.attributes),
      width: Lh(i.attributes),
    })),
    comments: o,
    freezePane: Zt(r),
    mergedRanges: vn(r).map((i) => {
      let s = O(i);
      return {
        endColumn: s.endColumn,
        endRow: s.endRow,
        ref: i,
        startColumn: s.startColumn,
        startRow: s.startRow,
      };
    }),
    sharedFormulaAnchors: n,
    usedBounds: xh(t.usedBounds, Wa(o)),
  };
}
function iu(e, t, n = {}) {
  let r = e.readEntryText(t.path),
    o = new Map(),
    i = [],
    { sheetDataInnerEnd: s, sheetDataInnerStart: l } = gh(r),
    a = l,
    u = 0,
    c = !0;
  for (; a < s;) {
    let f = r.indexOf("<row", a);
    if (f === -1 || f >= s) break;
    let d = r.indexOf(">", f + 4);
    if (d === -1 || d >= s) break;
    let m = Fo(r.slice(f + 4, d)),
      h = m.selfClosing ? d + 1 : r.indexOf("</row>", d + 1);
    if (!m.rowNumberText || h === -1) {
      a = d + 1;
      continue;
    }
    let g = Number(m.rowNumberText),
      S = m.selfClosing ? h : d + 1,
      w = (m.selfClosing, h);
    (i.push(
      n.collectSharedFormulaAnchors
        ? Sh(e, r, S, w, m.attributesSource, m.selfClosing, g, o)
        : bh(r, S, w, m.attributesSource, m.selfClosing, g),
    ),
      g < u && (c = !1),
      (u = g),
      (a = m.selfClosing ? h : h + 6));
  }
  return (
    c || i.sort((f, d) => f.rowNumber - d.rowNumber),
    {
      base: { rowInfos: i, sheetXml: r, usedBounds: lu(i) },
      sharedFormulaAnchors: o,
    }
  );
}
function gh(e) {
  let t = e.indexOf("<sheetData");
  if (t === -1) throw new p("Worksheet is missing <sheetData>");
  let n = e.indexOf(">", t),
    r = e.indexOf("</sheetData>", n + 1);
  if (n === -1 || r === -1) throw new p("Worksheet is missing <sheetData>");
  return { sheetDataInnerEnd: r, sheetDataInnerStart: n + 1 };
}
function bh(e, t, n, r, o, i) {
  if (o)
    return {
      attributesSource: r,
      innerEnd: n,
      innerStart: t,
      maxColumnNumber: 0,
      minColumnNumber: 0,
      rowNumber: i,
      used: !1,
    };
  let s = [],
    l = t,
    a = 0,
    u = !0,
    c = Tt(e, n, l);
  for (; c;)
    (s.push({ columnNumber: c.columnNumber, logical: c.logical }),
      c.columnNumber < a && (u = !1),
      (a = c.columnNumber),
      (l = c.nextCursor),
      (c = Tt(e, n, l)));
  u || s.sort((d, m) => d.columnNumber - m.columnNumber);
  let f = Dh(s);
  return {
    attributesSource: r,
    innerEnd: n,
    innerStart: t,
    maxColumnNumber: f.maxColumnNumber,
    physicalMaxColumnNumber: s[s.length - 1]?.columnNumber ?? 0,
    minColumnNumber: s[0]?.columnNumber ?? 0,
    rowNumber: i,
    used: f.used,
  };
}
function Sh(e, t, n, r, o, i, s, l) {
  if (i)
    return {
      attributesSource: o,
      innerEnd: r,
      innerStart: n,
      maxColumnNumber: 0,
      minColumnNumber: 0,
      rowNumber: s,
      used: !1,
    };
  let a = [],
    u = n,
    c = 0,
    f = !0;
  for (; u < r;) {
    let m = t.indexOf("<c", u);
    if (m === -1 || m >= r) break;
    let h = t.indexOf(">", m + 2);
    if (h === -1 || h > r) break;
    let g = gn(t.slice(m + 2, h)),
      S = g.selfClosing ? h + 1 : t.indexOf("</c>", h + 1);
    if (!g.addressSource || S === -1) {
      u = h + 1;
      continue;
    }
    let w = An(g.addressSource),
      y = pn(
        e,
        g.rawType,
        g.styleIdText === void 0 ? null : Number(g.styleIdText),
        t,
        g.selfClosing ? S : h + 1,
        (g.selfClosing, S),
      );
    (a.push({ columnNumber: w, snapshot: y.snapshot }),
      wh(y.formulaAttributesSource, y.snapshot, s, w, l),
      w < c && (f = !1),
      (c = w),
      (u = g.selfClosing ? S : S + 4));
  }
  f || a.sort((m, h) => m.columnNumber - h.columnNumber);
  let d = su(a);
  return {
    attributesSource: o,
    innerEnd: r,
    innerStart: n,
    maxColumnNumber: d.maxColumnNumber,
    physicalMaxColumnNumber: a[a.length - 1]?.columnNumber ?? 0,
    minColumnNumber: a[0]?.columnNumber ?? 0,
    rowNumber: s,
    used: d.used,
  };
}
function wh(e, t, n, r, o) {
  let i = mi(e);
  !i ||
    t.formula === null ||
    t.formula.length === 0 ||
    o.set(i.sharedIndex, { columnNumber: r, formula: t.formula, rowNumber: n });
}
function su(e) {
  if (e.length === 0) return { maxColumnNumber: 0, used: !1 };
  let t = -1;
  for (let r = e.length - 1; r >= 0; r -= 1)
    if (ci(e[r].snapshot)) {
      t = r;
      break;
    }
  if (t === -1) {
    let r = e[0].columnNumber;
    for (let o = 1; o < e.length; o += 1) {
      let i = e[o].columnNumber;
      if (i > r + 1) break;
      r = i;
    }
    return { maxColumnNumber: r, used: !1 };
  }
  let n = e[t].columnNumber;
  for (let r = t + 1; r < e.length; r += 1) {
    let o = e[r];
    if (ci(o.snapshot) || o.columnNumber > n + 1) break;
    n = o.columnNumber;
  }
  return { maxColumnNumber: n, used: !0 };
}
function lu(e) {
  let t = Number.POSITIVE_INFINITY,
    n = 0,
    r = Number.POSITIVE_INFINITY,
    o = 0,
    i = !1;
  for (let s of e)
    (s.maxColumnNumber > 0 &&
      ((r = Math.min(r, s.minColumnNumber || s.maxColumnNumber)),
      (o = Math.max(o, s.maxColumnNumber))),
      s.used &&
        ((i = !0),
        (t = Math.min(t, s.rowNumber)),
        (n = Math.max(n, s.rowNumber))));
  return i ? { maxColumn: o, maxRow: n, minColumn: r, minRow: t } : null;
}
function xh(e, t) {
  return e
    ? t
      ? {
          maxColumn: Math.max(e.maxColumn, t.maxColumn),
          maxRow: Math.max(e.maxRow, t.maxRow),
          minColumn: Math.min(e.minColumn, t.minColumn),
          minRow: Math.min(e.minRow, t.minRow),
        }
      : e
    : t;
}
function ui(e, t, n) {
  return { endExclusiveIndex: Ch(e, n), startIndex: yh(e, t) };
}
function yh(e, t) {
  let n = 0,
    r = e.length;
  for (; n < r;) {
    let o = Math.floor((n + r) / 2);
    e[o].rowNumber < t ? (n = o + 1) : (r = o);
  }
  return n;
}
function Ch(e, t) {
  let n = 0,
    r = e.length;
  for (; n < r;) {
    let o = Math.floor((n + r) / 2);
    e[o].rowNumber <= t ? (n = o + 1) : (r = o);
  }
  return n;
}
function kh(e) {
  let t = new Map();
  for (let n of e.rowInfos) {
    let r = n.innerStart;
    for (; r < n.innerEnd;) {
      let o = e.sheetXml.indexOf("<c", r);
      if (o === -1 || o >= n.innerEnd) break;
      let i = e.sheetXml.indexOf(">", o + 2);
      if (i === -1 || i > n.innerEnd) break;
      let s = gn(e.sheetXml.slice(o + 2, i)),
        l = s.selfClosing ? i + 1 : e.sheetXml.indexOf("</c>", i + 1);
      if (!s.addressSource || l === -1) {
        r = i + 1;
        continue;
      }
      let a = An(s.addressSource),
        u = vh(e.sheetXml, s.selfClosing ? l : i + 1, (s.selfClosing, l));
      (u &&
        t.set(u.sharedIndex, {
          columnNumber: a,
          formula: u.formula,
          rowNumber: n.rowNumber,
        }),
        (r = s.selfClosing ? l : l + 4));
    }
  }
  return t;
}
function mi(e) {
  if (e.length === 0 || Dr(e, "t") !== "shared") return null;
  let t = Dr(e, "si");
  return t ? { hasRef: Dr(e, "ref") !== void 0, sharedIndex: t } : null;
}
function vh(e, t, n) {
  let r = e.indexOf("<f", t);
  if (r === -1 || r >= n) return null;
  let o = e.charCodeAt(r + 2);
  if (o !== 62 && o !== 47 && !pe(o)) return null;
  let i = e.indexOf(">", r + 2);
  if (i === -1 || i >= n) return null;
  let s = e.slice(r + 2, i);
  if (Za(s)) return null;
  let l = mi(Ka(s));
  if (!l) return null;
  let a = e.indexOf("</f>", i + 1);
  if (a === -1 || a >= n) return null;
  let u = e.slice(i + 1, a);
  return u.length === 0 ? null : { formula: $(u), sharedIndex: l.sharedIndex };
}
function Rh(e, t, n, r) {
  let o = [],
    i = {},
    s = {},
    l = {};
  for (let a = n.startIndex; a < n.endExclusiveIndex; a += 1) {
    let u = t[a],
      c = wr(u.attributesSource);
    if (c !== null) {
      l[String(u.rowNumber)] = c;
      let d = hi(e, c, r);
      d && (i[String(u.rowNumber)] = d);
    }
    let f = Rn(u.attributesSource);
    (f !== null && (s[String(u.rowNumber)] = f),
      xr(u.attributesSource) && o.push(u.rowNumber));
  }
  return { hiddenRows: o, rowAlignments: i, rowHeights: s, rowStyleIds: l };
}
function Th(e, t, n, r, o) {
  let i = {},
    s = {},
    l = {},
    a = [],
    u = r - n + 1,
    c = new Array(u).fill(null),
    f = new Array(u).fill(null),
    d = new Array(u).fill(!1);
  for (let m of t) {
    let h = Math.max(m.min, n),
      g = Math.min(m.max, r);
    if (!(h > g))
      for (let S = h; S <= g; S += 1) {
        let w = S - n;
        ((c[w] = m.styleId), (f[w] = m.width), (d[w] = m.hidden));
      }
  }
  for (let m = n; m <= r; m += 1) {
    let h = m - n,
      g = c[h],
      S = f[h],
      w = d[h] ?? !1,
      y = Se(m);
    if (g !== null) {
      s[y] = g;
      let x = hi(e, g, o);
      x && (i[y] = x);
    }
    (S !== null && (l[y] = S), w && a.push(y));
  }
  return {
    columnAlignments: i,
    columnStyleIds: s,
    columnWidths: l,
    hiddenColumns: a,
  };
}
function Ah(e, t, n, r, o, i) {
  let s = {},
    l = [],
    a = t.base;
  for (let u = n.startIndex; u < n.endExclusiveIndex; u += 1) {
    let c = a.rowInfos[u];
    if (
      c.minColumnNumber === 0 ||
      (c.physicalMaxColumnNumber ?? 0) < r ||
      c.minColumnNumber > o
    )
      continue;
    let f = a.preparedCells?.get(c.rowNumber);
    if (f) {
      for (let m of f) {
        if (m.columnNumber < r || m.columnNumber > o) continue;
        let h = Se(m.columnNumber) + c.rowNumber;
        Ja(e, m.snapshot, h, c.rowNumber, m.columnNumber, i, l, s);
      }
      continue;
    }
    let d = c.innerStart;
    for (; d < c.innerEnd;) {
      let m = a.sheetXml.indexOf("<c", d);
      if (m === -1 || m >= c.innerEnd) break;
      let h = a.sheetXml.indexOf(">", m + 2);
      if (h === -1 || h > c.innerEnd) break;
      let g = gn(a.sheetXml.slice(m + 2, h)),
        S = g.selfClosing ? h + 1 : a.sheetXml.indexOf("</c>", h + 1);
      if (!g.addressSource || S === -1) {
        d = h + 1;
        continue;
      }
      let w = g.addressSource.toUpperCase(),
        y = An(g.addressSource);
      if (((d = g.selfClosing ? S : S + 4), y < r || y > o)) continue;
      let x = pn(
          e,
          g.rawType,
          g.styleIdText === void 0 ? null : Number(g.styleIdText),
          a.sheetXml,
          g.selfClosing ? S : h + 1,
          (g.selfClosing, S),
        ),
        k = Nh(
          x.formulaAttributesSource,
          x.snapshot,
          c.rowNumber,
          y,
          t.sharedFormulaAnchors,
        );
      Ja(e, k, w, c.rowNumber, y, i, l, s);
    }
  }
  return { cellAlignments: s, cells: l };
}
function Ja(e, t, n, r, o, i, s, l) {
  if (t.styleId !== null) {
    let a = hi(e, t.styleId, i);
    a && (l[n] = a);
  }
  ci(t) &&
    s.push({
      address: n,
      columnNumber: o,
      rowNumber: r,
      exists: t.exists,
      error: t.error ? { ...t.error } : null,
      formula: t.formula,
      rawType: t.rawType,
      styleId: t.styleId,
      type: t.type,
      value: t.value,
      displayValue: Eh(t),
    });
}
function Ih(e, t, n, r, o) {
  let i = [];
  for (let s = n.startIndex; s < n.endExclusiveIndex; s += 1) {
    let l = t.rowInfos[s];
    if (
      l.maxColumnNumber === 0 ||
      l.maxColumnNumber < r ||
      l.minColumnNumber > o
    )
      continue;
    let a = l.innerStart,
      u = Tt(t.sheetXml, l.innerEnd, a);
    for (; u;) {
      if (((a = u.nextCursor), u.columnNumber < r || u.columnNumber > o)) {
        u = Tt(t.sheetXml, l.innerEnd, a);
        continue;
      }
      if (!u.logical) {
        u = Tt(t.sheetXml, l.innerEnd, a);
        continue;
      }
      let c = pn(e, u.rawType, null, t.sheetXml, u.innerStart, u.innerEnd);
      (i.push({
        address: u.addressSource.toUpperCase(),
        columnNumber: u.columnNumber,
        rowNumber: l.rowNumber,
        value: c.snapshot.value,
      }),
        (u = Tt(t.sheetXml, l.innerEnd, a)));
    }
  }
  return { cells: i };
}
function Nh(e, t, n, r, o) {
  let i = mi(e);
  if (!i || i.hasRef || (t.formula !== null && t.formula.length > 0)) return t;
  let s = o.get(i.sharedIndex);
  return s
    ? {
        ...t,
        formula: wt(s.formula, r - s.columnNumber, n - s.rowNumber),
        type: "formula",
      }
    : t;
}
function Mh(e, t, n, r, o, i) {
  return {
    autoFilter: cu(i.autoFilter),
    cellAlignments: {},
    cells: [],
    clampedRange: null,
    comments: [],
    columnAlignments: {},
    columnCount: o,
    columnStyleIds: {},
    columnWidths: {},
    freezePane: uu(i.freezePane),
    hiddenColumns: [],
    hiddenRows: [],
    mergedRanges: [],
    requestedRange: t,
    rowAlignments: {},
    rowCount: r,
    rowHeights: {},
    rowStyleIds: {},
    sheetName: e,
    sheetRange: n,
  };
}
function Fh(e, t, n, r, o) {
  return {
    cells: [],
    clampedRange: null,
    columnCount: o,
    requestedRange: t,
    rowCount: r,
    sheetName: e,
    sheetRange: n,
  };
}
function au(e) {
  if (
    (j(e.startRow),
    j(e.endRow),
    ot(e.startColumn),
    ot(e.endColumn),
    e.endRow < e.startRow)
  )
    throw new p(`Invalid row window: ${e.startRow}:${e.endRow}`);
  if (e.endColumn < e.startColumn)
    throw new p(`Invalid column window: ${e.startColumn}:${e.endColumn}`);
}
function ci(e) {
  return e.formula !== null || e.value !== null;
}
function Dh(e) {
  if (e.length === 0) return { maxColumnNumber: 0, used: !1 };
  let t = -1;
  for (let r = e.length - 1; r >= 0; r -= 1)
    if (e[r].logical) {
      t = r;
      break;
    }
  if (t === -1) {
    let r = e[0].columnNumber;
    for (let o = 1; o < e.length; o += 1) {
      let i = e[o].columnNumber;
      if (i > r + 1) break;
      r = i;
    }
    return { maxColumnNumber: r, used: !1 };
  }
  let n = e[t].columnNumber;
  for (let r = t + 1; r < e.length; r += 1) {
    let o = e[r];
    if (o.logical || o.columnNumber > n + 1) break;
    n = o.columnNumber;
  }
  return { maxColumnNumber: n, used: !0 };
}
function Ph(e, t, n, r, o) {
  return !(
    e.endRow < t ||
    e.startRow > n ||
    e.endColumn < r ||
    e.startColumn > o
  );
}
function Eh(e) {
  return e.error
    ? e.error.text
    : e.value === null
      ? null
      : typeof e.value == "boolean"
        ? e.value
          ? "TRUE"
          : "FALSE"
        : String(e.value);
}
function eu(e) {
  return { ...e };
}
function hi(e, t, n) {
  if (n.has(t)) return li(n.get(t) ?? null);
  let r = e.getStyle(t)?.alignment ?? null;
  return (n.set(t, r ? li(r) : null), li(r));
}
function uu(e) {
  return e ? { ...e } : null;
}
function li(e) {
  return e ? { ...e } : null;
}
function cu(e) {
  return e
    ? {
        columns: e.columns.map(Wh),
        range: e.range,
        sortState:
          e.sortState === null
            ? null
            : e.sortState
              ? {
                  conditions: e.sortState.conditions.map((t) => ({ ...t })),
                  range: e.sortState.range,
                }
              : void 0,
      }
    : null;
}
function Wh(e) {
  switch (e.kind) {
    case "values":
      return {
        columnNumber: e.columnNumber,
        includeBlank: e.includeBlank,
        kind: "values",
        values: [...e.values],
      };
    case "blank":
      return { ...e };
    case "custom":
      return {
        columnNumber: e.columnNumber,
        conditions: e.conditions.map($h),
        join: e.join,
        kind: "custom",
      };
    case "dateGroup":
      return {
        columnNumber: e.columnNumber,
        items: e.items.map(Xh),
        kind: "dateGroup",
      };
    case "color":
      return { ...e };
    case "dynamic":
      return { ...e };
    case "top10":
      return { ...e };
    case "icon":
      return { ...e };
  }
}
function $h(e) {
  return { ...e };
}
function Xh(e) {
  return { ...e };
}
function Vh(e) {
  let t = e.find(([r]) => r === "style")?.[1];
  if (t === void 0) return null;
  let n = Number(t);
  return Number.isInteger(n) ? n : null;
}
function zh(e) {
  let t = q(v(e), "hidden");
  return t === "1" || t === "true";
}
function Lh(e) {
  let t = q(v(e), "width");
  if (t === void 0) return null;
  let n = Number(t);
  return Number.isFinite(n) ? n : null;
}
var Mn = class {
  name;
  path;
  relationshipId;
  cellHandles = new Map();
  hasPendingCellMutations = !1;
  pendingCellMutations = new Map();
  hasPendingBatchWrite = !1;
  revision = 0;
  workbook;
  sheetIndex;
  constructor(t, n) {
    ((this.workbook = t),
      (this.name = n.name),
      (this.path = n.path),
      (this.relationshipId = n.relationshipId));
  }
  cell(t, n) {
    let r = te(t, n),
      o = this.cellHandles.get(r);
    return (o || ((o = new on(this, r)), this.cellHandles.set(r, o)), o);
  }
  batch(t) {
    return this.workbook.batch(() => t(this));
  }
  getCell(t, n) {
    return typeof t == "number"
      ? this.readCellSnapshotByIndexes(t, n).value
      : this.readCellSnapshot(te(t, n)).value;
  }
  getDisplayValue(t, n) {
    let r =
      typeof t == "number"
        ? this.readCellSnapshotByIndexes(t, n)
        : this.readCellSnapshot(te(t, n));
    return mp(r);
  }
  getStyleId(t, n) {
    return typeof t == "number"
      ? this.readCellSnapshotByIndexes(t, n).styleId
      : this.readCellSnapshot(te(t, n)).styleId;
  }
  getStyle(t, n) {
    let r =
      typeof t == "number"
        ? this.readCellSnapshotByIndexes(t, n).styleId
        : this.readCellSnapshot(te(t, n)).styleId;
    return this.workbook.getStyle(r ?? 0);
  }
  getAlignment(t, n) {
    return (
      (typeof t == "number" ? this.getStyle(t, n) : this.getStyle(t))
        ?.alignment ?? null
    );
  }
  getFont(t, n) {
    let r = typeof t == "number" ? this.getStyle(t, n) : this.getStyle(t);
    return r ? this.workbook.getFont(r.fontId) : null;
  }
  getFill(t, n) {
    let r = typeof t == "number" ? this.getStyle(t, n) : this.getStyle(t);
    return r ? this.workbook.getFill(r.fillId) : null;
  }
  getBackgroundColor(t, n) {
    let r = typeof t == "number" ? this.getFill(t, n) : this.getFill(t);
    return !r || r.patternType !== "solid" ? null : (r.fgColor?.rgb ?? null);
  }
  getBorder(t, n) {
    let r = typeof t == "number" ? this.getStyle(t, n) : this.getStyle(t);
    return r ? this.workbook.getBorder(r.borderId) : null;
  }
  getNumberFormat(t, n) {
    let r = typeof t == "number" ? this.getStyle(t, n) : this.getStyle(t);
    return r ? this.workbook.getNumberFormat(r.numFmtId) : null;
  }
  getColumnStyleId(t) {
    let n = we(t);
    return xa(this.getSheetIndex().xml, n);
  }
  getColumnStyle(t) {
    let n = this.getColumnStyleId(t);
    return n === null ? null : this.workbook.getStyle(n);
  }
  getColumnHidden(t) {
    return ya(this.getSheetIndex().xml, we(t));
  }
  getColumnWidth(t) {
    return Ca(this.getSheetIndex().xml, we(t));
  }
  getColumnWidths() {
    let t = {};
    for (let n of Ze(this.getSheetIndex().xml)) {
      let r = n.attributes.find(([s]) => s === "width")?.[1],
        o = r === void 0 ? null : Number(r),
        i = o !== null && Number.isFinite(o) ? o : null;
      for (let s = n.min; s <= n.max; s += 1) {
        let l = Se(s);
        if (i === null) {
          delete t[l];
          continue;
        }
        t[l] = i;
      }
    }
    return t;
  }
  copyStyle(t, n, r, o) {
    let { sourceAddress: i, targetAddress: s } = zl(t, n, r, o);
    this.setStyleId(s, this.getStyleId(i));
  }
  setStyle(t, n, r) {
    return typeof t == "number"
      ? this.cloneStyle(t, n, r)
      : this.cloneStyle(t, n ?? {});
  }
  setAlignment(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = ha(t, n, r),
      s = this.workbook.cloneStyle(this.getStyleId(o) ?? 0, {
        alignment: i,
        applyAlignment: i === null ? null : !0,
      });
    return (this.setStyleId(o, s), s);
  }
  setFont(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = pa(t, n, r),
      s = this.getStyleId(o) ?? 0,
      l = this.workbook.getStyle(s);
    if (!l) throw new p("Cell style not found");
    let a = this.workbook.cloneFont(l.fontId, i),
      u = this.workbook.cloneStyle(s, { fontId: a, applyFont: !0 });
    return (this.setStyleId(o, u), a);
  }
  setFill(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = ga(t, n, r),
      s = this.getStyleId(o) ?? 0,
      l = this.workbook.getStyle(s);
    if (!l) throw new p("Cell style not found");
    let a = this.workbook.cloneFill(l.fillId, i),
      u = this.workbook.cloneStyle(s, { fillId: a, applyFill: !0 });
    return (this.setStyleId(o, u), a);
  }
  setBackgroundColor(t, n, r) {
    let o = typeof t == "number" ? (r ?? null) : n,
      i =
        o === null
          ? { patternType: "none", fgColor: null, bgColor: null }
          : { patternType: "solid", fgColor: { rgb: o }, bgColor: null };
    return typeof t == "number" ? this.setFill(t, n, i) : this.setFill(t, i);
  }
  setBorder(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = ba(t, n, r),
      s = this.getStyleId(o) ?? 0,
      l = this.workbook.getStyle(s);
    if (!l) throw new p("Cell style not found");
    let a = this.workbook.cloneBorder(l.borderId, i),
      u = this.workbook.cloneStyle(s, { borderId: a, applyBorder: !0 });
    return (this.setStyleId(o, u), a);
  }
  setNumberFormat(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = typeof t == "number" ? (r ?? "") : n,
      s = this.getStyleId(o) ?? 0,
      l = this.workbook.ensureNumberFormat(i),
      a = this.workbook.cloneStyle(s, { numFmtId: l, applyNumberFormat: !0 });
    return (this.setStyleId(o, a), l);
  }
  cloneStyle(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = ma(t, n, r),
      s = this.workbook.cloneStyle(this.getStyleId(o) ?? 0, i);
    return (this.setStyleId(o, s), s);
  }
  rename(t) {
    this.workbook.renameSheet(this.name, t);
  }
  getFormula(t, n) {
    return typeof t == "number"
      ? this.readCellSnapshotByIndexes(t, n).formula
      : this.readCellSnapshot(te(t, n)).formula;
  }
  recalculate() {
    return Dl(this.workbook, this);
  }
  recalculateCell(t, n) {
    let r = te(t, n);
    return Fl(this.workbook, this, r);
  }
  get rowCount() {
    return this.getSheetIndex().usedBounds?.maxRow ?? 0;
  }
  get columnCount() {
    return this.getSheetIndex().usedBounds?.maxColumn ?? 0;
  }
  getHeaders(t = 1) {
    return (j(t), this.getRow(t).map((n) => (typeof n == "string" ? n : "")));
  }
  getRowStyleId(t) {
    return (j(t), wr(this.getSheetIndex().rows.get(t)?.attributesSource));
  }
  getRowStyle(t) {
    let n = this.getRowStyleId(t);
    return n === null ? null : this.workbook.getStyle(n);
  }
  getRowHidden(t) {
    return (j(t), xr(this.getSheetIndex().rows.get(t)?.attributesSource));
  }
  getRowHeight(t) {
    return (j(t), Rn(this.getSheetIndex().rows.get(t)?.attributesSource));
  }
  getRowHeights() {
    let t = {};
    for (let [n, r] of this.getSheetIndex().rows) {
      let o = Rn(r.attributesSource);
      o !== null && (t[String(n)] = o);
    }
    return t;
  }
  getRow(t) {
    j(t);
    let n = this.getSheetIndex().rows.get(t);
    if (!n || n.cells.length === 0) return [];
    let r = [],
      o = n.maxColumnNumber;
    for (let i = 1; i <= o; i += 1) r.push(this.getCell(t, i));
    return r;
  }
  getRowEntries(t) {
    return this.getPhysicalRowEntries(t).filter((n) => pi(n));
  }
  getPhysicalRowEntries(t) {
    j(t);
    let n = this.getSheetIndex().rows.get(t);
    return n ? n.cells.map((r) => wn(r)) : [];
  }
  getColumn(t) {
    let n = we(t),
      r = this.getSheetIndex(),
      o = r.rowNumbers
        .map((l) => r.rows.get(l)?.cellsByColumn[n])
        .filter((l) => l !== void 0);
    if (o.length === 0) return [];
    let i = [],
      s = o[o.length - 1].rowNumber;
    for (let l = 1; l <= s; l += 1) i.push(this.getCell(l, n));
    return i;
  }
  getColumnEntries(t) {
    return this.getPhysicalColumnEntries(t).filter((n) => pi(n));
  }
  getPhysicalColumnEntries(t) {
    let n = we(t),
      r = [],
      o = this.getSheetIndex();
    for (let i of o.rowNumbers) {
      let s = o.rows.get(i)?.cellsByColumn[n];
      s && r.push(wn(s));
    }
    return r;
  }
  getRecords(t = 1) {
    let n = this.getRow(t),
      r = 0;
    for (let s = 0; s < n.length; s += 1) n[s] !== null && (r = s + 1);
    if (r === 0) return [];
    let o = [],
      i = this.getSheetIndex().rowNumbers.at(-1) ?? t;
    for (let s = t + 1; s <= i; s += 1) {
      let l = this.getRow(s);
      if (!l.some((c) => c !== null)) continue;
      let u = {};
      for (let c = 0; c < r; c += 1) {
        let f = n[c];
        typeof f != "string" || f.length === 0 || (u[f] = l[c] ?? null);
      }
      o.push(u);
    }
    return o;
  }
  getRecord(t, n = 1) {
    j(t);
    let r = this.getRow(t);
    if (r.length === 0 || r.every((s) => s === null)) return null;
    let o = this.getRow(n),
      i = {};
    for (let s = 0; s < o.length; s += 1) {
      let l = o[s];
      typeof l != "string" || l.length === 0 || (i[l] = r[s] ?? null);
    }
    return i;
  }
  getRecordBy(t, n, r = 1) {
    let o = this.findRecordRow(t, n, r);
    return o === null ? null : this.getRecord(o, r);
  }
  findRecordBy(t, n, r = 1) {
    return this.getRecordBy(t, n, r);
  }
  toJson(t = 1) {
    return this.getRecords(t).map((n) => ({ ...n }));
  }
  fromJson(t, n = 1) {
    let r = mu(n),
      o = rp(t, r);
    if (r.mode === "append" || r.mode === "update" || r.mode === "upsert") {
      this.importRecords(o, r);
      return;
    }
    let i = r.headerOrder ?? gi(o);
    (i.length > 0 && this.setHeaders(i, r.headerRow),
      this.setRecords(o, r.headerRow));
  }
  toCsv(t = 1) {
    let n = np(t),
      r = In(this.getHeaders(n.headerRow));
    return r.length === 0
      ? ""
      : [
          ...(n.includeHeaders ? [r] : []),
          ...this.getRecords(n.headerRow).map((i) =>
            r.map((s) => op(i[s] ?? null)),
          ),
        ]
          .map((i) => i.map((s) => sp(s)).join(","))
          .join(n.lineEnding);
  }
  fromCsv(t, n = 1) {
    let r = mu(n),
      o = lp(t);
    if (o.length === 0) return;
    let i = o[0].map((l) => (r.trimHeaders ? l.trim() : l)),
      s = o.slice(1).map((l) => {
        let a = {};
        for (let u = 0; u < i.length; u += 1) {
          let c = i[u];
          if (!c) continue;
          let f = l[u] ?? "",
            d = r.trimValues ? f.trim() : f;
          a[c] = r.inferTypes ? ip(d) : d.length === 0 ? null : d;
        }
        return a;
      });
    this.fromJson(s, { ...r, headerOrder: r.headerOrder ?? i });
  }
  exportRecords(t = {}) {
    let n = t.headerRow ?? 1;
    return (t.format ?? "json") === "csv" ? this.toCsv(t) : this.toJson(n);
  }
  importRecords(t, n = {}) {
    let r = n.headerRow ?? 1,
      o = n.mode ?? "replace",
      i = gi(t);
    if (o === "replace")
      return (
        this.fromJson(t, r),
        {
          headers: i.length > 0 ? i : In(this.getHeaders(r)),
          imported: t.length,
          inserted: t.length,
          mode: o,
          rowCount: this.getRecords(r).length,
          updated: 0,
        }
      );
    if (o === "append")
      return (
        this.addRecords(t, r),
        {
          headers: In(this.getHeaders(r)),
          imported: t.length,
          inserted: t.length,
          mode: o,
          rowCount: this.getRecords(r).length,
          updated: 0,
        }
      );
    let s = n.keyField;
    if (!s) throw new p(`importRecords with mode=${o} requires keyField`);
    if (o === "update") {
      let u = 0;
      return (
        this.batch((c) => {
          for (let f of t) c.updateRecordBy(s, f, r).updated && (u += 1);
        }),
        {
          headers: In(this.getHeaders(r)),
          imported: t.length,
          inserted: 0,
          mode: o,
          rowCount: this.getRecords(r).length,
          updated: u,
        }
      );
    }
    let l = 0,
      a = 0;
    return (
      this.batch((u) => {
        for (let c of t) u.upsertRecord(s, c, r).inserted ? (l += 1) : (a += 1);
      }),
      {
        headers: In(this.getHeaders(r)),
        imported: t.length,
        inserted: l,
        mode: o,
        rowCount: this.getRecords(r).length,
        updated: a,
      }
    );
  }
  syncRecords(t, n = {}) {
    return this.importRecords(t, {
      ...n,
      mode: n.mode ?? (n.keyField ? "upsert" : "replace"),
    });
  }
  getPrintArea() {
    return this.workbook.getDefinedName("_xlnm.Print_Area", this.name);
  }
  setPrintArea(t) {
    if (t === null)
      return (
        this.workbook.deleteDefinedName("_xlnm.Print_Area", this.name),
        null
      );
    let n = L(t);
    return (
      this.workbook.setDefinedName("_xlnm.Print_Area", n, { scope: this.name }),
      n
    );
  }
  getPrintTitles() {
    let t = this.workbook.getDefinedName("_xlnm.Print_Titles", this.name);
    if (!t) return { columns: null, rows: null };
    let n = { columns: null, rows: null };
    for (let r of ap(t)) {
      let o = r.indexOf("!"),
        i = o === -1 ? r : r.slice(o + 1);
      up(i) ? (n.rows = hu(i)) : cp(i) && (n.columns = pu(i));
    }
    return n;
  }
  setPrintTitles(t) {
    let n = t.rows === void 0 ? this.getPrintTitles().rows : t.rows,
      r = t.columns === void 0 ? this.getPrintTitles().columns : t.columns,
      o = [],
      i = { columns: r == null ? null : pu(r), rows: n == null ? null : hu(n) };
    return (
      n != null && o.push(`${cr(this.name)}!${i.rows}`),
      r != null && o.push(`${cr(this.name)}!${i.columns}`),
      o.length === 0
        ? (this.workbook.deleteDefinedName("_xlnm.Print_Titles", this.name),
          { columns: null, rows: null })
        : (this.workbook.setDefinedName("_xlnm.Print_Titles", o.join(","), {
            scope: this.name,
          }),
          i)
    );
  }
  getProtection() {
    return jl(this.getSheetIndex().xml);
  }
  protect(t = {}) {
    let n = this.getSheetIndex().xml,
      r = ql(n, t);
    return (r !== n && this.writeSheetXml(r), this.getProtection());
  }
  unprotect() {
    let t = this.getSheetIndex().xml,
      n = Gl(t);
    n !== t && this.writeSheetXml(n);
  }
  getRange(t) {
    let { startRow: n, endRow: r, startColumn: o, endColumn: i } = O(t),
      s = [];
    for (let l = n; l <= r; l += 1) {
      let a = [];
      for (let u = o; u <= i; u += 1) a.push(this.getCell(U(l, u)));
      s.push(a);
    }
    return s;
  }
  setRangeStyle(t, n) {
    this.batch((r) => {
      bi(t, (o) => {
        r.setStyle(o, n);
      });
    });
  }
  setRangeNumberFormat(t, n) {
    this.batch((r) => {
      bi(t, (o) => {
        r.setNumberFormat(o, n);
      });
    });
  }
  setRangeBackgroundColor(t, n) {
    this.batch((r) => {
      bi(t, (o) => {
        r.setBackgroundColor(o, n);
      });
    });
  }
  copyRangeStyle(t, n) {
    let r = O(t),
      o = O(n),
      i = r.endRow - r.startRow,
      s = r.endColumn - r.startColumn,
      l = o.endRow - o.startRow,
      a = o.endColumn - o.startColumn;
    if (i !== l || s !== a)
      throw new p("Source and target ranges must have the same shape");
    this.batch((u) => {
      for (let c = 0; c <= i; c += 1)
        for (let f = 0; f <= s; f += 1)
          u.copyStyle(
            r.startRow + c,
            r.startColumn + f,
            o.startRow + c,
            o.startColumn + f,
          );
    });
  }
  getCellEntries() {
    return Array.from(this.iterCellEntries());
  }
  getPhysicalCellEntries() {
    return Array.from(this.iterPhysicalCellEntries());
  }
  *iterCellEntries() {
    let t = this.getSheetIndex();
    for (let n of t.rowNumbers) {
      let r = t.rows.get(n);
      if (r) for (let o of r.cells) pi(o.snapshot) && (yield wn(o));
    }
  }
  *iterPhysicalCellEntries() {
    let t = this.getSheetIndex();
    for (let n of t.rowNumbers) {
      let r = t.rows.get(n);
      if (r) for (let o of r.cells) yield wn(o);
    }
  }
  getRangeRef() {
    return pr(this.getSheetIndex().usedBounds);
  }
  getPhysicalRangeRef() {
    return pr(this.getPhysicalBounds());
  }
  readWindow(t, n) {
    return (
      this.ensureReadableState(),
      n?.mode === "value"
        ? ru(this.workbook, this, t)
        : nu(this.workbook, this, t)
    );
  }
  readValueWindow(t) {
    return this.readWindow(t, { mode: "value" });
  }
  *iterWindowCells(t) {
    for (let n of this.readWindow(t).cells) yield n;
  }
  *iterValueWindowCells(t) {
    for (let n of this.readValueWindow(t).cells) yield n;
  }
  *iterWindowRows(t) {
    let n = this.readWindow(t);
    if (!n.clampedRange) return;
    let { startRow: r, endRow: o } = O(n.clampedRange),
      i = new Set(n.hiddenRows);
    for (let s = r; s <= o; s += 1)
      yield {
        alignment: n.rowAlignments[String(s)] ?? null,
        height: n.rowHeights[String(s)] ?? null,
        hidden: i.has(s),
        rowNumber: s,
        styleId: n.rowStyleIds[String(s)] ?? null,
      };
  }
  *iterWindowColumns(t) {
    let n = this.readWindow(t);
    if (!n.clampedRange) return;
    let { startColumn: r, endColumn: o } = O(n.clampedRange),
      i = new Set(n.hiddenColumns);
    for (let s = r; s <= o; s += 1) {
      let l = Se(s);
      yield {
        alignment: n.columnAlignments[l] ?? null,
        columnLabel: l,
        columnNumber: s,
        hidden: i.has(l),
        styleId: n.columnStyleIds[l] ?? null,
        width: n.columnWidths[l] ?? null,
      };
    }
  }
  getMergedRanges() {
    return vn(this.getSheetIndex().xml);
  }
  getAutoFilter() {
    return Ll(this.getSheetIndex().xml);
  }
  getAutoFilterDefinition() {
    return fn(this.getSheetIndex().xml);
  }
  getFreezePane() {
    return Zt(this.getSheetIndex().xml);
  }
  getPhysicalBounds() {
    let t = this.getSheetIndex(),
      n = Number.POSITIVE_INFINITY,
      r = 0,
      o = Number.POSITIVE_INFINITY,
      i = 0,
      s = !1;
    for (let l of t.rowNumbers) {
      let a = t.rows.get(l);
      !a ||
        a.cells.length === 0 ||
        ((s = !0),
        (n = Math.min(n, l)),
        (r = Math.max(r, l)),
        (o = Math.min(o, a.cells[0]?.columnNumber ?? Number.POSITIVE_INFINITY)),
        (i = Math.max(i, a.cells[a.cells.length - 1]?.columnNumber ?? 0)));
    }
    return s ? { minRow: n, maxRow: r, minColumn: o, maxColumn: i } : null;
  }
  getSelection() {
    return Ha(this.getSheetIndex().xml);
  }
  getDataValidations() {
    return Bl(this.getSheetIndex().xml);
  }
  getDataValidation(t) {
    let n = xe(t);
    return this.getDataValidations().find((r) => r.range === n) ?? null;
  }
  getTables(t) {
    let n = this.getTableReferences();
    return t?.includeAutoFilter !== !0
      ? na(n, (r) => this.workbook.readEntryText(r))
      : n
          .map((r) => {
            let o = this.workbook.readEntryText(r.path),
              i = xn(o, r.path);
            return i ? { ...i, autoFilter: Qn(o) } : null;
          })
          .filter((r) => r !== null);
  }
  getTable(t) {
    let n = this.tryGetTable(t);
    if (!n) throw new p(`Table not found: ${t}`);
    return n;
  }
  tryGetTable(t) {
    if (!this.findTableReferenceByName(t)) return null;
    let r = () => {
      let o = this.findTableReferenceByName(t);
      if (!o) throw new p(`Table not found: ${t}`);
      let i = this.workbook.readEntryText(o.path),
        s = xn(i, o.path);
      if (!s) throw new p(`Invalid table metadata: ${o.path}`);
      return { metadata: s, tableReference: o, tableXml: i };
    };
    return {
      get name() {
        return r().metadata.name;
      },
      get displayName() {
        return r().metadata.displayName;
      },
      get range() {
        return r().metadata.range;
      },
      get path() {
        return r().metadata.path;
      },
      getAutoFilterDefinition: () => Qn(r().tableXml),
      setAutoFilterDefinition: (o) => {
        let { metadata: i, tableXml: s, tableReference: l } = r();
        if (L(o.range) !== i.range)
          throw new p(
            `Table autoFilter range must match table range: ${L(o.range)} !== ${i.range}`,
          );
        let a = yo(s, o);
        a !== s && this.workbook.writeEntryText(l.path, a);
      },
      setAutoFilterColumn: (o) => {
        let { tableXml: i, tableReference: s } = r(),
          l = Os(i, o);
        l !== i && this.workbook.writeEntryText(s.path, l);
      },
      clearAutoFilterColumns: (o) => {
        let { tableXml: i, tableReference: s } = r(),
          l = Bs(i, o);
        l !== i && this.workbook.writeEntryText(s.path, l);
      },
    };
  }
  getComments() {
    this.ensureReadableState();
    let t = Tn(
      this.workbook.readEntryText(this.path),
      this.path,
      this.readSheetRelationshipsXml(),
    );
    return !t.commentsPath ||
      !this.workbook.listEntries().includes(t.commentsPath)
      ? []
      : Tr(this.workbook.readEntryText(t.commentsPath)).comments;
  }
  getComment(t) {
    let n = H(t);
    return this.getComments().find((r) => r.address === n) ?? null;
  }
  comment(t) {
    return this.getComment(t);
  }
  getCommentsInRange(t) {
    let { startRow: n, endRow: r, startColumn: o, endColumn: i } = O(t);
    return Nr(this.getComments(), n, r, o, i);
  }
  getHyperlinks() {
    return Kl(this.getSheetIndex().xml, Zl(this.readSheetRelationshipsXml()));
  }
  getHyperlink(t) {
    let n = H(t);
    return this.getHyperlinks().find((r) => r.address === n) ?? null;
  }
  hyperlink(t) {
    return this.getHyperlink(t);
  }
  setHyperlink(t, n, r = {}) {
    let o = H(t);
    r.text !== void 0 && this.setCell(o, r.text);
    let i = ua(
      this.getSheetIndex().xml,
      this.readSheetRelationshipsXml(),
      o,
      n,
      r,
    );
    (this.writeSheetXml(i.sheetXml),
      this.writeSheetRelationshipsXml(i.relationshipsXml));
  }
  removeHyperlink(t) {
    let n = H(t),
      r = this.getSheetIndex().xml,
      o = this.readSheetRelationshipsXml(),
      i = ca(r, o, n);
    (i.sheetXml !== r && this.writeSheetXml(i.sheetXml),
      i.relationshipsXml !== o &&
        this.writeSheetRelationshipsXml(i.relationshipsXml));
  }
  clearHyperlinks() {
    for (let t of this.getHyperlinks()) this.removeHyperlink(t.address);
  }
  setComment(t, n, r = {}) {
    let o = H(t),
      i = this.getSheetIndex().xml,
      s = i,
      l = this.readSheetRelationshipsXml(),
      a = this.readContentTypesXml(),
      u = this.workbook.listEntries(),
      c = Tn(i, this.path, l),
      f =
        c.commentsPath && u.includes(c.commentsPath)
          ? Tr(this.workbook.readEntryText(c.commentsPath)).comments
          : [],
      d = f.find((w) => w.address === o) ?? null,
      m = [
        ...f.filter((w) => w.address !== o),
        {
          address: o,
          author: r.author ?? d?.author ?? f[0]?.author ?? "fastxlsx",
          text: n,
        },
      ].sort((w, y) => Ge(w.address, y.address)),
      h = c.commentsPath;
    if (!h) {
      h = ni(u);
      let w = st(l);
      ((l = yn(l, w, vr, qt(this.path, h))), (a = br(a, h, Yo)));
    }
    let g = c.legacyDrawingRelationshipId,
      S = c.vmlPath;
    return (
      (!g || !S) &&
        ((g = c.legacyDrawingRelationshipId ?? st(l)),
        (S = c.vmlPath ?? ri(u)),
        (l = Cn(l, g, Rr, qt(this.path, S))),
        (s = Jo(s, g)),
        (a = ti(a, "vml", Qo))),
      this.workbook.writeEntryText(h, Ar(m)),
      this.workbook.writeEntryText(S, Ir(m)),
      s !== i && this.writeSheetXml(s),
      l !== this.readSheetRelationshipsXml() &&
        this.writeSheetRelationshipsXml(l),
      a !== this.readContentTypesXml() && this.writeContentTypesXml(a),
      {
        address: o,
        author: r.author ?? d?.author ?? f[0]?.author ?? "fastxlsx",
        text: n,
      }
    );
  }
  setComments(t) {
    return (
      this.clearComments(),
      t.map((n) =>
        this.setComment(n.address, n.text, { author: n.author ?? void 0 }),
      )
    );
  }
  removeComment(t) {
    let n = H(t),
      r = this.getSheetIndex().xml,
      o = this.readSheetRelationshipsXml(),
      i = Tn(r, this.path, o);
    if (
      !i.commentsPath ||
      !this.workbook.listEntries().includes(i.commentsPath)
    )
      return;
    let s = Tr(this.workbook.readEntryText(i.commentsPath)).comments,
      l = s.filter((f) => f.address !== n);
    if (l.length === s.length) return;
    if (l.length > 0) {
      (this.workbook.writeEntryText(i.commentsPath, Ar(l)),
        i.vmlPath && this.workbook.writeEntryText(i.vmlPath, Ir(l)));
      return;
    }
    let a = o,
      u = r,
      c = this.readContentTypesXml();
    (this.workbook.removeEntry(i.commentsPath),
      (c = kn(c, i.commentsPath)),
      i.commentsRelationshipId && (a = Ue(a, i.commentsRelationshipId)),
      i.vmlPath && this.workbook.removeEntry(i.vmlPath),
      i.vmlRelationshipId && (a = Ue(a, i.vmlRelationshipId)),
      (u = ei(u)),
      u !== r && this.writeSheetXml(u),
      a !== o && this.writeSheetRelationshipsXml(a),
      c !== this.readContentTypesXml() && this.writeContentTypesXml(c));
  }
  clearComments() {
    for (let t of this.getComments()) this.removeComment(t.address);
  }
  setAutoFilter(t) {
    let n = L(t),
      r = Xs(this.getSheetIndex().xml, n);
    r !== this.getSheetIndex().xml && this.writeSheetXml(r);
  }
  setAutoFilterDefinition(t) {
    let n = xo(this.getSheetIndex().xml, t);
    n !== this.getSheetIndex().xml && this.writeSheetXml(n);
  }
  setAutoFilterColumn(t) {
    let n = zs(this.getSheetIndex().xml, t);
    n !== this.getSheetIndex().xml && this.writeSheetXml(n);
  }
  clearAutoFilterColumns(t) {
    let n = Ls(this.getSheetIndex().xml, t);
    n !== this.getSheetIndex().xml && this.writeSheetXml(n);
  }
  removeAutoFilter() {
    let t = Ol(this.getSheetIndex().xml);
    t !== this.getSheetIndex().xml && this.writeSheetXml(t);
  }
  clearAutoFilter() {
    this.removeAutoFilter();
  }
  freezePane(t, n = 0) {
    Vl(t, n);
    let r = _a(this.getSheetIndex().xml, t, n);
    r !== this.getSheetIndex().xml && this.writeSheetXml(r);
  }
  unfreezePane() {
    let t = ja(this.getSheetIndex().xml);
    t !== this.getSheetIndex().xml && this.writeSheetXml(t);
  }
  setSelection(t, n = t) {
    let r = H(t),
      o = xe(n),
      i = qa(this.getSheetIndex().xml, r, o);
    i !== this.getSheetIndex().xml && this.writeSheetXml(i);
  }
  clearSelection() {
    let t = Ga(this.getSheetIndex().xml);
    t !== this.getSheetIndex().xml && this.writeSheetXml(t);
  }
  setDataValidation(t, n = {}) {
    let r = xe(t),
      o = Hl(this.getSheetIndex().xml, Ul(r, n), r);
    o !== this.getSheetIndex().xml && this.writeSheetXml(o);
  }
  clearDataValidations() {
    for (let t of this.getDataValidations()) this.removeDataValidation(t.range);
  }
  removeDataValidation(t) {
    let n = xe(t),
      r = _l(this.getSheetIndex().xml, n);
    r !== this.getSheetIndex().xml && this.writeSheetXml(r);
  }
  addTable(t, n = {}) {
    let r = L(t),
      o = this.getTables(),
      i = n.name ?? ia(this.workbook.listEntries());
    if ((sa(i), o.some((c) => c.name === i || c.displayName === i)))
      throw new p(`Table already exists: ${i}`);
    let s = ra(this.workbook.listEntries()),
      l = oa(this.workbook.listEntries(), (c) =>
        this.workbook.readEntryText(c),
      ),
      a = st(this.readSheetRelationshipsXml()),
      u = la(r, l, i, this.getRange(r)[0] ?? []);
    return (
      this.workbook.writeEntryText(s, u),
      this.writeSheetRelationshipsXml(
        yn(this.readSheetRelationshipsXml(), a, ta, qt(this.path, s)),
      ),
      this.writeSheetXml(aa(this.getSheetIndex().xml, a)),
      this.writeContentTypesXml(br(this.readContentTypesXml(), s, ea)),
      { name: i, displayName: i, range: r, path: s }
    );
  }
  removeTable(t) {
    let n = _o(
      this.getTableReferences(),
      (r) => this.workbook.readEntryText(r),
      t,
    );
    if (!n) throw new p(`Table not found: ${t}`);
    (this.writeSheetXml(jo(this.getSheetIndex().xml, [n.relationshipId])),
      this.writeSheetRelationshipsXml(
        Ue(this.readSheetRelationshipsXml(), n.relationshipId),
      ),
      this.writeContentTypesXml(kn(this.readContentTypesXml(), n.path)),
      this.workbook.removeEntry(n.path));
  }
  insertRow(t, n = 1) {
    (j(t), Sn(n));
    let r = this.getSheetIndex(),
      o = this.getComments(),
      i = r.xml,
      s = this.getMergedRanges().map((l) => il(l, t, n));
    ((i = Pr(r, (l) => To(r.xml, l, this.name, 0, 0, t, n))),
      (i = Ke(i, s)),
      (i = mn(i, 0, 0, t, n, "shift")),
      this.writeSheetXml(i),
      this.syncReferencedFormulasInOtherSheets((l) =>
        Ut(l, this.name, 0, 0, t, n, !1),
      ),
      this.workbook.rewriteDefinedNamesForSheetStructure(
        this.name,
        0,
        0,
        t,
        n,
        "shift",
      ),
      this.updateTableReferences(0, 0, t, n, "shift"),
      o.length > 0 && this.writeComments(oi(o, 0, 0, t, n)));
  }
  insertColumn(t, n = 1) {
    let r = we(t);
    Sn(n);
    let o = this.getSheetIndex(),
      i = this.getComments(),
      s = o.xml,
      l = this.getMergedRanges().map((a) => ol(a, r, n));
    ((s = Pr(o, (a) =>
      a.selfClosing || a.cells.length === 0
        ? o.xml.slice(a.start, a.end)
        : To(o.xml, a, this.name, r, n, 0, 0),
    )),
      (s = Ke(s, l)),
      (s = Ko(s, r, n, "shift")),
      (s = mn(s, r, n, 0, 0, "shift")),
      this.writeSheetXml(s),
      this.syncReferencedFormulasInOtherSheets((a) =>
        Ut(a, this.name, r, n, 0, 0, !1),
      ),
      this.workbook.rewriteDefinedNamesForSheetStructure(
        this.name,
        r,
        n,
        0,
        0,
        "shift",
      ),
      this.updateTableReferences(r, n, 0, 0, "shift"),
      i.length > 0 && this.writeComments(oi(i, r, n, 0, 0)));
  }
  deleteRow(t, n = 1) {
    (j(t), Sn(n));
    let r = this.getSheetIndex(),
      o = this.getComments(),
      i = t + n - 1,
      s = r.xml,
      l = this.getMergedRanges()
        .map((a) => ll(a, t, n))
        .filter((a) => a !== null);
    ((s = Pr(r, (a) =>
      a.rowNumber >= t && a.rowNumber <= i ? "" : nl(r.xml, a, this.name, t, n),
    )),
      (s = Ke(s, l)),
      (s = mn(s, 0, 0, t, n, "delete")),
      this.writeSheetXml(s),
      this.syncReferencedFormulasInOtherSheets((a) =>
        Ht(a, this.name, 0, 0, t, n, !1),
      ),
      this.workbook.rewriteDefinedNamesForSheetStructure(
        this.name,
        0,
        0,
        t,
        n,
        "delete",
      ),
      this.updateTableReferences(0, 0, t, n, "delete"),
      o.length > 0 && this.writeComments(ii(o, 0, 0, t, n)));
  }
  deleteColumn(t, n = 1) {
    let r = we(t);
    Sn(n);
    let o = this.getSheetIndex(),
      i = this.getComments(),
      s = o.xml,
      l = this.getMergedRanges()
        .map((a) => sl(a, r, n))
        .filter((a) => a !== null);
    ((s = Pr(o, (a) => rl(o.xml, a, this.name, r, n))),
      (s = Ke(s, l)),
      (s = Ko(s, r, n, "delete")),
      (s = mn(s, r, n, 0, 0, "delete")),
      this.writeSheetXml(s),
      this.syncReferencedFormulasInOtherSheets((a) =>
        Ht(a, this.name, r, n, 0, 0, !1),
      ),
      this.workbook.rewriteDefinedNamesForSheetStructure(
        this.name,
        r,
        n,
        0,
        0,
        "delete",
      ),
      this.updateTableReferences(r, n, 0, 0, "delete"),
      i.length > 0 && this.writeComments(ii(i, r, n, 0, 0)));
  }
  sortRange(t, n) {
    let r = L(t),
      o = Bh(r, n),
      i = this.getSheetIndex().xml,
      s = fn(i),
      l = this.getTableReferences()
        .map((d) => {
          let m = this.workbook.readEntryText(d.path),
            h = xn(m, d.path);
          return h
            ? { autoFilter: Qn(m), metadata: h, tableReference: d, tableXml: m }
            : null;
        })
        .filter((d) => d !== null);
    if (this.getComments().filter((d) => Qh(d.address, o)).length > 0)
      throw new p(
        `sortRange does not yet support worksheet comments inside ${r}`,
      );
    let c = [
        ...o.sourceRows.map((d) =>
          Uh(d, o, (m) => this.getCurrentCellWriteState(m)),
        ),
      ].sort((d, m) => Hh(d, m, o.conditions)),
      f = new Map(c.map((d, m) => [d.rowNumber, o.dataStartRow + m]));
    this.batch(() => {
      for (let h = 0; h < c.length; h += 1) {
        let g = c[h],
          S = o.dataStartRow + h;
        for (let w = o.startColumn; w <= o.endColumn; w += 1) {
          let y = U(S, w),
            x = g.cells.get(w);
          if (!x || !x.snapshot.exists || !x.cellXml) {
            this.getCurrentCellWriteState(y).snapshot.exists &&
              this.stagePendingCellMutation(y, {
                kind: "delete",
                snapshot: Er(),
              });
            continue;
          }
          let k = qh(x.cellXml, g.rowNumber, S, w);
          this.stagePendingCellMutation(y, {
            attributesSource: Nn(k),
            kind: "set",
            snapshot: jh(x.snapshot, g.rowNumber, S),
            xml: k,
          });
        }
      }
      let d = i;
      ((d = Ke(
        d,
        vn(i).map((h) => wi(h, o, f)),
      )),
        (d = Kh(d, o, f)),
        (d = Zh(d, o, f)));
      let m = { range: r, conditions: o.conditions.map((h) => ({ ...h })) };
      ((d =
        s && s.range === r
          ? xo(d, { range: s.range, columns: s.columns, sortState: m })
          : Vs(d, m)),
        d !== this.getSheetIndex(!1).xml && this.writeSheetXml(d));
      for (let h of l) {
        if (h.metadata.range !== r && h.autoFilter?.range !== r) continue;
        let g = yo(h.tableXml, {
          range: h.metadata.range,
          columns: h.autoFilter?.columns ?? [],
          sortState: m,
        });
        g !== h.tableXml &&
          this.workbook.writeEntryText(h.tableReference.path, g);
      }
    });
  }
  setCell(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = this.getCurrentCellWriteState(o),
      s = Oa(t, n, r),
      l = Xa(o, s, i.attributesSource);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(o, {
        attributesSource: Nn(l),
        kind: "set",
        snapshot: Jh(s, i.snapshot.styleId),
        xml: l,
      });
      return;
    }
    this.writeCellXml(o, l);
  }
  setStyleId(t, n, r) {
    let o = te(t, typeof t == "number" ? n : void 0),
      i = Sa(t, n, r),
      s = this.getCurrentCellWriteState(o),
      l = Va(o, i, s.attributesSource, s.cellXml);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(o, {
        attributesSource: Nn(l),
        kind: "set",
        snapshot: ep(s.snapshot, i),
        xml: l,
      });
      return;
    }
    this.writeCellXml(o, l);
  }
  setColumnStyleId(t, n) {
    let r = we(t);
    Sr(n);
    let o = Ra(this.getSheetIndex().xml, r, n);
    o !== this.getSheetIndex().xml && this.writeSheetXml(o);
  }
  setColumnHidden(t, n) {
    let r = we(t),
      o = this.getSheetIndex().xml,
      i = Ta(o, r, n);
    i !== o && this.writeSheetXml(i);
  }
  setColumnWidth(t, n) {
    let r = we(t);
    du(n, "column width");
    let o = this.getSheetIndex().xml,
      i = Aa(o, r, n);
    i !== o && this.writeSheetXml(i);
  }
  setColumnStyle(t, n) {
    return this.cloneColumnStyle(t, n);
  }
  cloneColumnStyle(t, n = {}) {
    let r = this.workbook.cloneStyle(this.getColumnStyleId(t) ?? 0, n);
    return (this.setColumnStyleId(t, r), r);
  }
  deleteCell(t, n) {
    let r = te(t, n);
    if (!this.getCurrentCellWriteState(r).snapshot.exists) return;
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(r, { kind: "delete", snapshot: Er() });
      return;
    }
    let i = this.getSheetIndex(),
      s = hn(i, r);
    if (!s) return;
    let l = i.rows.get(s.rowNumber);
    if (l && l.cells.length === 1) {
      let a = Lo(i.xml.slice(l.start, s.start) + i.xml.slice(s.end, l.end));
      this.writeSheetXml(i.xml.slice(0, l.start) + a + i.xml.slice(l.end));
      return;
    }
    this.writeSheetXml(i.xml.slice(0, s.start) + i.xml.slice(s.end));
  }
  setFormula(t, n, r, o = {}) {
    let i = te(t, typeof t == "number" ? n : void 0),
      s = this.getCurrentCellWriteState(i),
      { formula: l, formulaOptions: a } = Ba(t, n, r, o),
      u = a.cachedValue ?? null,
      c = za(i, l, u, s.attributesSource);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(i, {
        attributesSource: Nn(c),
        kind: "set",
        snapshot: Si(l, u, s.snapshot.styleId),
        xml: c,
      });
      return;
    }
    this.writeCellXml(i, c);
  }
  applyRecalculatedFormulaValue(t, n, r) {
    let o = H(t),
      i = this.getCurrentCellWriteState(o);
    if (!i.cellXml || i.snapshot.formula === null)
      throw new p(`Cell is not a formula cell: ${o}`);
    let s = $a(o, i.cellXml, n, r?.text ?? null);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(o, {
        attributesSource: Nn(s),
        kind: "set",
        snapshot: Si(i.snapshot.formula, n, i.snapshot.styleId, r),
        xml: s,
      });
      return;
    }
    this.writeCellXml(o, s);
  }
  getRevision() {
    return this.revision;
  }
  setHeaders(t, n = 1, r = 1) {
    (j(n), ot(r), this.setRow(n, t, r));
  }
  setRowStyleId(t, n) {
    (j(t), Sr(n));
    let r = this.getSheetIndex(),
      o = r.rows.get(t);
    if (!o) {
      if (n === null) return;
      let i = Kt(r, t);
      this.writeSheetXml(r.xml.slice(0, i) + va(t, n) + r.xml.slice(i));
      return;
    }
    this.writeSheetXml(
      r.xml.slice(0, o.start) + ka(r.xml, o, n) + r.xml.slice(o.end),
    );
  }
  setRowHidden(t, n) {
    j(t);
    let r = this.getSheetIndex(),
      o = r.rows.get(t);
    if (!o) {
      if (!n) return;
      let i = Go(t, { hidden: !0 });
      if (!i) return;
      let s = Kt(r, t);
      this.writeSheetXml(r.xml.slice(0, s) + i + r.xml.slice(s));
      return;
    }
    this.writeSheetXml(
      r.xml.slice(0, o.start) +
        qo(r.xml, o, { hidden: n }) +
        r.xml.slice(o.end),
    );
  }
  setRowHeight(t, n) {
    (j(t), du(n, "row height"));
    let r = this.getSheetIndex(),
      o = r.rows.get(t);
    if (!o) {
      if (n === null) return;
      let i = Go(t, { height: n });
      if (!i) return;
      let s = Kt(r, t);
      this.writeSheetXml(r.xml.slice(0, s) + i + r.xml.slice(s));
      return;
    }
    this.writeSheetXml(
      r.xml.slice(0, o.start) +
        qo(r.xml, o, { height: n }) +
        r.xml.slice(o.end),
    );
  }
  setRowStyle(t, n) {
    return this.cloneRowStyle(t, n);
  }
  cloneRowStyle(t, n = {}) {
    j(t);
    let r = this.workbook.cloneStyle(this.getRowStyleId(t) ?? 0, n);
    return (this.setRowStyleId(t, r), r);
  }
  addMergedRange(t) {
    let n = L(t),
      r = this.getMergedRanges();
    r.includes(n) ||
      this.writeSheetXml(Ke(this.getSheetIndex().xml, [...r, n]));
  }
  removeMergedRange(t) {
    let n = L(t),
      r = this.getMergedRanges().filter((o) => o !== n);
    this.writeSheetXml(Ke(this.getSheetIndex().xml, r));
  }
  clearMergedRanges() {
    this.writeSheetXml(Ke(this.getSheetIndex().xml, []));
  }
  setRow(t, n, r = 1) {
    (j(t), ot(r));
    for (let o = 0; o < n.length; o += 1) this.setCell(U(t, r + o), n[o]);
  }
  appendRow(t, n = 1) {
    ot(n);
    let r = (this.getSheetIndex().rowNumbers.at(-1) ?? 0) + 1;
    return (this.setRow(r, t, n), r);
  }
  appendRows(t, n = 1) {
    ot(n);
    let r = [],
      o = (this.getSheetIndex().rowNumbers.at(-1) ?? 0) + 1;
    for (let i of t) (this.setRow(o, i, n), r.push(o), (o += 1));
    return r;
  }
  setColumn(t, n, r = 1) {
    let o = we(t);
    j(r);
    for (let i = 0; i < n.length; i += 1) this.setCell(U(r + i, o), n[i]);
  }
  addRecord(t, n = 1) {
    if (Object.keys(t).length === 0) return;
    let r = this.resolveRecordHeaderMap(n, [t], !0),
      o = Math.max(n + 1, (this.getSheetIndex().rowNumbers.at(-1) ?? n) + 1);
    this.writeRecordRow(o, t, r, !1);
  }
  appendRecord(t, n = 1) {
    this.addRecord(t, n);
  }
  addRecords(t, n = 1) {
    if (t.length === 0) return;
    let r = this.resolveRecordHeaderMap(n, t, !0),
      o = Math.max(n + 1, (this.getSheetIndex().rowNumbers.at(-1) ?? n) + 1);
    for (let i of t) {
      if (Object.keys(i).length === 0) {
        o += 1;
        continue;
      }
      (this.writeRecordRow(o, i, r, !1), (o += 1));
    }
  }
  appendRecords(t, n = 1) {
    this.addRecords(t, n);
  }
  setRecord(t, n, r = 1) {
    if ((j(t), Object.keys(n).length === 0)) return;
    let o = this.resolveRecordHeaderMap(r, [n], t > r);
    this.writeRecordRow(t, n, o, !1);
  }
  replaceRecord(t, n, r = 1) {
    if ((j(t), Object.keys(n).length === 0)) return;
    let o = this.resolveRecordHeaderMap(r, [n], t > r);
    this.writeRecordRow(t, n, o, !0);
  }
  setRecords(t, n = 1) {
    let r = this.resolveRecordHeaderMap(n, t, !0),
      o = this.getSheetIndex().rowNumbers.filter(
        (l) => l > n && this.getRecord(l, n) !== null,
      ),
      i = [];
    for (let l = 0; l < t.length; l += 1) {
      let a = n + 1 + l;
      (this.writeRecordRow(a, t[l], r, !0), i.push(a));
    }
    let s = o.filter((l) => !i.includes(l));
    this.deleteRecords(s, n);
  }
  replaceRecords(t, n = 1) {
    this.setRecords(t, n);
  }
  updateRecordBy(t, n, r = 1, o = 1) {
    let i =
        typeof n == "object" &&
        n !== null &&
        !Array.isArray(n) &&
        r !== null &&
        typeof r == "number",
      s = i ? n : r,
      l = i ? r : o,
      a = i
        ? Object.hasOwn(s, t)
          ? (s[t] ?? null)
          : (() => {
              throw new p(`Record is missing match field: ${t}`);
            })()
        : n,
      u = this.findRecordRow(t, a, l);
    return u === null
      ? { record: { ...s }, row: null, updated: !1 }
      : (this.setRecord(u, s, l), { record: { ...s }, row: u, updated: !0 });
  }
  upsertRecord(t, n, r = 1) {
    if (!Object.hasOwn(n, t))
      throw new p(`Record is missing match field: ${t}`);
    let o = this.findRecordRow(t, n[t] ?? null, r);
    if (o === null) {
      let i = Math.max(
        r + 1,
        (this.getSheetIndex().rowNumbers.at(-1) ?? r) + 1,
      );
      return (this.addRecord(n, r), { inserted: !0, record: { ...n }, row: i });
    }
    return (
      this.replaceRecord(o, n, r),
      { inserted: !1, record: { ...n }, row: o }
    );
  }
  deleteRecord(t, n = 1) {
    if ((j(t), j(n), t <= n)) throw new p(`Cannot delete header row: ${t}`);
    let r = this.getSheetIndex().rows.get(t);
    if (!r) return;
    let o =
      this.getSheetIndex().xml.slice(0, r.start) +
      this.getSheetIndex().xml.slice(r.end);
    this.writeSheetXml(o);
  }
  deleteRecords(t, n = 1) {
    j(n);
    let r = [...new Set(t)];
    r.sort((o, i) => i - o);
    for (let o of r) this.deleteRecord(o, n);
  }
  deleteRecordBy(t, n, r = 1) {
    let o = this.findRecordRow(t, n, r);
    return o === null ? !1 : (this.deleteRecord(o, r), !0);
  }
  removeRecordBy(t, n, r = 1) {
    return this.deleteRecordBy(t, n, r);
  }
  readCellSnapshot(t) {
    let n = H(t);
    if (this.hasPendingCellMutations) {
      let o = this.pendingCellMutations.get(n);
      if (o) return o.snapshot;
    }
    let r = hn(this.getSheetIndex(!1), n);
    return Io(r);
  }
  readCellSnapshotByIndexes(t, n) {
    if ((j(t), n === void 0)) throw new p(`Missing column index for row: ${t}`);
    let r = we(n);
    if (this.hasPendingCellMutations) {
      let i = this.pendingCellMutations.get(U(t, r));
      if (i) return i.snapshot;
    }
    let o = this.getSheetIndex(!1).rows.get(t);
    return Io(o?.cellsByColumn[r]);
  }
  getHeaderMap(t) {
    return (j(t), fa(this.getRow(t)));
  }
  resolveRecordHeaderMap(t, n, r) {
    let o = this.getHeaderMap(t);
    if (o.size > 0 || !r || !tp(this.getRow(t))) return o;
    let i = gi(n);
    return i.length === 0 ? o : (this.setHeaders(i, t), this.getHeaderMap(t));
  }
  findRecordRow(t, n, r) {
    j(r);
    let o = this.getSheetIndex().rowNumbers.at(-1) ?? r;
    for (let i = r + 1; i <= o; i += 1) {
      let s = this.getRecord(i, r);
      if (s && Object.hasOwn(s, t) && s[t] === n) return i;
    }
    return null;
  }
  writeRecordRow(t, n, r, o) {
    da(t, n, r, o, (i, s) => this.setCell(i, s));
  }
  setRange(t, n) {
    let r = H(t);
    if (n.length === 0) return;
    let o = n[0]?.length ?? 0;
    if (o === 0) throw new p("Range values must contain at least one column");
    for (let l of n)
      if (l.length !== o) throw new p("Range values must be rectangular");
    let { rowNumber: i, columnNumber: s } = Z(r);
    for (let l = 0; l < n.length; l += 1) {
      let a = n[l];
      for (let u = 0; u < a.length; u += 1) this.setCell(U(i + l, s + u), a[u]);
    }
  }
  getSheetIndex(t = !0) {
    return (
      t && this.ensureReadableState(),
      this.sheetIndex
        ? this.sheetIndex
        : ((this.sheetIndex = xt(
            this.workbook,
            this.workbook.readEntryText(this.path),
          )),
          this.sheetIndex)
    );
  }
  ensureReadableState() {
    this.hasPendingCellMutations && this.flushPendingCellMutations();
  }
  getCurrentCellWriteState(t) {
    if (this.hasPendingCellMutations) {
      let o = this.pendingCellMutations.get(t);
      if (o)
        return o.kind === "delete"
          ? { snapshot: o.snapshot }
          : {
              attributesSource: o.attributesSource,
              cellXml: o.xml,
              snapshot: o.snapshot,
            };
    }
    let n = this.getSheetIndex(!1),
      r = hn(n, t);
    return r
      ? {
          attributesSource: r.attributesSource,
          cellXml: n.xml.slice(r.start, r.end),
          snapshot: r.snapshot,
        }
      : { snapshot: Er() };
  }
  stagePendingCellMutation(t, n) {
    let { rowNumber: r, columnNumber: o } = Z(t);
    (this.pendingCellMutations.set(t, {
      address: t,
      columnNumber: o,
      rowNumber: r,
      ...n,
    }),
      (this.hasPendingCellMutations = !0),
      (this.hasPendingBatchWrite = !0),
      this.workbook.markSheetDirty(this),
      (this.revision += 1));
  }
  flushPendingCellMutations() {
    if (!this.hasPendingCellMutations) return;
    let t = this.getSheetIndex(!1),
      n = gu(t, this.pendingCellMutations.values());
    (this.workbook.writeEntryText(this.path, n),
      (this.sheetIndex = xt(this.workbook, n)),
      this.pendingCellMutations.clear(),
      (this.hasPendingCellMutations = !1));
  }
  writeCellXml(t, n) {
    let r = this.getSheetIndex(),
      o = hn(r, t),
      i = o ? r.xml.slice(0, o.start) + n + r.xml.slice(o.end) : La(r, t, n);
    this.writeSheetXml(i);
  }
  syncReferencedFormulasInOtherSheets(t) {
    for (let n of this.workbook.getSheets())
      n.path !== this.path && n.rewriteFormulaTexts(t);
  }
  rewriteFormulaTexts(t) {
    let n = this.getSheetIndex().xml,
      r = !1,
      o = Ie(n, "f", (i) => {
        let s = $(i.innerXml ?? ""),
          l = t(s);
        return l === s
          ? i.source
          : ((r = !0), G("f", A(i.attributesSource), D(l)));
      });
    r && this.writeSheetXml(o);
  }
  getTableReferences() {
    return Da(
      this.getSheetIndex().xml,
      this.path,
      this.workbook.listEntries(),
      (t) => this.workbook.readEntryText(t),
    );
  }
  findTableReferenceByName(t) {
    return _o(
      this.getTableReferences(),
      (n) => this.workbook.readEntryText(n),
      t,
    );
  }
  readSheetRelationshipsXml() {
    let t = kr(this.path);
    return this.workbook.listEntries().includes(t)
      ? this.workbook.readEntryText(t)
      : Fa;
  }
  writeSheetRelationshipsXml(t) {
    this.workbook.writeEntryText(kr(this.path), t);
  }
  writeComments(t) {
    let n = this.getSheetIndex().xml,
      r = this.readSheetRelationshipsXml(),
      o = this.workbook.listEntries(),
      i = Tn(n, this.path, r),
      s = [...t].sort((m, h) => Ge(m.address, h.address));
    if (s.length === 0) {
      if (!i.commentsPath || !o.includes(i.commentsPath)) return;
      let m = r,
        h = n,
        g = this.readContentTypesXml();
      (this.workbook.removeEntry(i.commentsPath),
        (g = kn(g, i.commentsPath)),
        i.commentsRelationshipId && (m = Ue(m, i.commentsRelationshipId)),
        i.vmlPath && this.workbook.removeEntry(i.vmlPath),
        i.vmlRelationshipId && (m = Ue(m, i.vmlRelationshipId)),
        (h = ei(h)),
        h !== n && this.writeSheetXml(h),
        m !== r && this.writeSheetRelationshipsXml(m),
        g !== this.readContentTypesXml() && this.writeContentTypesXml(g));
      return;
    }
    let l = n,
      a = r,
      u = this.readContentTypesXml(),
      c = i.commentsPath;
    if (!c) {
      c = ni(o);
      let m = st(a);
      ((a = yn(a, m, vr, qt(this.path, c))), (u = br(u, c, Yo)));
    }
    let f = i.legacyDrawingRelationshipId,
      d = i.vmlPath;
    ((!f || !d) &&
      ((f = i.legacyDrawingRelationshipId ?? st(a)),
      (d = i.vmlPath ?? ri(o)),
      (a = Cn(a, f, Rr, qt(this.path, d))),
      (l = Jo(l, f)),
      (u = ti(u, "vml", Qo))),
      this.workbook.writeEntryText(c, Ar(s)),
      this.workbook.writeEntryText(d, Ir(s)),
      l !== n && this.writeSheetXml(l),
      a !== r && this.writeSheetRelationshipsXml(a),
      u !== this.readContentTypesXml() && this.writeContentTypesXml(u));
  }
  readContentTypesXml() {
    return this.workbook.readEntryText("[Content_Types].xml");
  }
  writeContentTypesXml(t) {
    this.workbook.writeEntryText("[Content_Types].xml", t);
  }
  updateTableReferences(t, n, r, o, i) {
    let s = (f) => (i === "shift" ? Ot(f, t, n, r, o) : Bt(f, t, n, r, o)),
      l = [];
    for (let f of this.getTableReferences()) {
      let d = this.workbook.readEntryText(f.path),
        m = Pa(d, s, t, n, i);
      if (m === null) {
        l.push(f);
        continue;
      }
      m !== d && this.workbook.writeEntryText(f.path, m);
    }
    if (l.length === 0) return;
    let a = l.map((f) => f.relationshipId),
      u = jo(this.getSheetIndex().xml, a);
    (u !== this.getSheetIndex().xml && this.writeSheetXml(u),
      this.writeSheetRelationshipsXml(
        a.reduce((f, d) => Ue(f, d), this.readSheetRelationshipsXml()),
      ));
    let c = this.readContentTypesXml();
    for (let f of l) ((c = kn(c, f.path)), this.workbook.removeEntry(f.path));
    this.writeContentTypesXml(c);
  }
  writeSheetXml(t) {
    let n = xt(this.workbook, t);
    if (this.workbook.isBatching()) {
      (this.workbook.writeEntryText(this.path, t),
        (this.sheetIndex = n),
        (this.hasPendingBatchWrite = !0),
        this.workbook.markSheetDirty(this),
        (this.revision += 1));
      return;
    }
    let r = hr(n);
    (this.workbook.writeEntryText(this.path, r),
      (this.sheetIndex = r === t ? n : xt(this.workbook, r)),
      (this.revision += 1));
  }
  finalizeBatchWrite() {
    if (this.hasPendingCellMutations) {
      let n = this.getSheetIndex(!1),
        r = [...this.pendingCellMutations.values()],
        o = gu(n, r),
        i = Oh(n, r),
        s = hr({ xml: o, usedBounds: i });
      (this.workbook.writeEntryText(this.path, s),
        bo(this.workbook, this.path, s, n, r),
        (this.sheetIndex = void 0),
        this.pendingCellMutations.clear(),
        (this.hasPendingCellMutations = !1),
        (this.hasPendingBatchWrite = !1),
        (this.revision += 1));
      return;
    }
    if (!this.hasPendingBatchWrite || !this.sheetIndex) return;
    let t = hr(this.sheetIndex);
    (this.workbook.writeEntryText(this.path, t),
      bo(this.workbook, this.path, t, this.sheetIndex),
      (this.sheetIndex = t === this.sheetIndex.xml ? this.sheetIndex : void 0),
      (this.hasPendingBatchWrite = !1),
      (this.revision += 1));
  }
};
function Pr(e, t) {
  let n = [],
    r = 0;
  for (let o of [...e.rows.values()].sort((i, s) => i.start - s.start))
    (n.push(e.xml.slice(r, o.start), t(o)), (r = o.end));
  return (n.push(e.xml.slice(r)), n.join(""));
}
function Oh(e, t) {
  let n = new Map(e.rows),
    r = new Map();
  for (let o of t) {
    let i = r.get(o.rowNumber);
    (i ||
      ((i = new Map(
        (n.get(o.rowNumber)?.cells ?? []).map((s) => [s.columnNumber, s]),
      )),
      r.set(o.rowNumber, i)),
      o.kind === "delete"
        ? i.delete(o.columnNumber)
        : i.set(o.columnNumber, {
            columnNumber: o.columnNumber,
            snapshot: o.snapshot,
          }));
  }
  for (let [o, i] of r)
    n.set(o, {
      cells: [...i.values()].sort((s, l) => s.columnNumber - l.columnNumber),
      maxColumnNumber: 0,
    });
  return No(n, [...n.keys()]);
}
function pi(e) {
  return e.formula !== null || e.value !== null;
}
function Bh(e, t) {
  if (t.conditions.length === 0)
    throw new p("sortRange requires at least one sort condition");
  let n = L(e),
    { startRow: r, endRow: o, startColumn: i, endColumn: s } = O(n),
    l = t.hasHeaderRow ?? !0,
    a = l ? r + 1 : r;
  for (let c of t.conditions)
    if (c.columnNumber < i || c.columnNumber > s)
      throw new p(
        `Sort condition column ${c.columnNumber} is outside range ${n}`,
      );
  let u = [];
  for (let c = a; c <= o; c += 1) u.push(c);
  return {
    conditions: t.conditions.map((c) => ({ ...c })),
    dataStartRow: a,
    endColumn: s,
    endRow: o,
    hasHeaderRow: l,
    range: n,
    sourceRows: u,
    startColumn: i,
    startRow: r,
  };
}
function Uh(e, t, n) {
  let r = new Map();
  for (let o = t.startColumn; o <= t.endColumn; o += 1) {
    let i = n(U(e, o));
    r.set(o, { cellXml: i.cellXml, snapshot: i.snapshot });
  }
  return {
    cells: r,
    keySnapshots: t.conditions.map(
      (o) => r.get(o.columnNumber)?.snapshot ?? Er(),
    ),
    originalIndex: e - t.dataStartRow,
    rowNumber: e,
  };
}
function Hh(e, t, n) {
  for (let r = 0; r < n.length; r += 1) {
    let o = n[r],
      i = _h(e.keySnapshots[r], t.keySnapshots[r]);
    if (i !== 0) return o.descending ? -i : i;
  }
  return e.originalIndex - t.originalIndex;
}
function _h(e, t) {
  let n = fu(e),
    r = fu(t);
  return n || r
    ? n && r
      ? 0
      : n
        ? 1
        : -1
    : typeof e.value == "number" && typeof t.value == "number"
      ? e.value - t.value
      : typeof e.value == "boolean" && typeof t.value == "boolean"
        ? Number(e.value) - Number(t.value)
        : String(e.value).localeCompare(String(t.value), void 0, {
            numeric: !0,
            sensitivity: "base",
          });
}
function fu(e) {
  return (
    e.type === "missing" ||
    e.type === "blank" ||
    e.value === null ||
    e.value === ""
  );
}
function jh(e, t, n) {
  return e.formula === null
    ? { ...e }
    : Si(wt(e.formula, 0, n - t), e.error ? null : e.value, e.styleId, e.error);
}
function qh(e, t, n, r) {
  let o = C(e, "c");
  if (!o) return e;
  let i = n - t,
    s = A(o.attributesSource).map(([f, d]) =>
      f === "r" ? [f, U(n, r)] : [f, d],
    ),
    l = `<c ${v(s)}`;
  if (!e.includes("</c>")) return `${l}/>`;
  let a = e.indexOf(">") + 1,
    u = e.lastIndexOf("</c>"),
    c = e.slice(a, u);
  return (
    (c = Ie(c, "f", (f) => {
      let d = A(f.attributesSource).map(([h, g]) =>
          h !== "ref" ? [h, g] : [h, Gh(g, 0, i)],
        ),
        m = wt($(f.innerXml ?? ""), 0, i);
      return G("f", d, D(m));
    })),
    `${l}>${c}</c>`
  );
}
function Gh(e, t, n) {
  let r = L(e),
    { startRow: o, endRow: i, startColumn: s, endColumn: l } = O(r);
  return me(o + n, s + t, i + n, l + t);
}
function Kh(e, t, n) {
  return Ie(e, "hyperlink", (r) => {
    let o = A(r.attributesSource),
      i = o.findIndex(([u]) => u === "ref");
    if (i === -1) return r.source;
    let s = o[i]?.[1] ?? "",
      l = wi(s, t, n),
      a = [...o];
    return (
      (a[i] = ["ref", l]),
      r.innerXml === null
        ? `<hyperlink ${v(a)}/>`
        : G("hyperlink", a, r.innerXml)
    );
  });
}
function Zh(e, t, n) {
  return Ie(e, "dataValidation", (r) => {
    let o = A(r.attributesSource),
      i = o.findIndex(([u]) => u === "sqref");
    if (i === -1) return r.source;
    let s = o[i]?.[1] ?? "",
      l = Yh(s, t, n),
      a = [...o];
    return (
      (a[i] = ["sqref", l]),
      r.innerXml === null
        ? `<dataValidation ${v(a)}/>`
        : G("dataValidation", a, r.innerXml)
    );
  });
}
function Yh(e, t, n) {
  return xe(e)
    .split(/\s+/)
    .filter((r) => r.length > 0)
    .map((r) => wi(r, t, n))
    .join(" ");
}
function wi(e, t, n) {
  let r = L(e),
    o = O(r);
  if (
    o.endColumn < t.startColumn ||
    o.startColumn > t.endColumn ||
    o.endRow < t.dataStartRow ||
    o.startRow > t.endRow
  )
    return r;
  if (
    o.startColumn < t.startColumn ||
    o.endColumn > t.endColumn ||
    o.startRow < t.dataStartRow ||
    o.endRow > t.endRow
  )
    throw new p(`Cannot sort ${t.range} while overlapping metadata range ${r}`);
  let i = [];
  for (let a = o.startRow; a <= o.endRow; a += 1) i.push(n.get(a) ?? a);
  let s = Math.min(...i),
    l = Math.max(...i);
  if (l - s + 1 !== i.length)
    throw new p(
      `Cannot sort ${t.range} because metadata range ${r} would become non-contiguous`,
    );
  return me(s, o.startColumn, l, o.endColumn);
}
function Qh(e, t) {
  let { rowNumber: n, columnNumber: r } = Z(e);
  return (
    n >= t.dataStartRow &&
    n <= t.endRow &&
    r >= t.startColumn &&
    r <= t.endColumn
  );
}
function Er() {
  return {
    exists: !1,
    error: null,
    formula: null,
    rawType: null,
    styleId: null,
    type: "missing",
    value: null,
  };
}
function Jh(e, t) {
  return {
    exists: !0,
    error: null,
    formula: null,
    rawType:
      typeof e == "string" ? "inlineStr" : typeof e == "boolean" ? "b" : null,
    styleId: t,
    type:
      e === null
        ? "blank"
        : typeof e == "string"
          ? "string"
          : typeof e == "number"
            ? "number"
            : "boolean",
    value: e,
  };
}
function ep(e, t) {
  return e.exists
    ? {
        ...e,
        exists: !0,
        styleId: t,
        type: e.type === "missing" ? "blank" : e.type,
      }
    : {
        exists: !0,
        error: null,
        formula: null,
        rawType: null,
        styleId: t,
        type: "blank",
        value: null,
      };
}
function gi(e) {
  let t = [],
    n = new Set();
  for (let r of e)
    for (let o of Object.keys(r))
      o.length === 0 || n.has(o) || (n.add(o), t.push(o));
  return t;
}
function tp(e) {
  return e.length === 0 || e.every((t) => t === null || t === "");
}
function bi(e, t) {
  let { startRow: n, endRow: r, startColumn: o, endColumn: i } = O(e);
  for (let s = n; s <= r; s += 1) for (let l = o; l <= i; l += 1) t(U(s, l));
}
function du(e, t) {
  if (e !== null && (!Number.isFinite(e) || e <= 0))
    throw new p(`Invalid ${t}: ${e}`);
}
function In(e) {
  let t = e.length;
  for (; t > 0 && e[t - 1] === "";) t -= 1;
  return e.slice(0, t);
}
function np(e) {
  return typeof e == "number"
    ? {
        format: "csv",
        headerRow: e,
        includeHeaders: !0,
        lineEnding: `
`,
      }
    : {
        ...e,
        headerRow: e.headerRow ?? 1,
        includeHeaders: e.includeHeaders ?? !0,
        lineEnding:
          e.lineEnding ??
          `
`,
      };
}
function mu(e) {
  return typeof e == "number"
    ? { headerRow: e, inferTypes: !0, trimHeaders: !0, trimValues: !1 }
    : {
        ...e,
        headerRow: e.headerRow ?? 1,
        inferTypes: e.inferTypes ?? !0,
        trimHeaders: e.trimHeaders ?? !0,
        trimValues: e.trimValues ?? !1,
      };
}
function rp(e, t) {
  let n = t.headerOrder;
  return !n || n.length === 0
    ? e.map((r) => ({ ...r }))
    : e.map((r) => {
        let o = {};
        for (let i of n) o[i] = Object.hasOwn(r, i) ? (r[i] ?? null) : null;
        for (let [i, s] of Object.entries(r)) Object.hasOwn(o, i) || (o[i] = s);
        return o;
      });
}
function op(e) {
  return e === null
    ? ""
    : typeof e == "boolean"
      ? e
        ? "TRUE"
        : "FALSE"
      : String(e);
}
function ip(e) {
  if (e.length === 0) return null;
  if (e === "TRUE") return !0;
  if (e === "FALSE") return !1;
  let t = Number(e);
  return e.trim() !== "" && Number.isFinite(t) ? t : e;
}
function sp(e) {
  return /[",\n\r]/.test(e) ? `"${e.replaceAll('"', '""')}"` : e;
}
function lp(e) {
  let t = [],
    n = [],
    r = "",
    o = 0,
    i = !1;
  for (; o < e.length;) {
    let s = e[o];
    if (i) {
      if (s === '"') {
        if (e[o + 1] === '"') {
          ((r += '"'), (o += 2));
          continue;
        }
        ((i = !1), (o += 1));
        continue;
      }
      ((r += s), (o += 1));
      continue;
    }
    if (s === '"') {
      ((i = !0), (o += 1));
      continue;
    }
    if (s === ",") {
      (n.push(r), (r = ""), (o += 1));
      continue;
    }
    if (
      s ===
      `
`
    ) {
      (n.push(r), t.push(n), (n = []), (r = ""), (o += 1));
      continue;
    }
    if (s === "\r") {
      o += 1;
      continue;
    }
    ((r += s), (o += 1));
  }
  if (i) throw new p("Invalid CSV: unterminated quoted field");
  return ((r.length > 0 || n.length > 0) && (n.push(r), t.push(n)), t);
}
function ap(e) {
  let t = [],
    n = "",
    r = !1;
  for (let o = 0; o < e.length; o += 1) {
    let i = e[o];
    if (i === "'") {
      if (r && e[o + 1] === "'") {
        ((n += "''"), (o += 1));
        continue;
      }
      ((r = !r), (n += i));
      continue;
    }
    if (i === "," && !r) {
      (t.push(n), (n = ""));
      continue;
    }
    n += i;
  }
  return (
    n.length > 0 && t.push(n),
    t.map((o) => o.trim()).filter((o) => o.length > 0)
  );
}
function up(e) {
  return /^\$?\d+:\$?\d+$/.test(e);
}
function cp(e) {
  return /^\$?[A-Z]+:\$?[A-Z]+$/i.test(e);
}
function hu(e) {
  let t = e.match(/^\$?(\d+):\$?(\d+)$/);
  if (!t) throw new p(`Invalid print title row reference: ${e}`);
  return `$${t[1]}:$${t[2]}`;
}
function pu(e) {
  let t = e.toUpperCase().match(/^\$?([A-Z]+):\$?([A-Z]+)$/);
  if (!t) throw new p(`Invalid print title column reference: ${e}`);
  return `$${t[1]}:$${t[2]}`;
}
function Si(e, t, n, r = null) {
  return {
    exists: !0,
    error: r,
    formula: e,
    rawType:
      r !== null
        ? "e"
        : typeof t == "string"
          ? "str"
          : typeof t == "boolean"
            ? "b"
            : null,
    styleId: n,
    type: "formula",
    value: r?.text ?? t,
  };
}
function Nn(e) {
  let t = e.indexOf(">");
  if (t === -1) throw new p("Cell XML is missing opening tag");
  let n = e.slice(2, t),
    r = n.length;
  for (; r > 0 && /\s/.test(n[r - 1]);) r -= 1;
  if (r > 0 && n[r - 1] === "/")
    for (r -= 1; r > 0 && /\s/.test(n[r - 1]);) r -= 1;
  let o = 0;
  for (; o < r && /\s/.test(n[o]);) o += 1;
  return ((n = n.slice(o, r)), n);
}
function gu(e, t) {
  let n = new Map();
  for (let i of t) {
    let s = n.get(i.rowNumber);
    s ? s.push(i) : n.set(i.rowNumber, [i]);
  }
  let r = e.xml,
    o = [...n.keys()].sort((i, s) => s - i);
  for (let i of o) {
    let s = n.get(i);
    if (!s) continue;
    let l = e.rows.get(i);
    if (!l) {
      let u = bu(i, `r="${i}"`, s);
      if (!u) continue;
      let c = Kt(e, i);
      r = r.slice(0, c) + u + r.slice(c);
      continue;
    }
    let a = fp(e.xml, l, s);
    r = r.slice(0, l.start) + a + r.slice(l.end);
  }
  return r;
}
function fp(e, t, n) {
  if (t.selfClosing)
    return bu(t.rowNumber, t.attributesSource, n) ?? e.slice(t.start, t.end);
  let r = e.slice(t.start, t.end),
    o = [...n].sort((i, s) => s.columnNumber - i.columnNumber);
  for (let i of o) {
    let s = t.cellsByColumn[i.columnNumber];
    if (s) {
      let a = s.start - t.start,
        u = s.end - t.start;
      r =
        i.kind === "delete"
          ? r.slice(0, a) + r.slice(u)
          : r.slice(0, a) + i.xml + r.slice(u);
      continue;
    }
    if (i.kind === "delete") continue;
    let l = dp(t, i.columnNumber) - t.start;
    r = r.slice(0, l) + i.xml + r.slice(l);
  }
  return Lo(r);
}
function bu(e, t, n) {
  let r = [...n]
    .filter((i) => i.kind === "set")
    .sort((i, s) => i.columnNumber - s.columnNumber)
    .map((i) => i.xml);
  return r.length === 0
    ? null
    : `<row ${t.length > 0 ? t : `r="${e}"`}>${r.join("")}</row>`;
}
function dp(e, t) {
  for (let n of e.cells) if (n.columnNumber > t) return n.start;
  return e.innerEnd;
}
function mp(e) {
  return e.error
    ? e.error.text
    : e.value === null
      ? null
      : typeof e.value == "boolean"
        ? e.value
          ? "TRUE"
          : "FALSE"
        : String(e.value);
}
function Su(e, t) {
  return T(e, "definedName")
    .filter((n) => n.innerXml !== null)
    .map((n) => {
      let r = b(n, "localSheetId"),
        o = r === void 0 ? null : Number(r);
      return {
        hidden: b(n, "hidden") === "1",
        name: b(n, "name") ?? "",
        scope: o === null ? null : (t[o]?.name ?? null),
        value: $(n.innerXml ?? ""),
      };
    })
    .filter((n) => n.name.length > 0);
}
function Wr(e, t) {
  return `<definedName${e ? ` ${e}` : ""}>${D(t)}</definedName>`;
}
function xi(e, t) {
  let n = v(e);
  return `<definedName${n ? ` ${n}` : ""}>${D(t)}</definedName>`;
}
function ct(e, t) {
  let n = C(e, "definedNames");
  if (!n || n.innerXml === null) return { changed: !1, workbookXml: e };
  let r = [],
    o = !1;
  for (let i of T(n.innerXml, "definedName")) {
    let s = t(i);
    (s !== i.source && (o = !0), s.length > 0 && r.push(s));
  }
  return o
    ? r.length === 0
      ? { changed: !0, workbookXml: e.slice(0, n.start) + e.slice(n.end) }
      : {
          changed: !0,
          workbookXml: hp(e, n, `<definedNames>${r.join("")}</definedNames>`),
        }
    : { changed: !1, workbookXml: e };
}
function wu(e, t, n) {
  let r = [["name", e]];
  return (
    n !== null && r.push(["localSheetId", String(n)]),
    `<definedName ${v(r)}>${D(t)}</definedName>`
  );
}
function xu(e, t) {
  let n = C(e, "definedNames");
  if (n) {
    let r = n.end - 15;
    return e.slice(0, r) + t + e.slice(r);
  }
  return pp(e, "workbook", `<definedNames>${t}</definedNames>`);
}
function yu(e, t, n) {
  return ct(e, (r) => {
    let o = b(r, "name"),
      i = b(r, "localSheetId"),
      s = i === void 0 ? null : Number(i);
    return o === t && s === n ? "" : r.source;
  }).workbookXml;
}
function hp(e, t, n) {
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function pp(e, t, n) {
  let r = `</${t}>`,
    o = e.indexOf(r);
  if (o === -1) throw new p(`Missing closing tag: ${r}`);
  return e.slice(0, o) + n + e.slice(o);
}
function Cu(e) {
  let t = 1;
  for (let n of T(e, "sheet")) {
    let r = b(n, "sheetId");
    r !== void 0 && (t = Math.max(t, Number(r) + 1));
  }
  return t;
}
function ku(e) {
  let t = 1;
  for (let n of T(e, "Relationship")) {
    let r = b(n, "Id");
    r?.startsWith("rId") && (t = Math.max(t, Number(r.slice(3)) + 1));
  }
  return `rId${t}`;
}
function vu(e, t) {
  let n = 1,
    r = e ? `${e}/worksheets/` : "worksheets/";
  for (let o of t) {
    let i = o.match(new RegExp(`^${le(r)}sheet(\\d+)\\.xml$`));
    i && (n = Math.max(n, Number(i[1]) + 1));
  }
  return `${r}sheet${n}.xml`;
}
function Ru(e, t) {
  return e && t.startsWith(`${e}/`) ? t.slice(e.length + 1) : t;
}
function $r(e, t, n) {
  let r = `</${t}>`,
    o = e.indexOf(r);
  if (o === -1) throw new p(`Missing closing tag: ${r}`);
  return e.slice(0, o) + n + e.slice(o);
}
function Tu(e, t, n, r) {
  let o = ki(e, (i) => {
    let s = A(i.attributesSource),
      l = s.findIndex(([u]) => u === "r:id");
    if (l === -1 || s[l]?.[1] !== t) return i.source;
    let a = s.map(([u, c]) => (u === "name" ? [u, r] : [u, c]));
    return Fu(a);
  }).workbookXml;
  return ct(o, (i) => {
    let s = $(i.innerXml ?? ""),
      l = ir(s, n, r);
    return l === s ? i.source : Wr(i.attributesSource, l);
  }).workbookXml;
}
function Au(e, t, n) {
  let r = C(e, "sheets");
  if (!r || r.innerXml === null) throw new p("Workbook is missing <sheets>");
  let o = new Map();
  for (let c of T(r.innerXml, "sheet")) {
    let f = b(c, "r:id");
    f && o.set(f, c.source);
  }
  let i = n
      .map((c) => {
        let f = o.get(c.relationshipId);
        if (!f)
          throw new p(`Sheet relationship not found: ${c.relationshipId}`);
        return f;
      })
      .join(""),
    s = gp(t, n),
    l = Ci(e, r, `<sheets>${i}</sheets>`),
    a = s.get(yi(e, t.length)),
    u = ct(l, (c) => {
      let f = A(c.attributesSource),
        d = f.findIndex(([g]) => g === "localSheetId");
      if (d === -1) return c.source;
      let m = f[d]?.[1];
      if (m === void 0) return c.source;
      let h = s.get(Number(m));
      return h === void 0
        ? c.source
        : ((f[d] = ["localSheetId", String(h)]), xi(f, $(c.innerXml ?? "")));
    }).workbookXml;
  return a !== void 0 ? Du(u, a) : u;
}
function Xr(e, t) {
  for (let n of T(e, "sheet")) {
    if (b(n, "r:id") !== t) continue;
    let r = b(n, "state");
    return r === "hidden" || r === "veryHidden" ? r : "visible";
  }
  throw new p(`Sheet relationship not found: ${t}`);
}
function Iu(e, t, n) {
  let r = ki(e, (o) => {
    let i = A(o.attributesSource),
      s = i.findIndex(([u]) => u === "r:id");
    if (s === -1 || i[s]?.[1] !== t) return o.source;
    let l = i.filter(([u]) => u !== "state"),
      a = n === "visible" ? l : [...l, ["state", n]];
    return Fu(a);
  });
  if (!r.changed) throw new p(`Sheet relationship not found: ${t}`);
  return r.workbookXml;
}
function yi(e, t) {
  let n = C(e, "workbookView"),
    r = n ? b(n, "activeTab") : void 0,
    o = r === void 0 ? 0 : Number(r);
  return !Number.isInteger(o) || o < 0 || o >= t ? 0 : o;
}
function Nu(e, t) {
  return Du(e, t);
}
function Mu(e, t, n, r) {
  let o = ki(e, (i) => (b(i, "r:id") === t ? "" : i.source)).workbookXml;
  return ct(o, (i) => {
    let s = A(i.attributesSource),
      l = s.findIndex(([f]) => f === "localSheetId"),
      a = l === -1 ? void 0 : s[l]?.[1];
    if (a !== void 0) {
      let f = Number(a);
      if (f === r) return "";
      f > r && (s[l] = ["localSheetId", String(f - 1)]);
    }
    let u = $(i.innerXml ?? ""),
      c = or(u, n);
    return c === u && a === void 0 ? i.source : xi(s, c);
  }).workbookXml;
}
function gp(e, t) {
  let n = new Map();
  t.forEach((o, i) => {
    n.set(o.relationshipId, i);
  });
  let r = new Map();
  return (
    e.forEach((o, i) => {
      let s = n.get(o.relationshipId);
      s !== void 0 && r.set(i, s);
    }),
    r
  );
}
function bp(e) {
  return e.innerXml === null
    ? e.end
    : e.end - e.innerXml.length - `</${e.tagName}>`.length;
}
function Ci(e, t, n) {
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function Sp(e, t, n, r) {
  let o = bp(t);
  return e.slice(0, o + n.start) + r + e.slice(o + n.end);
}
function Fu(e) {
  return `<sheet ${v(e)}/>`;
}
function ki(e, t) {
  let n = C(e, "sheets");
  if (!n || n.innerXml === null) return { changed: !1, workbookXml: e };
  let r = [],
    o = !1;
  for (let i of T(n.innerXml, "sheet")) {
    let s = t(i);
    (s !== i.source && (o = !0), s.length > 0 && r.push(s));
  }
  return o
    ? { changed: !0, workbookXml: Ci(e, n, `<sheets>${r.join("")}</sheets>`) }
    : { changed: !1, workbookXml: e };
}
function Du(e, t) {
  let n = `<workbookView activeTab="${t}"/>`,
    r = C(e, "bookViews");
  if (!r) {
    let a = C(e, "sheets");
    return a
      ? e.slice(0, a.start) + `<bookViews>${n}</bookViews>` + e.slice(a.start)
      : e;
  }
  let o = r.innerXml === null ? null : C(r.innerXml, "workbookView");
  if (!o) return Ci(e, r, `<bookViews>${n}</bookViews>`);
  let i = A(o.attributesSource),
    s = i.findIndex(([a]) => a === "activeTab");
  s === -1
    ? i.push(["activeTab", String(t)])
    : (i[s] = ["activeTab", String(t)]);
  let l = v(i);
  return Sp(e, r, o, `<workbookView${l ? ` ${l}` : ""}/>`);
}
function Fn(e) {
  if (e.length === 0 || e.length > 31 || /[\\/*?:[\]]/.test(e))
    throw new p(`Invalid sheet name: ${e}`);
}
function ge(e) {
  if (!Number.isInteger(e) || e < 0) throw new p(`Invalid style id: ${e}`);
}
function vi(e) {
  (Vr(e.numFmtId, "numFmtId"),
    Vr(e.fontId, "fontId"),
    Vr(e.fillId, "fillId"),
    Vr(e.borderId, "borderId"),
    Fe(e.xfId, "xfId"),
    Y(e.quotePrefix, "quotePrefix"),
    Y(e.pivotButton, "pivotButton"),
    Y(e.applyNumberFormat, "applyNumberFormat"),
    Y(e.applyFont, "applyFont"),
    Y(e.applyFill, "applyFill"),
    Y(e.applyBorder, "applyBorder"),
    Y(e.applyAlignment, "applyAlignment"),
    Y(e.applyProtection, "applyProtection"),
    e.alignment !== void 0 && e.alignment !== null && yp(e.alignment));
}
function Ri(e) {
  (Y(e.bold, "bold"),
    Y(e.italic, "italic"),
    We(e.underline, "underline"),
    Y(e.strike, "strike"),
    Y(e.outline, "outline"),
    Y(e.shadow, "shadow"),
    Y(e.condense, "condense"),
    Y(e.extend, "extend"),
    Lr(e.size, "size"),
    We(e.name, "name"),
    Fe(e.family, "family"),
    Fe(e.charset, "charset"),
    We(e.scheme, "scheme"),
    We(e.vertAlign, "vertAlign"),
    e.color !== void 0 && e.color !== null && wp(e.color));
}
function Ti(e) {
  (We(e.patternType, "patternType"),
    e.fgColor !== void 0 && e.fgColor !== null && Pu(e.fgColor, "fgColor"),
    e.bgColor !== void 0 && e.bgColor !== null && Pu(e.bgColor, "bgColor"));
}
function Ai(e) {
  (Y(e.diagonalUp, "diagonalUp"),
    Y(e.diagonalDown, "diagonalDown"),
    Y(e.outline, "outline"),
    At(e.left, "left"),
    At(e.right, "right"),
    At(e.top, "top"),
    At(e.bottom, "bottom"),
    At(e.diagonal, "diagonal"),
    At(e.vertical, "vertical"),
    At(e.horizontal, "horizontal"));
}
function zr(e) {
  if (e.length === 0) throw new p("Invalid format code: empty");
}
function Eu(e) {
  if (!/^[A-Za-z_\\][A-Za-z0-9_.\\]*$/.test(e))
    throw new p(`Invalid defined name: ${e}`);
}
function Ii(e) {
  if (e !== "visible" && e !== "hidden" && e !== "veryHidden")
    throw new p(`Invalid sheet visibility: ${e}`);
}
function Wu(e, t) {
  if (!Number.isInteger(e) || e < 0 || e >= t)
    throw new p(`Invalid sheet index: ${e}`);
}
function wp(e) {
  (We(e.rgb, "color.rgb"),
    Fe(e.theme, "color.theme"),
    Fe(e.indexed, "color.indexed"),
    Y(e.auto, "color.auto"),
    Lr(e.tint, "color.tint"));
}
function Pu(e, t) {
  (We(e.rgb, `${t}.rgb`),
    Fe(e.theme, `${t}.theme`),
    Fe(e.indexed, `${t}.indexed`),
    Y(e.auto, `${t}.auto`),
    Lr(e.tint, `${t}.tint`));
}
function At(e, t) {
  e != null &&
    (We(e.style, `${t}.style`),
    e.color !== void 0 && e.color !== null && xp(e.color, `${t}.color`));
}
function xp(e, t) {
  (We(e.rgb, `${t}.rgb`),
    Fe(e.theme, `${t}.theme`),
    Fe(e.indexed, `${t}.indexed`),
    Y(e.auto, `${t}.auto`),
    Lr(e.tint, `${t}.tint`));
}
function yp(e) {
  (We(e.horizontal, "alignment.horizontal"),
    We(e.vertical, "alignment.vertical"),
    Fe(e.textRotation, "alignment.textRotation"),
    Y(e.wrapText, "alignment.wrapText"),
    Y(e.shrinkToFit, "alignment.shrinkToFit"),
    Fe(e.indent, "alignment.indent"),
    Fe(e.relativeIndent, "alignment.relativeIndent"),
    Y(e.justifyLastLine, "alignment.justifyLastLine"),
    Fe(e.readingOrder, "alignment.readingOrder"));
}
function Vr(e, t) {
  if (e !== void 0 && (!Number.isInteger(e) || e < 0))
    throw new p(`Invalid ${t}: ${e}`);
}
function Fe(e, t) {
  if (e != null && (!Number.isInteger(e) || e < 0))
    throw new p(`Invalid ${t}: ${e}`);
}
function Lr(e, t) {
  if (e != null && !Number.isFinite(e)) throw new p(`Invalid ${t}: ${e}`);
}
function Y(e, t) {
  if (e != null && typeof e != "boolean")
    throw new p(`Invalid ${t}: ${String(e)}`);
}
function We(e, t) {
  if (e != null && typeof e != "string")
    throw new p(`Invalid ${t}: ${String(e)}`);
}
function It(e, t, n) {
  let r = C(e, t);
  if (!r || r.innerXml === null) throw new p(`${n} is missing <${t}>`);
  return r;
}
function $u(e, t) {
  return Dn(e, "fonts", t);
}
function Xu(e, t) {
  return Dn(e, "fills", t);
}
function Vu(e, t) {
  return Dn(e, "borders", t);
}
function zu(e, t, n) {
  return Br(e, "fonts", t, n, `Font not found: ${t}`);
}
function Lu(e, t, n) {
  return Br(e, "fills", t, n, `Fill not found: ${t}`);
}
function Ou(e, t, n) {
  return Br(e, "borders", t, n, `Border not found: ${t}`);
}
function Or(e, t, n) {
  let r = `<numFmt numFmtId="${t}" formatCode="${D(n)}"/>`,
    o = C(e, "numFmts");
  if (!o || o.innerXml === null) {
    let l = C(e, "fonts");
    if (!l) throw new p("styles.xml is missing <fonts>");
    return (
      e.slice(0, l.start) +
      `<numFmts count="1">${r}</numFmts>` +
      e.slice(l.start)
    );
  }
  let s = T(o.innerXml, "numFmt").find((l) => Number(b(l, "numFmtId")) === t);
  if (s) {
    let l = o.innerXml.slice(0, s.start) + r + o.innerXml.slice(s.end);
    return fr(e, o, Ni("numFmts", o.attributesSource, l));
  }
  return Dn(e, "numFmts", r);
}
function Bu(e, t) {
  return Dn(e, "cellXfs", t);
}
function Uu(e, t, n) {
  return Br(e, "cellXfs", t, n, `Style not found: ${t}`);
}
function Ni(e, t, n) {
  let r = A(t),
    o = T(n, Hu(e)).length,
    i = Cp(r, "count", String(o)),
    s = v(i);
  return `<${e}${s ? ` ${s}` : ""}>${n}</${e}>`;
}
function Hu(e) {
  if (e === "borders") return "border";
  if (e === "fonts") return "font";
  if (e === "fills") return "fill";
  if (e === "cellXfs") return "xf";
  if (e === "numFmts") return "numFmt";
  throw new p(`Unsupported styles container: <${e}>`);
}
function Dn(e, t, n) {
  let r = It(e, t, "styles.xml"),
    o = r.innerXml,
    i = o.match(/\s*$/)?.[0] ?? "",
    s = o.slice(0, o.length - i.length),
    l = i.match(/\n([ \t]*)$/),
    a = l
      ? `
${l[1]}  `
      : "",
    u = `${s}${a}${n}${i}`,
    c = Ni(t, r.attributesSource, u);
  return fr(e, r, c);
}
function Br(e, t, n, r, o) {
  let i = It(e, t, "styles.xml"),
    l = T(i.innerXml, Hu(t))[n];
  if (!l) throw new p(o);
  let a = i.innerXml.slice(0, l.start) + r + i.innerXml.slice(l.end),
    u = Ni(t, i.attributesSource, a);
  return fr(e, i, u);
}
function Cp(e, t, n) {
  let r = [],
    o = !1;
  for (let [i, s] of e) {
    if (i !== t) {
      r.push([i, s]);
      continue;
    }
    ((o = !0), n !== null && r.push([i, n]));
  }
  return (!o && n !== null && r.push([t, n]), r);
}
function Mi(e, t) {
  let n = kp(e.attributes, t),
    r = vp(e.alignmentAttributes, t.alignment),
    i = (r ? ve("alignment", r) : "") + e.extraChildrenXml,
    s = v(n);
  return i.length === 0
    ? `<xf${s ? ` ${s}` : ""}/>`
    : `<xf${s ? ` ${s}` : ""}>${i}</xf>`;
}
function Fi(e, t) {
  let n = Np(e.definition, t),
    r = Rp(n) + e.extraChildrenXml;
  return r.length === 0 ? "<font/>" : `<font>${r}</font>`;
}
function Di(e, t) {
  let n = Mp(e.definition, t),
    r = Tp(n) + e.extraChildrenXml;
  return r.length === 0 ? "<fill/>" : `<fill>${r}</fill>`;
}
function Pi(e, t) {
  let n = Fp(e.definition, t),
    r = Ip(n),
    o = v(r),
    i = Ap(n) + e.extraChildrenXml;
  return i.length === 0
    ? `<border${o ? ` ${o}` : ""}/>`
    : `<border${o ? ` ${o}` : ""}>${i}</border>`;
}
function Gu(e) {
  return e
    ? { ...e, alignment: e.alignment ? { ...e.alignment } : null }
    : null;
}
function Ku(e) {
  return e ? { ...e, color: e.color ? { ...e.color } : null } : null;
}
function Zu(e) {
  return e
    ? {
        ...e,
        fgColor: e.fgColor ? { ...e.fgColor } : null,
        bgColor: e.bgColor ? { ...e.bgColor } : null,
      }
    : null;
}
function Yu(e) {
  return e
    ? {
        left: ft(e.left),
        right: ft(e.right),
        top: ft(e.top),
        bottom: ft(e.bottom),
        diagonal: ft(e.diagonal),
        vertical: ft(e.vertical),
        horizontal: ft(e.horizontal),
        diagonalUp: e.diagonalUp,
        diagonalDown: e.diagonalDown,
        outline: e.outline,
      }
    : null;
}
function Ei(e) {
  let t = 164;
  for (let n of e.keys()) t = Math.max(t, n + 1);
  return t;
}
function kp(e, t) {
  let n = [...e];
  return (
    (n = Ur(n, "numFmtId", t.numFmtId)),
    (n = Ur(n, "fontId", t.fontId)),
    (n = Ur(n, "fillId", t.fillId)),
    (n = Ur(n, "borderId", t.borderId)),
    (n = Pn(n, "xfId", t.xfId)),
    (n = $e(n, "quotePrefix", t.quotePrefix)),
    (n = $e(n, "pivotButton", t.pivotButton)),
    (n = $e(n, "applyNumberFormat", t.applyNumberFormat)),
    (n = $e(n, "applyFont", t.applyFont)),
    (n = $e(n, "applyFill", t.applyFill)),
    (n = $e(n, "applyBorder", t.applyBorder)),
    (n = $e(n, "applyAlignment", t.applyAlignment)),
    (n = $e(n, "applyProtection", t.applyProtection)),
    n
  );
}
function vp(e, t) {
  if (t === void 0) return e ? [...e] : null;
  if (t === null) return null;
  let n = e ? [...e] : [];
  return (
    (n = qu(n, "horizontal", t.horizontal)),
    (n = qu(n, "vertical", t.vertical)),
    (n = Pn(n, "textRotation", t.textRotation)),
    (n = $e(n, "wrapText", t.wrapText)),
    (n = $e(n, "shrinkToFit", t.shrinkToFit)),
    (n = Pn(n, "indent", t.indent)),
    (n = Pn(n, "relativeIndent", t.relativeIndent)),
    (n = $e(n, "justifyLastLine", t.justifyLastLine)),
    (n = Pn(n, "readingOrder", t.readingOrder)),
    n.length === 0 ? null : n
  );
}
function ve(e, t) {
  let n = v(t);
  return `<${e}${n ? ` ${n}` : ""}/>`;
}
function Rp(e) {
  let t = [];
  return (
    e.bold && t.push("<b/>"),
    e.italic && t.push("<i/>"),
    e.underline !== null &&
      t.push(
        e.underline === "single" ? "<u/>" : ve("u", [["val", e.underline]]),
      ),
    e.strike && t.push("<strike/>"),
    e.outline && t.push("<outline/>"),
    e.shadow && t.push("<shadow/>"),
    e.condense && t.push("<condense/>"),
    e.extend && t.push("<extend/>"),
    e.color && t.push(ve("color", Pp(e.color))),
    e.size !== null && t.push(ve("sz", [["val", String(e.size)]])),
    e.name !== null && t.push(ve("name", [["val", e.name]])),
    e.family !== null && t.push(ve("family", [["val", String(e.family)]])),
    e.charset !== null && t.push(ve("charset", [["val", String(e.charset)]])),
    e.scheme !== null && t.push(ve("scheme", [["val", e.scheme]])),
    e.vertAlign !== null && t.push(ve("vertAlign", [["val", e.vertAlign]])),
    t.join("")
  );
}
function Tp(e) {
  if (e.patternType === null && e.fgColor === null && e.bgColor === null)
    return "";
  let t = e.patternType === null ? [] : [["patternType", e.patternType]],
    n =
      (e.fgColor ? ve("fgColor", ju(e.fgColor)) : "") +
      (e.bgColor ? ve("bgColor", ju(e.bgColor)) : "");
  if (n.length === 0) return ve("patternFill", t);
  let r = v(t);
  return `<patternFill${r ? ` ${r}` : ""}>${n}</patternFill>`;
}
function Ap(e) {
  return [
    Nt("left", e.left),
    Nt("right", e.right),
    Nt("top", e.top),
    Nt("bottom", e.bottom),
    Nt("diagonal", e.diagonal),
    Nt("vertical", e.vertical),
    Nt("horizontal", e.horizontal),
  ].join("");
}
function Ip(e) {
  let t = [];
  return (
    e.diagonalUp !== null && t.push(["diagonalUp", e.diagonalUp ? "1" : "0"]),
    e.diagonalDown !== null &&
      t.push(["diagonalDown", e.diagonalDown ? "1" : "0"]),
    e.outline !== null && t.push(["outline", e.outline ? "1" : "0"]),
    t
  );
}
function Nt(e, t) {
  if (t === null) return "";
  let n = [];
  t.style !== null && n.push(["style", t.style]);
  let r = t.color ? ve("color", Wp(t.color)) : "";
  if (r.length === 0) return ve(e, n);
  let o = v(n);
  return `<${e}${o ? ` ${o}` : ""}>${r}</${e}>`;
}
function Np(e, t) {
  return {
    bold: t.bold === void 0 ? e.bold : t.bold,
    italic: t.italic === void 0 ? e.italic : t.italic,
    underline: t.underline === void 0 ? e.underline : t.underline,
    strike: t.strike === void 0 ? e.strike : t.strike,
    outline: t.outline === void 0 ? e.outline : t.outline,
    shadow: t.shadow === void 0 ? e.shadow : t.shadow,
    condense: t.condense === void 0 ? e.condense : t.condense,
    extend: t.extend === void 0 ? e.extend : t.extend,
    size: t.size === void 0 ? e.size : t.size,
    name: t.name === void 0 ? e.name : t.name,
    family: t.family === void 0 ? e.family : t.family,
    charset: t.charset === void 0 ? e.charset : t.charset,
    scheme: t.scheme === void 0 ? e.scheme : t.scheme,
    vertAlign: t.vertAlign === void 0 ? e.vertAlign : t.vertAlign,
    color: Dp(e.color, t.color),
  };
}
function Mp(e, t) {
  return {
    patternType: t.patternType === void 0 ? e.patternType : t.patternType,
    fgColor: _u(e.fgColor, t.fgColor),
    bgColor: _u(e.bgColor, t.bgColor),
  };
}
function Fp(e, t) {
  return {
    left: Mt(e.left, t.left),
    right: Mt(e.right, t.right),
    top: Mt(e.top, t.top),
    bottom: Mt(e.bottom, t.bottom),
    diagonal: Mt(e.diagonal, t.diagonal),
    vertical: Mt(e.vertical, t.vertical),
    horizontal: Mt(e.horizontal, t.horizontal),
    diagonalUp: t.diagonalUp === void 0 ? e.diagonalUp : t.diagonalUp,
    diagonalDown: t.diagonalDown === void 0 ? e.diagonalDown : t.diagonalDown,
    outline: t.outline === void 0 ? e.outline : t.outline,
  };
}
function Dp(e, t) {
  if (t === void 0) return e ? { ...e } : null;
  if (t === null) return null;
  let n = e ? { ...e } : {};
  return (
    ye(n, "rgb", t.rgb),
    ye(n, "theme", t.theme),
    ye(n, "indexed", t.indexed),
    ye(n, "auto", t.auto),
    ye(n, "tint", t.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function Pp(e) {
  let t = [];
  return (
    e.rgb !== void 0 && t.push(["rgb", e.rgb]),
    e.theme !== void 0 && t.push(["theme", String(e.theme)]),
    e.indexed !== void 0 && t.push(["indexed", String(e.indexed)]),
    e.auto !== void 0 && t.push(["auto", e.auto ? "1" : "0"]),
    e.tint !== void 0 && t.push(["tint", String(e.tint)]),
    t
  );
}
function _u(e, t) {
  if (t === void 0) return e ? { ...e } : null;
  if (t === null) return null;
  let n = e ? { ...e } : {};
  return (
    ye(n, "rgb", t.rgb),
    ye(n, "theme", t.theme),
    ye(n, "indexed", t.indexed),
    ye(n, "auto", t.auto),
    ye(n, "tint", t.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function Mt(e, t) {
  return t === void 0
    ? ft(e)
    : t === null
      ? null
      : {
          style: t.style === void 0 ? (e?.style ?? null) : t.style,
          color: Ep(e?.color ?? null, t.color),
        };
}
function Ep(e, t) {
  if (t === void 0) return e ? { ...e } : null;
  if (t === null) return null;
  let n = e ? { ...e } : {};
  return (
    ye(n, "rgb", t.rgb),
    ye(n, "theme", t.theme),
    ye(n, "indexed", t.indexed),
    ye(n, "auto", t.auto),
    ye(n, "tint", t.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function ju(e) {
  let t = [];
  return (
    e.rgb !== void 0 && t.push(["rgb", e.rgb]),
    e.theme !== void 0 && t.push(["theme", String(e.theme)]),
    e.indexed !== void 0 && t.push(["indexed", String(e.indexed)]),
    e.auto !== void 0 && t.push(["auto", e.auto ? "1" : "0"]),
    e.tint !== void 0 && t.push(["tint", String(e.tint)]),
    t
  );
}
function Wp(e) {
  let t = [];
  return (
    e.rgb !== void 0 && t.push(["rgb", e.rgb]),
    e.theme !== void 0 && t.push(["theme", String(e.theme)]),
    e.indexed !== void 0 && t.push(["indexed", String(e.indexed)]),
    e.auto !== void 0 && t.push(["auto", e.auto ? "1" : "0"]),
    e.tint !== void 0 && t.push(["tint", String(e.tint)]),
    t
  );
}
function ye(e, t, n) {
  if (n !== void 0) {
    if (n === null) {
      delete e[t];
      return;
    }
    e[t] = n;
  }
}
function ft(e) {
  return e ? { style: e.style, color: e.color ? { ...e.color } : null } : null;
}
function Hr(e, t, n) {
  let r = [],
    o = !1;
  for (let [i, s] of e) {
    if (i !== t) {
      r.push([i, s]);
      continue;
    }
    ((o = !0), n !== null && r.push([i, n]));
  }
  return (!o && n !== null && r.push([t, n]), r);
}
function Ur(e, t, n) {
  return n === void 0 ? e : Hr(e, t, String(n));
}
function Pn(e, t, n) {
  return n === void 0 ? e : Hr(e, t, n === null ? null : String(n));
}
function $e(e, t, n) {
  return n === void 0 ? e : Hr(e, t, n === null ? null : n ? "1" : "0");
}
function qu(e, t, n) {
  return n === void 0 ? e : Hr(e, t, n);
}
function ec(e, t) {
  let n = It(t, "borders", "styles.xml"),
    r = It(t, "fonts", "styles.xml"),
    o = It(t, "fills", "styles.xml"),
    i = It(t, "cellXfs", "styles.xml");
  return {
    path: e,
    xml: t,
    borders: T(n.innerXml, "border").map((s) => Xp(s.source)),
    fills: T(o.innerXml, "fill").map((s) => Vp(s.source)),
    fonts: T(r.innerXml, "font").map((s) => zp(s.source)),
    numberFormats: $p(t),
    cellXfs: T(i.innerXml, "xf").map((s) =>
      Lp(s.attributesSource, s.innerXml ?? ""),
    ),
  };
}
function $p(e) {
  let t = new Map(),
    n = C(e, "numFmts");
  if (!n || n.innerXml === null) return t;
  for (let r of T(n.innerXml, "numFmt")) {
    let o = b(r, "numFmtId"),
      i = b(r, "formatCode");
    o === void 0 || i === void 0 || t.set(Number(o), $(i));
  }
  return t;
}
function Xp(e) {
  let t = C(e, "border"),
    n = A(t?.attributesSource ?? ""),
    r = t?.innerXml ?? "",
    [o, i] = Q(r, "left");
  r = i;
  let [s, l] = Q(r, "right");
  r = l;
  let [a, u] = Q(r, "top");
  r = u;
  let [c, f] = Q(r, "bottom");
  r = f;
  let [d, m] = Q(r, "diagonal");
  r = m;
  let [h, g] = Q(r, "vertical");
  r = g;
  let [S, w] = Q(r, "horizontal");
  return (
    (r = w),
    {
      definition: {
        left: Ft(o?.source ?? null),
        right: Ft(s?.source ?? null),
        top: Ft(a?.source ?? null),
        bottom: Ft(c?.source ?? null),
        diagonal: Ft(d?.source ?? null),
        vertical: Ft(h?.source ?? null),
        horizontal: Ft(S?.source ?? null),
        diagonalUp: Xe(n, "diagonalUp"),
        diagonalDown: Xe(n, "diagonalDown"),
        outline: Xe(n, "outline"),
      },
      extraChildrenXml: /\S/.test(r) ? r : "",
    }
  );
}
function Vp(e) {
  let n = C(e, "fill")?.innerXml ?? "",
    [r, o] = Q(n, "patternFill");
  if (!r) return { definition: Bp(), extraChildrenXml: /\S/.test(n) ? n : "" };
  let i = A(r.attributesSource),
    s = r.innerXml ?? "",
    l = C(s, "fgColor"),
    a = C(s, "bgColor");
  return {
    definition: {
      patternType: De(i, "patternType") ?? null,
      fgColor: Qu(l?.source ?? null),
      bgColor: Qu(a?.source ?? null),
    },
    extraChildrenXml: /\S/.test(o) ? o : "",
  };
}
function zp(e) {
  let r = C(e, "font")?.innerXml ?? "",
    [o, i] = Q(r, "b");
  r = i;
  let [s, l] = Q(r, "i");
  r = l;
  let [a, u] = Q(r, "u");
  r = u;
  let [c, f] = Q(r, "strike");
  r = f;
  let [d, m] = Q(r, "outline");
  r = m;
  let [h, g] = Q(r, "shadow");
  r = g;
  let [S, w] = Q(r, "condense");
  r = w;
  let [y, x] = Q(r, "extend");
  r = x;
  let [k, N] = Q(r, "color");
  r = N;
  let [W, X] = Q(r, "sz");
  r = X;
  let [F, P] = Q(r, "name");
  r = P;
  let [ne, E] = Q(r, "family");
  r = E;
  let [K, J] = Q(r, "charset");
  r = J;
  let [re, fe] = Q(r, "scheme");
  r = fe;
  let [ie, I] = Q(r, "vertAlign");
  return (
    (r = I),
    {
      definition: {
        bold: o ? !0 : null,
        italic: s ? !0 : null,
        underline: Up(a?.source ?? null),
        strike: c ? !0 : null,
        outline: d ? !0 : null,
        shadow: h ? !0 : null,
        condense: S ? !0 : null,
        extend: y ? !0 : null,
        size: Wi(W?.source ?? null),
        name: $i(F?.source ?? null),
        family: Wi(ne?.source ?? null),
        charset: Wi(K?.source ?? null),
        scheme: $i(re?.source ?? null),
        vertAlign: $i(ie?.source ?? null),
        color: Hp(k?.source ?? null),
      },
      extraChildrenXml: /\S/.test(r) ? r : "",
    }
  );
}
function Lp(e, t) {
  let n = A(e),
    [r, o] = Q(t, "alignment"),
    i = r ? A(r.attributesSource) : null;
  return {
    alignmentAttributes: i,
    attributes: n,
    definition: {
      numFmtId: _r(n, "numFmtId", 0),
      fontId: _r(n, "fontId", 0),
      fillId: _r(n, "fillId", 0),
      borderId: _r(n, "borderId", 0),
      xfId: jp(n, "xfId"),
      quotePrefix: Xe(n, "quotePrefix"),
      pivotButton: Xe(n, "pivotButton"),
      applyNumberFormat: Xe(n, "applyNumberFormat"),
      applyFont: Xe(n, "applyFont"),
      applyFill: Xe(n, "applyFill"),
      applyBorder: Xe(n, "applyBorder"),
      applyAlignment: Xe(n, "applyAlignment"),
      applyProtection: Xe(n, "applyProtection"),
      alignment: i ? Op(i) : null,
    },
    extraChildrenXml: o,
  };
}
function Op(e) {
  let t = {};
  return (
    Ju(t, "horizontal", De(e, "horizontal")),
    Ju(t, "vertical", De(e, "vertical")),
    jr(t, "textRotation", De(e, "textRotation")),
    Xi(t, "wrapText", De(e, "wrapText")),
    Xi(t, "shrinkToFit", De(e, "shrinkToFit")),
    jr(t, "indent", De(e, "indent")),
    jr(t, "relativeIndent", De(e, "relativeIndent")),
    Xi(t, "justifyLastLine", De(e, "justifyLastLine")),
    jr(t, "readingOrder", De(e, "readingOrder")),
    t
  );
}
function Bp() {
  return { patternType: null, fgColor: null, bgColor: null };
}
function De(e, t) {
  return e.find(([n]) => n === t)?.[1];
}
function Q(e, t) {
  let n = C(e, t);
  return n ? [n, e.slice(0, n.start) + e.slice(n.end)] : [null, e];
}
function Wi(e) {
  if (!e) return null;
  let t = q(e, "val");
  return t === void 0 ? null : Number(t);
}
function $i(e) {
  return e ? (q(e, "val") ?? null) : null;
}
function Up(e) {
  return e ? (q(e, "val") ?? "single") : null;
}
function Hp(e) {
  if (!e) return null;
  let t = {},
    n = q(e, "rgb"),
    r = q(e, "theme"),
    o = q(e, "indexed"),
    i = q(e, "auto"),
    s = q(e, "tint");
  return (
    n !== void 0 && (t.rgb = n),
    r !== void 0 && (t.theme = Number(r)),
    o !== void 0 && (t.indexed = Number(o)),
    i !== void 0 && (t.auto = i === "1" || i === "true"),
    s !== void 0 && (t.tint = Number(s)),
    Object.keys(t).length === 0 ? null : t
  );
}
function Qu(e) {
  if (!e) return null;
  let t = {},
    n = q(e, "rgb"),
    r = q(e, "theme"),
    o = q(e, "indexed"),
    i = q(e, "auto"),
    s = q(e, "tint");
  return (
    n !== void 0 && (t.rgb = n),
    r !== void 0 && (t.theme = Number(r)),
    o !== void 0 && (t.indexed = Number(o)),
    i !== void 0 && (t.auto = i === "1" || i === "true"),
    s !== void 0 && (t.tint = Number(s)),
    Object.keys(t).length === 0 ? null : t
  );
}
function Ft(e) {
  if (!e) return null;
  let t = q(e, "style") ?? null,
    n = C(e, "color"),
    r = _p(n?.source ?? null);
  return { style: t, color: r };
}
function _p(e) {
  if (!e) return null;
  let t = {},
    n = q(e, "rgb"),
    r = q(e, "theme"),
    o = q(e, "indexed"),
    i = q(e, "auto"),
    s = q(e, "tint");
  return (
    n !== void 0 && (t.rgb = n),
    r !== void 0 && (t.theme = Number(r)),
    o !== void 0 && (t.indexed = Number(o)),
    i !== void 0 && (t.auto = i === "1" || i === "true"),
    s !== void 0 && (t.tint = Number(s)),
    Object.keys(t).length === 0 ? null : t
  );
}
function _r(e, t, n) {
  let r = De(e, t);
  return r === void 0 ? n : Number(r);
}
function jp(e, t) {
  let n = De(e, t);
  return n === void 0 ? null : Number(n);
}
function Xe(e, t) {
  let n = De(e, t);
  return n === void 0 ? null : n === "1" || n === "true";
}
function Ju(e, t, n) {
  n !== void 0 && (e[t] = n);
}
function jr(e, t, n) {
  n !== void 0 && (e[t] = Number(n));
}
function Xi(e, t, n) {
  n !== void 0 && (e[t] = n === "1" || n === "true");
}
function tc(e, t, n, r) {
  if (e) return e;
  let o = t.sharedStringsPath;
  return !o || !n(o) ? [] : Ds(r(o));
}
function nc(e, t, n, r) {
  if (e !== void 0) return e;
  let o = t.stylesPath;
  return !o || !n(o) ? null : ec(o, r(o));
}
function rc(e, t) {
  let n = e.indexOf(t);
  n !== -1 && e.splice(n, 1);
}
function Vi(e, t) {
  return !!(e && (e.workbookPath === t || e.workbookRelsPath === t));
}
function zi(e, t) {
  return !!(
    e &&
    (e.stylesPath === t || e.workbookPath === t || e.workbookRelsPath === t)
  );
}
function qr(e, t) {
  return !!(e && e.sharedStringsPath === t);
}
var qp = new TextEncoder();
function Li(e) {
  let t = tg(e.createdAt ?? new Date()),
    n = e.creator ?? "fastxlsx",
    r = e.lastModifiedBy ?? n;
  return [
    dt("_rels/.rels", Gp()),
    dt("[Content_Types].xml", Kp()),
    dt("docProps/app.xml", Zp(e.sheetName)),
    dt("docProps/core.xml", Yp(t, n, r)),
    dt("xl/_rels/workbook.xml.rels", Qp()),
    dt("xl/styles.xml", Jp()),
    dt("xl/workbook.xml", eg(e.sheetName)),
    dt("xl/worksheets/sheet1.xml", ur()),
  ];
}
function dt(e, t) {
  return { path: e, data: qp.encode(t) };
}
function Gp() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
}
function Kp() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`;
}
function Zp(e) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>fastxlsx</Application>
  <HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>1</vt:i4></vt:variant></vt:vector></HeadingPairs>
  <TitlesOfParts><vt:vector size="1" baseType="lpstr"><vt:lpstr>${D(e)}</vt:lpstr></vt:vector></TitlesOfParts>
</Properties>`;
}
function Yp(e, t, n) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:creator>${D(t)}</dc:creator>
  <cp:lastModifiedBy>${D(n)}</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${e}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${e}</dcterms:modified>
</cp:coreProperties>`;
}
function Qp() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
}
function Jp() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font>
      <sz val="11"/>
      <name val="Calibri"/>
      <family val="2"/>
    </font>
    <font>
      <b/>
      <sz val="11"/>
      <name val="Calibri"/>
      <family val="2"/>
    </font>
  </fonts>
  <fills count="2">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
  </fills>
  <borders count="1">
    <border>
      <left/>
      <right/>
      <top/>
      <bottom/>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
</styleSheet>`;
}
function eg(e) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${D(e)}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;
}
function tg(e) {
  return e.toISOString().replace(/\.\d{3}Z$/, "Z");
}
var Dt = require("node:fs/promises"),
  $n = require("node:path"),
  Sc = require("node:zlib");
var lc = require("module"),
  ng = (0, lc.createRequire)("/"),
  rg;
try {
  rg = ng("worker_threads").Worker;
} catch {}
var ce = Uint8Array,
  Qt = Uint16Array,
  og = Int32Array,
  ac = new ce([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0, 0, 0, 0,
  ]),
  uc = new ce([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 0, 0,
  ]),
  ig = new ce([
    16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
  ]),
  cc = function (e, t) {
    for (var n = new Qt(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
    for (var o = new og(n[30]), r = 1; r < 30; ++r)
      for (var i = n[r]; i < n[r + 1]; ++i) o[i] = ((i - n[r]) << 5) | r;
    return { b: n, r: o };
  },
  fc = cc(ac, 2),
  dc = fc.b,
  sg = fc.r;
((dc[28] = 258), (sg[258] = 28));
var mc = cc(uc, 0),
  lg = mc.b,
  vC = mc.r,
  Hi = new Qt(32768);
for (_ = 0; _ < 32768; ++_)
  ((Qe = ((_ & 43690) >> 1) | ((_ & 21845) << 1)),
    (Qe = ((Qe & 52428) >> 2) | ((Qe & 13107) << 2)),
    (Qe = ((Qe & 61680) >> 4) | ((Qe & 3855) << 4)),
    (Hi[_] = (((Qe & 65280) >> 8) | ((Qe & 255) << 8)) >> 1));
var Qe,
  _,
  En = function (e, t, n) {
    for (var r = e.length, o = 0, i = new Qt(t); o < r; ++o)
      e[o] && ++i[e[o] - 1];
    var s = new Qt(t);
    for (o = 1; o < t; ++o) s[o] = (s[o - 1] + i[o - 1]) << 1;
    var l;
    if (n) {
      l = new Qt(1 << t);
      var a = 15 - t;
      for (o = 0; o < r; ++o)
        if (e[o])
          for (
            var u = (o << 4) | e[o],
              c = t - e[o],
              f = s[e[o] - 1]++ << c,
              d = f | ((1 << c) - 1);
            f <= d;
            ++f
          )
            l[Hi[f] >> a] = u;
    } else
      for (l = new Qt(r), o = 0; o < r; ++o)
        e[o] && (l[o] = Hi[s[e[o] - 1]++] >> (15 - e[o]));
    return l;
  },
  Wn = new ce(288);
for (_ = 0; _ < 144; ++_) Wn[_] = 8;
var _;
for (_ = 144; _ < 256; ++_) Wn[_] = 9;
var _;
for (_ = 256; _ < 280; ++_) Wn[_] = 7;
var _;
for (_ = 280; _ < 288; ++_) Wn[_] = 8;
var _,
  hc = new ce(32);
for (_ = 0; _ < 32; ++_) hc[_] = 5;
var _;
var ag = En(Wn, 9, 1);
var ug = En(hc, 5, 1),
  Oi = function (e) {
    for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
    return t;
  },
  Ve = function (e, t, n) {
    var r = (t / 8) | 0;
    return ((e[r] | (e[r + 1] << 8)) >> (t & 7)) & n;
  },
  Bi = function (e, t) {
    var n = (t / 8) | 0;
    return (e[n] | (e[n + 1] << 8) | (e[n + 2] << 16)) >> (t & 7);
  },
  cg = function (e) {
    return ((e + 7) / 8) | 0;
  },
  Kr = function (e, t, n) {
    return (
      (t == null || t < 0) && (t = 0),
      (n == null || n > e.length) && (n = e.length),
      new ce(e.subarray(t, n))
    );
  };
var fg = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data",
  ],
  ue = function (e, t, n) {
    var r = new Error(t || fg[e]);
    if (
      ((r.code = e),
      Error.captureStackTrace && Error.captureStackTrace(r, ue),
      !n)
    )
      throw r;
    return r;
  },
  dg = function (e, t, n, r) {
    var o = e.length,
      i = r ? r.length : 0;
    if (!o || (t.f && !t.l)) return n || new ce(0);
    var s = !n,
      l = s || t.i != 2,
      a = t.i;
    s && (n = new ce(o * 3));
    var u = function (Rs) {
        var Ts = n.length;
        if (Rs > Ts) {
          var As = new ce(Math.max(Ts * 2, Rs));
          (As.set(n), (n = As));
        }
      },
      c = t.f || 0,
      f = t.p || 0,
      d = t.b || 0,
      m = t.l,
      h = t.d,
      g = t.m,
      S = t.n,
      w = o * 8;
    do {
      if (!m) {
        c = Ve(e, f, 1);
        var y = Ve(e, f + 1, 3);
        if (((f += 3), y))
          if (y == 1) ((m = ag), (h = ug), (g = 9), (S = 5));
          else if (y == 2) {
            var W = Ve(e, f, 31) + 257,
              X = Ve(e, f + 10, 15) + 4,
              F = W + Ve(e, f + 5, 31) + 1;
            f += 14;
            for (var P = new ce(F), ne = new ce(19), E = 0; E < X; ++E)
              ne[ig[E]] = Ve(e, f + E * 3, 7);
            f += X * 3;
            for (
              var K = Oi(ne), J = (1 << K) - 1, re = En(ne, K, 1), E = 0;
              E < F;
            ) {
              var fe = re[Ve(e, f, J)];
              f += fe & 15;
              var x = fe >> 4;
              if (x < 16) P[E++] = x;
              else {
                var ie = 0,
                  I = 0;
                for (
                  x == 16
                    ? ((I = 3 + Ve(e, f, 3)), (f += 2), (ie = P[E - 1]))
                    : x == 17
                      ? ((I = 3 + Ve(e, f, 7)), (f += 3))
                      : x == 18 && ((I = 11 + Ve(e, f, 127)), (f += 7));
                  I--;
                )
                  P[E++] = ie;
              }
            }
            var R = P.subarray(0, W),
              M = P.subarray(W);
            ((g = Oi(R)), (S = Oi(M)), (m = En(R, g, 1)), (h = En(M, S, 1)));
          } else ue(1);
        else {
          var x = cg(f) + 4,
            k = e[x - 4] | (e[x - 3] << 8),
            N = x + k;
          if (N > o) {
            a && ue(0);
            break;
          }
          (l && u(d + k),
            n.set(e.subarray(x, N), d),
            (t.b = d += k),
            (t.p = f = N * 8),
            (t.f = c));
          continue;
        }
        if (f > w) {
          a && ue(0);
          break;
        }
      }
      l && u(d + 131072);
      for (var B = (1 << g) - 1, se = (1 << S) - 1, be = f; ; be = f) {
        var ie = m[Bi(e, f) & B],
          Ae = ie >> 4;
        if (((f += ie & 15), f > w)) {
          a && ue(0);
          break;
        }
        if ((ie || ue(2), Ae < 256)) n[d++] = Ae;
        else if (Ae == 256) {
          ((be = f), (m = null));
          break;
        } else {
          var ht = Ae - 254;
          if (Ae > 264) {
            var E = Ae - 257,
              Je = ac[E];
            ((ht = Ve(e, f, (1 << Je) - 1) + dc[E]), (f += Je));
          }
          var pt = h[Bi(e, f) & se],
            go = pt >> 4;
          (pt || ue(3), (f += pt & 15));
          var M = lg[go];
          if (go > 3) {
            var Je = uc[go];
            ((M += Bi(e, f) & ((1 << Je) - 1)), (f += Je));
          }
          if (f > w) {
            a && ue(0);
            break;
          }
          l && u(d + 131072);
          var ks = d + ht;
          if (d < M) {
            var vs = i - M,
              rd = Math.min(M, ks);
            for (vs + d < 0 && ue(3); d < rd; ++d) n[d] = r[vs + d];
          }
          for (; d < ks; ++d) n[d] = n[d - M];
        }
      }
      ((t.l = m),
        (t.p = be),
        (t.b = d),
        (t.f = c),
        m && ((c = 1), (t.m = g), (t.d = h), (t.n = S)));
    } while (!c);
    return d != n.length && s ? Kr(n, 0, d) : n.subarray(0, d);
  };
var mg = new ce(0);
var hg = (function () {
    for (var e = new Int32Array(256), t = 0; t < 256; ++t) {
      for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ (n >>> 1);
      e[t] = n;
    }
    return e;
  })(),
  pg = function () {
    var e = -1;
    return {
      p: function (t) {
        for (var n = e, r = 0; r < t.length; ++r)
          n = hg[(n & 255) ^ t[r]] ^ (n >>> 8);
        e = n;
      },
      d: function () {
        return ~e;
      },
    };
  };
var gg = function (e, t) {
  var n = {};
  for (var r in e) n[r] = e[r];
  for (var r in t) n[r] = t[r];
  return n;
};
var He = function (e, t) {
    return e[t] | (e[t + 1] << 8);
  },
  ze = function (e, t) {
    return (e[t] | (e[t + 1] << 8) | (e[t + 2] << 16) | (e[t + 3] << 24)) >>> 0;
  },
  Ui = function (e, t) {
    return ze(e, t) + ze(e, t + 4) * 4294967296;
  },
  oe = function (e, t, n) {
    for (; n; ++t) ((e[t] = n), (n >>>= 8));
  };
function bg(e, t) {
  return dg(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var oc = typeof TextEncoder < "u" && new TextEncoder(),
  _i = typeof TextDecoder < "u" && new TextDecoder(),
  Sg = 0;
try {
  (_i.decode(mg, { stream: !0 }), (Sg = 1));
} catch {}
var wg = function (e) {
  for (var t = "", n = 0; ;) {
    var r = e[n++],
      o = (r > 127) + (r > 223) + (r > 239);
    if (n + o > e.length) return { s: t, r: Kr(e, n - 1) };
    o
      ? o == 3
        ? ((r =
            (((r & 15) << 18) |
              ((e[n++] & 63) << 12) |
              ((e[n++] & 63) << 6) |
              (e[n++] & 63)) -
            65536),
          (t += String.fromCharCode(55296 | (r >> 10), 56320 | (r & 1023))))
        : o & 1
          ? (t += String.fromCharCode(((r & 31) << 6) | (e[n++] & 63)))
          : (t += String.fromCharCode(
              ((r & 15) << 12) | ((e[n++] & 63) << 6) | (e[n++] & 63),
            ))
      : (t += String.fromCharCode(r));
  }
};
function ic(e, t) {
  if (t) {
    for (var n = new ce(e.length), r = 0; r < e.length; ++r)
      n[r] = e.charCodeAt(r);
    return n;
  }
  if (oc) return oc.encode(e);
  for (
    var o = e.length,
      i = new ce(e.length + (e.length >> 1)),
      s = 0,
      l = function (c) {
        i[s++] = c;
      },
      r = 0;
    r < o;
    ++r
  ) {
    if (s + 5 > i.length) {
      var a = new ce(s + 8 + ((o - r) << 1));
      (a.set(i), (i = a));
    }
    var u = e.charCodeAt(r);
    u < 128 || t
      ? l(u)
      : u < 2048
        ? (l(192 | (u >> 6)), l(128 | (u & 63)))
        : u > 55295 && u < 57344
          ? ((u = (65536 + (u & 1047552)) | (e.charCodeAt(++r) & 1023)),
            l(240 | (u >> 18)),
            l(128 | ((u >> 12) & 63)),
            l(128 | ((u >> 6) & 63)),
            l(128 | (u & 63)))
          : (l(224 | (u >> 12)), l(128 | ((u >> 6) & 63)), l(128 | (u & 63)));
  }
  return Kr(i, 0, s);
}
function xg(e, t) {
  if (t) {
    for (var n = "", r = 0; r < e.length; r += 16384)
      n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
    return n;
  } else {
    if (_i) return _i.decode(e);
    var o = wg(e),
      i = o.s,
      n = o.r;
    return (n.length && ue(8), i);
  }
}
var yg = function (e, t) {
    return t + 30 + He(e, t + 26) + He(e, t + 28);
  },
  Cg = function (e, t, n) {
    var r = He(e, t + 28),
      o = xg(e.subarray(t + 46, t + 46 + r), !(He(e, t + 8) & 2048)),
      i = t + 46 + r,
      s = ze(e, t + 20),
      l = n && s == 4294967295 ? kg(e, i) : [s, ze(e, t + 24), ze(e, t + 42)],
      a = l[0],
      u = l[1],
      c = l[2];
    return [He(e, t + 10), a, u, o, i + He(e, t + 30) + He(e, t + 32), c];
  },
  kg = function (e, t) {
    for (; He(e, t) != 1; t += 4 + He(e, t + 2));
    return [Ui(e, t + 12), Ui(e, t + 4), Ui(e, t + 20)];
  },
  Gr = function (e) {
    var t = 0;
    if (e)
      for (var n in e) {
        var r = e[n].length;
        (r > 65535 && ue(9), (t += r + 4));
      }
    return t;
  },
  sc = function (e, t, n, r, o, i, s, l) {
    var a = r.length,
      u = n.extra,
      c = l && l.length,
      f = Gr(u);
    (oe(e, t, s != null ? 33639248 : 67324752),
      (t += 4),
      s != null && ((e[t++] = 20), (e[t++] = n.os)),
      (e[t] = 20),
      (t += 2),
      (e[t++] = (n.flag << 1) | (i < 0 && 8)),
      (e[t++] = o && 8),
      (e[t++] = n.compression & 255),
      (e[t++] = n.compression >> 8));
    var d = new Date(n.mtime == null ? Date.now() : n.mtime),
      m = d.getFullYear() - 1980;
    if (
      ((m < 0 || m > 119) && ue(10),
      oe(
        e,
        t,
        (m << 25) |
          ((d.getMonth() + 1) << 21) |
          (d.getDate() << 16) |
          (d.getHours() << 11) |
          (d.getMinutes() << 5) |
          (d.getSeconds() >> 1),
      ),
      (t += 4),
      i != -1 &&
        (oe(e, t, n.crc),
        oe(e, t + 4, i < 0 ? -i - 2 : i),
        oe(e, t + 8, n.size)),
      oe(e, t + 12, a),
      oe(e, t + 14, f),
      (t += 16),
      s != null &&
        (oe(e, t, c), oe(e, t + 6, n.attrs), oe(e, t + 10, s), (t += 14)),
      e.set(r, t),
      (t += a),
      f)
    )
      for (var h in u) {
        var g = u[h],
          S = g.length;
        (oe(e, t, +h), oe(e, t + 2, S), e.set(g, t + 4), (t += 4 + S));
      }
    return (c && (e.set(l, t), (t += c)), t);
  },
  vg = function (e, t, n, r, o) {
    (oe(e, t, 101010256),
      oe(e, t + 8, n),
      oe(e, t + 10, n),
      oe(e, t + 12, r),
      oe(e, t + 16, o));
  },
  pc = (function () {
    function e(t) {
      ((this.filename = t),
        (this.c = pg()),
        (this.size = 0),
        (this.compression = 0));
    }
    return (
      (e.prototype.process = function (t, n) {
        this.ondata(null, t, n);
      }),
      (e.prototype.push = function (t, n) {
        (this.ondata || ue(5),
          this.c.p(t),
          (this.size += t.length),
          n && (this.crc = this.c.d()),
          this.process(t, n || !1));
      }),
      e
    );
  })();
var gc = (function () {
  function e(t) {
    ((this.ondata = t), (this.u = []), (this.d = 1));
  }
  return (
    (e.prototype.add = function (t) {
      var n = this;
      if ((this.ondata || ue(5), this.d & 2))
        this.ondata(ue(4 + (this.d & 1) * 8, 0, 1), null, !1);
      else {
        var r = ic(t.filename),
          o = r.length,
          i = t.comment,
          s = i && ic(i),
          l = o != t.filename.length || (s && i.length != s.length),
          a = o + Gr(t.extra) + 30;
        o > 65535 && this.ondata(ue(11, 0, 1), null, !1);
        var u = new ce(a);
        sc(u, 0, t, r, l, -1);
        var c = [u],
          f = function () {
            for (var S = 0, w = c; S < w.length; S++) {
              var y = w[S];
              n.ondata(null, y, !1);
            }
            c = [];
          },
          d = this.d;
        this.d = 0;
        var m = this.u.length,
          h = gg(t, {
            f: r,
            u: l,
            o: s,
            t: function () {
              t.terminate && t.terminate();
            },
            r: function () {
              if ((f(), d)) {
                var S = n.u[m + 1];
                S ? S.r() : (n.d = 1);
              }
              d = 1;
            },
          }),
          g = 0;
        ((t.ondata = function (S, w, y) {
          if (S) (n.ondata(S, w, y), n.terminate());
          else if (((g += w.length), c.push(w), y)) {
            var x = new ce(16);
            (oe(x, 0, 134695760),
              oe(x, 4, t.crc),
              oe(x, 8, g),
              oe(x, 12, t.size),
              c.push(x),
              (h.c = g),
              (h.b = a + g + 16),
              (h.crc = t.crc),
              (h.size = t.size),
              d && h.r(),
              (d = 1));
          } else d && f();
        }),
          this.u.push(h));
      }
    }),
    (e.prototype.end = function () {
      var t = this;
      if (this.d & 2) {
        this.ondata(ue(4 + (this.d & 1) * 8, 0, 1), null, !0);
        return;
      }
      (this.d
        ? this.e()
        : this.u.push({
            r: function () {
              t.d & 1 && (t.u.splice(-1, 1), t.e());
            },
            t: function () {},
          }),
        (this.d = 3));
    }),
    (e.prototype.e = function () {
      for (var t = 0, n = 0, r = 0, o = 0, i = this.u; o < i.length; o++) {
        var s = i[o];
        r += 46 + s.f.length + Gr(s.extra) + (s.o ? s.o.length : 0);
      }
      for (var l = new ce(r + 22), a = 0, u = this.u; a < u.length; a++) {
        var s = u[a];
        (sc(l, t, s, s.f, s.u, -s.c - 2, n, s.o),
          (t += 46 + s.f.length + Gr(s.extra) + (s.o ? s.o.length : 0)),
          (n += s.b));
      }
      (vg(l, t, this.u.length, r, n), this.ondata(null, l, !0), (this.d = 2));
    }),
    (e.prototype.terminate = function () {
      for (var t = 0, n = this.u; t < n.length; t++) {
        var r = n[t];
        r.t();
      }
      this.d = 2;
    }),
    e
  );
})();
function bc(e, t) {
  for (var n = {}, r = e.length - 22; ze(e, r) != 101010256; --r)
    (!r || e.length - r > 65558) && ue(13);
  var o = He(e, r + 8);
  if (!o) return {};
  var i = ze(e, r + 16),
    s = i == 4294967295 || o == 65535;
  if (s) {
    var l = ze(e, r - 12);
    ((s = ze(e, l) == 101075792),
      s && ((o = ze(e, l + 32)), (i = ze(e, l + 48))));
  }
  for (var a = t && t.filter, u = 0; u < o; ++u) {
    var c = Cg(e, i, s),
      f = c[0],
      d = c[1],
      m = c[2],
      h = c[3],
      g = c[4],
      S = c[5],
      w = yg(e, S);
    ((i = g),
      (!a || a({ name: h, size: d, originalSize: m, compression: f })) &&
        (f
          ? f == 8
            ? (n[h] = bg(e.subarray(w, w + d), { out: new ce(m) }))
            : ue(14, "unknown compression type " + f)
          : (n[h] = Kr(e, w, w + d))));
  }
  return n;
}
var ji = class extends pc {
    compression = 8;
    process(t, n) {
      this.ondata(null, (0, Sc.deflateRawSync)(t, { level: 6 }), n);
    }
  },
  Jt = class {
    async readArchive(t) {
      let n = await (0, Dt.readFile)(t);
      return this.readArchiveData(new Uint8Array(n));
    }
    async writeArchive(t, n) {
      let r = (0, $n.dirname)(t);
      (r !== "." && (await (0, Dt.mkdir)(r, { recursive: !0 })),
        await (0, Dt.writeFile)(t, this.writeArchiveData(n)));
    }
    readArchiveData(t) {
      let n = bc(t instanceof Uint8Array ? t : new Uint8Array(t));
      return Object.keys(n)
        .sort((r, o) => r.localeCompare(o))
        .map((r) => ({ path: r, data: n[r] }));
    }
    writeArchiveData(t) {
      let n = new Map();
      for (let a of t) n.set(a.path, a.data);
      let r = [],
        o = 0,
        i = new gc((a, u) => {
          if (a) throw a;
          (r.push(u), (o += u.length));
        });
      for (let [a, u] of n) {
        let c = new ji(a);
        (i.add(c), c.push(u, !0));
      }
      i.end();
      let s = new Uint8Array(o),
        l = 0;
      for (let a of r) (s.set(a, l), (l += a.length));
      return s;
    }
    async readDirectoryEntries(t, n = t) {
      let r = [],
        o = [t];
      for (; o.length > 0;) {
        let i = o.pop();
        if (!i) continue;
        let s = await Rg(i);
        for (let l of s) {
          let a = (0, $n.join)(i, l.name);
          if (l.isDirectory) {
            o.push(a);
            continue;
          }
          let u = a.slice(n.length + 1).replaceAll("\\", "/");
          r.push({ path: u, data: await (0, Dt.readFile)(a) });
        }
      }
      return (r.sort((i, s) => i.path.localeCompare(s.path)), r);
    }
  };
async function Rg(e) {
  let t = await (await import("node:fs/promises")).readdir(e),
    n = [];
  for (let r of t) {
    let o = (0, $n.join)(e, r),
      i = await (await import("node:fs/promises")).stat(o);
    n.push({ name: r, isDirectory: i.isDirectory() });
  }
  return (n.sort((r, o) => r.name.localeCompare(o.name)), n);
}
function wc(e, t) {
  let n = t("_rels/.rels"),
    o = (qi(n, /\/officeDocument$/) ?? "xl/workbook.xml").replace(/^\/+/, ""),
    i = Ye(o),
    s = `${i}/_rels/${Gt(o)}.rels`,
    l = t(o),
    a = t(s),
    u = Tg(a, i),
    c = Ag(e, l, u),
    f = qi(a, /\/sharedStrings$/, i),
    d = qi(a, /\/styles$/, i);
  return {
    workbookDir: i,
    workbookPath: o,
    workbookRelsPath: s,
    sharedStringsPath: f,
    stylesPath: d,
    sheets: c,
  };
}
function Tg(e, t) {
  let n = new Map();
  for (let r of T(e, "Relationship")) {
    if (!r.selfClosing) continue;
    let o = b(r, "Id"),
      i = b(r, "Target");
    !o || !i || n.set(o, ut(t, i));
  }
  return n;
}
function Ag(e, t, n) {
  let r = [];
  for (let o of T(t, "sheet")) {
    let i = b(o, "name"),
      s = b(o, "r:id");
    if (!i || !s) continue;
    let l = n.get(s);
    l && r.push(new Mn(e, { name: i, path: l, relationshipId: s }));
  }
  return r;
}
function qi(e, t, n = "") {
  for (let r of T(e, "Relationship")) {
    if (!r.selfClosing) continue;
    let o = b(r, "Type"),
      i = b(r, "Target");
    if (!(!o || !i || !t.test(o))) return n ? ut(n, i) : i.replace(/^\/+/, "");
  }
}
var Ig = new TextDecoder(),
  Ng = new TextEncoder(),
  Mg =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",
  Fg =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet",
  Zr = new Map([
    [0, "General"],
    [1, "0"],
    [2, "0.00"],
    [3, "#,##0"],
    [4, "#,##0.00"],
    [9, "0%"],
    [10, "0.00%"],
    [11, "0.00E+00"],
    [12, "# ?/?"],
    [13, "# ??/??"],
    [14, "mm-dd-yy"],
    [15, "d-mmm-yy"],
    [16, "d-mmm"],
    [17, "mmm-yy"],
    [18, "h:mm AM/PM"],
    [19, "h:mm:ss AM/PM"],
    [20, "h:mm"],
    [21, "h:mm:ss"],
    [22, "m/d/yy h:mm"],
    [37, "#,##0 ;(#,##0)"],
    [38, "#,##0 ;[Red](#,##0)"],
    [39, "#,##0.00;(#,##0.00)"],
    [40, "#,##0.00;[Red](#,##0.00)"],
    [45, "mm:ss"],
    [46, "[h]:mm:ss"],
    [47, "mmss.0"],
    [48, "##0.0E+0"],
    [49, "@"],
  ]),
  Ce = class e {
    adapter;
    entryOrder;
    entries;
    batchDepth = 0;
    readRevision = 0;
    sharedReadRevision = 0;
    sheetReadRevisions = new Map();
    batchedSheets = new Set();
    workbookContext;
    sharedStringsCache;
    stylesCache;
    constructor(t, n = new Jt(), r = {}) {
      ((this.adapter = n), (this.entries = new Map()), (this.entryOrder = []));
      let o = r.cloneEntryData ?? !0;
      for (let i of t)
        (this.entryOrder.push(i.path),
          this.entries.set(i.path, o ? new Uint8Array(i.data) : i.data));
    }
    static async open(t) {
      let n = new Jt(),
        r = await n.readArchive(t);
      return new e(r, n, { cloneEntryData: !1 });
    }
    static fromUint8Array(t) {
      let n = new Jt();
      return new e(n.readArchiveData(t), n, { cloneEntryData: !1 });
    }
    static fromArrayBuffer(t) {
      return e.fromUint8Array(new Uint8Array(t));
    }
    static fromEntries(t) {
      return new e(t);
    }
    static create(t = "Sheet1") {
      if (typeof t == "string") return (Fn(t), new e(Li({ sheetName: t })));
      let n = t,
        r = Dg(n.sheets);
      if (r.length === 0)
        throw new p("Workbook.create requires at least one sheet");
      if (r.every((s) => s.visibility !== "visible"))
        throw new p("Workbook.create requires at least one visible sheet");
      let o = n.author ?? "fastxlsx",
        i = new e(
          Li({
            createdAt: n.createdAt,
            creator: o,
            lastModifiedBy: n.modifiedBy ?? o,
            sheetName: r[0].name,
          }),
        );
      return (
        i.batch((s) => {
          for (let a = 1; a < r.length; a += 1) s.addSheet(r[a].name);
          for (let a of r) {
            let u = s.getSheet(a.name);
            if (
              (a.headers &&
                a.headers.length > 0 &&
                (u.setHeaders(a.headers),
                a.headerStyle &&
                  u.setRangeStyle(`A1:${Eg(a.headers.length)}`, a.headerStyle)),
              a.records && a.records.length > 0 && u.addRecords(a.records),
              a.columnWidths)
            )
              for (let [c, f] of Object.entries(a.columnWidths))
                u.setColumnWidth(c, f);
            if (a.rowHeights)
              for (let [c, f] of Object.entries(a.rowHeights)) {
                let d = Number(c);
                if (!Number.isInteger(d) || d < 1)
                  throw new p(`Invalid row number: ${c}`);
                u.setRowHeight(d, f);
              }
            if (a.rangeStyles)
              for (let c of a.rangeStyles)
                (c.patch && u.setRangeStyle(c.range, c.patch),
                  c.numberFormat !== void 0 &&
                    u.setRangeNumberFormat(c.range, c.numberFormat),
                  c.backgroundColor !== void 0 &&
                    u.setRangeBackgroundColor(c.range, c.backgroundColor));
            if (
              (a.frozenPane &&
                u.freezePane(
                  a.frozenPane.columnCount,
                  a.frozenPane.rowCount ?? 0,
                ),
              a.printArea !== void 0 && u.setPrintArea(a.printArea),
              a.printTitles !== void 0 && u.setPrintTitles(a.printTitles),
              a.comments)
            )
              for (let c of a.comments)
                u.setComment(c.address, c.text, { author: c.author ?? void 0 });
          }
          for (let a of r)
            a.visibility !== "visible" &&
              s.setSheetVisibility(a.name, a.visibility);
          let l =
            n.activeSheet ?? r.find((a) => a.visibility === "visible").name;
          s.setActiveSheet(l);
        }),
        i
      );
    }
    listEntries() {
      return [...this.entryOrder];
    }
    createConfigSheet(t, n = {}) {
      let r = this.addSheet(t),
        o = n.headerRow ?? 1,
        i = n.headers ?? ["Key", "Value"];
      return (
        r.setHeaders(i, o),
        n.records && n.records.length > 0 && r.addRecords(n.records, o),
        r
      );
    }
    createTableSheet(t, n = {}) {
      let r = this.addSheet(t),
        o = n.headerRow ?? 1;
      return (
        n.headers && n.headers.length > 0 && r.setHeaders(n.headers, o),
        n.records &&
          n.records.length > 0 &&
          r.importRecords(n.records, {
            headerRow: o,
            mode: n.headers && n.headers.length > 0 ? "append" : "replace",
          }),
        r
      );
    }
    getSheets() {
      return [...this.getWorkbookContext().sheets];
    }
    batch(t) {
      this.batchDepth += 1;
      try {
        return t(this);
      } finally {
        if (((this.batchDepth -= 1), this.batchDepth === 0)) {
          for (let n of this.batchedSheets) n.finalizeBatchWrite();
          this.batchedSheets.clear();
        }
      }
    }
    recalculate() {
      return Pl(this);
    }
    getSheetNames() {
      return this.getWorkbookContext().sheets.map((t) => t.name);
    }
    getSheet(t) {
      return kt(this.getWorkbookContext().sheets, t);
    }
    hasSheet(t) {
      return this.tryGetSheet(t) !== null;
    }
    tryGetSheet(t) {
      return _t(this.getWorkbookContext().sheets, t);
    }
    getActiveSheet() {
      let t = this.getWorkbookContext(),
        n = yi(this.readEntryText(t.workbookPath), t.sheets.length);
      return t.sheets[n] ?? t.sheets[0];
    }
    getSheetReadVersion(t) {
      this.flushBatchedSheets();
      let n = this.getSheet(t);
      return JSON.stringify([
        n.path,
        this.sheetReadRevisions.get(n.path) ?? 0,
        this.sharedReadRevision,
      ]);
    }
    getManifest() {
      return tu(this);
    }
    readSheetWindow(t, n, r) {
      let o = this.getSheet(t);
      return r?.mode === "value"
        ? o.readWindow(n, { mode: "value" })
        : o.readWindow(n);
    }
    readSheetValueWindow(t, n) {
      return this.getSheet(t).readValueWindow(n);
    }
    getStyle(t) {
      return (ge(t), Gu(this.getStylesCache()?.cellXfs[t]?.definition ?? null));
    }
    getNumberFormat(t) {
      ge(t);
      let r = this.getStylesCache()?.numberFormats.get(t);
      if (r !== void 0) return { builtin: !1, code: r, numFmtId: t };
      let o = Zr.get(t);
      return o !== void 0 ? { builtin: !0, code: o, numFmtId: t } : null;
    }
    getFont(t) {
      return (ge(t), Ku(this.getStylesCache()?.fonts[t]?.definition ?? null));
    }
    getFill(t) {
      return (ge(t), Zu(this.getStylesCache()?.fills[t]?.definition ?? null));
    }
    getBorder(t) {
      return (ge(t), Yu(this.getStylesCache()?.borders[t]?.definition ?? null));
    }
    updateNumberFormat(t, n) {
      (ge(t), zr(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      if (!r.numberFormats.has(t))
        throw Zr.has(t)
          ? new p(`Cannot update builtin number format: ${t}`)
          : new p(`Number format not found: ${t}`);
      this.writeEntryText(r.path, Or(r.xml, t, n));
    }
    cloneNumberFormat(t, n) {
      (ge(t), n !== void 0 && zr(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = n ?? r.numberFormats.get(t) ?? Zr.get(t);
      if (o === void 0) throw new p(`Number format not found: ${t}`);
      let i = Ei(r.numberFormats);
      return (this.writeEntryText(r.path, Or(r.xml, i, o)), i);
    }
    ensureNumberFormat(t) {
      zr(t);
      for (let [o, i] of Zr) if (i === t) return o;
      let n = this.getStylesCache();
      if (!n) throw new p("Workbook styles.xml not found");
      for (let [o, i] of n.numberFormats) if (i === t) return o;
      let r = Ei(n.numberFormats);
      return (this.writeEntryText(n.path, Or(n.xml, r, t)), r);
    }
    updateFont(t, n) {
      (ge(t), Ri(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fonts[t];
      if (!o) throw new p(`Font not found: ${t}`);
      this.writeEntryText(r.path, zu(r.xml, t, Fi(o, n)));
    }
    cloneFont(t, n = {}) {
      (ge(t), Ri(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fonts[t];
      if (!o) throw new p(`Font not found: ${t}`);
      let i = r.fonts.length;
      return (this.writeEntryText(r.path, $u(r.xml, Fi(o, n))), i);
    }
    updateFill(t, n) {
      (ge(t), Ti(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fills[t];
      if (!o) throw new p(`Fill not found: ${t}`);
      this.writeEntryText(r.path, Lu(r.xml, t, Di(o, n)));
    }
    cloneFill(t, n = {}) {
      (ge(t), Ti(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fills[t];
      if (!o) throw new p(`Fill not found: ${t}`);
      let i = r.fills.length;
      return (this.writeEntryText(r.path, Xu(r.xml, Di(o, n))), i);
    }
    updateBorder(t, n) {
      (ge(t), Ai(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.borders[t];
      if (!o) throw new p(`Border not found: ${t}`);
      this.writeEntryText(r.path, Ou(r.xml, t, Pi(o, n)));
    }
    cloneBorder(t, n = {}) {
      (ge(t), Ai(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.borders[t];
      if (!o) throw new p(`Border not found: ${t}`);
      let i = r.borders.length;
      return (this.writeEntryText(r.path, Vu(r.xml, Pi(o, n))), i);
    }
    updateStyle(t, n) {
      (ge(t), vi(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.cellXfs[t];
      if (!o) throw new p(`Style not found: ${t}`);
      this.writeEntryText(r.path, Uu(r.xml, t, Mi(o, n)));
    }
    cloneStyle(t, n = {}) {
      (ge(t), vi(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.cellXfs[t];
      if (!o) throw new p(`Style not found: ${t}`);
      let i = r.cellXfs.length;
      return (this.writeEntryText(r.path, Bu(r.xml, Mi(o, n))), i);
    }
    setActiveSheet(t) {
      let n = this.getWorkbookContext(),
        r = Ct(n.sheets, t);
      if (r === -1) throw new p(`Sheet not found: ${t}`);
      if (this.getSheetVisibility(t) !== "visible")
        throw new p(`Cannot activate hidden sheet: ${t}`);
      let o = n.workbookPath;
      return (
        this.writeEntryText(o, Nu(this.readEntryText(o), r)),
        this.getSheet(t)
      );
    }
    getSheetVisibility(t) {
      let n = this.getWorkbookContext(),
        r = kt(n.sheets, t);
      return Xr(this.readEntryText(n.workbookPath), r.relationshipId);
    }
    setSheetVisibility(t, n) {
      Ii(n);
      let r = this.getWorkbookContext(),
        o = kt(r.sheets, t),
        i = r.workbookPath,
        s = this.readEntryText(i),
        l = Xr(s, o.relationshipId);
      if (l === n) return;
      let a = yl(s, r.sheets, Xr);
      if (l === "visible" && n !== "visible" && a === 1)
        throw new p("Workbook must contain at least one visible sheet");
      this.writeEntryText(i, Iu(s, o.relationshipId, n));
    }
    getDefinedNames() {
      let t = this.getWorkbookContext();
      return Su(this.readEntryText(t.workbookPath), t.sheets);
    }
    getDefinedName(t, n) {
      let r =
        n === void 0
          ? null
          : (_t(this.getWorkbookContext().sheets, n)?.name ?? n);
      return (
        this.getDefinedNames().find((i) => i.name === t && i.scope === r)
          ?.value ?? null
      );
    }
    setDefinedName(t, n, r = {}) {
      Eu(t);
      let o = this.getWorkbookContext(),
        i = Wo(o.sheets, r.scope ?? null),
        s = o.workbookPath,
        l = this.readEntryText(s),
        a = wu(t, n, i),
        u = ct(l, (c) => {
          let f = b(c, "name"),
            d = b(c, "localSheetId"),
            m = d === void 0 ? null : Number(d);
          return f === t && m === i ? a : c.source;
        });
      if (u.changed) {
        this.writeEntryText(s, u.workbookXml);
        return;
      }
      this.writeEntryText(s, xu(l, a));
    }
    deleteDefinedName(t, n) {
      let r = this.getWorkbookContext(),
        o = Wo(r.sheets, n ?? null),
        i = r.workbookPath,
        s = this.readEntryText(i),
        l = yu(s, t, o);
      l !== s && this.writeEntryText(i, l);
    }
    renameSheet(t, n) {
      Fn(n);
      let r = this.getWorkbookContext(),
        o = kt(r.sheets, t),
        i = o.name;
      if (t === n) return o;
      let s = _t(r.sheets, n);
      if (s && s.relationshipId !== o.relationshipId)
        throw new p(`Sheet already exists: ${n}`);
      for (let a of r.sheets)
        (this.rewriteSheetFormulaTexts(a.path, (u) => ir(u, i, n)),
          this.rewriteSheetHyperlinkLocations(a.path, i, n));
      let l = this.readEntryText(r.workbookPath);
      return (
        this.writeEntryText(r.workbookPath, Tu(l, o.relationshipId, i, n)),
        this.rewriteAppSheetNames(
          r.sheets.map((a) =>
            a.relationshipId === o.relationshipId ? n : a.name,
          ),
        ),
        (o.name = n),
        o
      );
    }
    moveSheet(t, n) {
      let r = this.getWorkbookContext(),
        o = Ct(r.sheets, t);
      if ((kt(r.sheets, t), Wu(n, r.sheets.length), o === n))
        return r.sheets[o];
      let i = [...r.sheets],
        [s] = i.splice(o, 1);
      i.splice(n, 0, s);
      let l = r.workbookPath,
        a = this.readEntryText(l);
      return (
        this.writeEntryText(l, Au(a, r.sheets, i)),
        this.rewriteAppSheetNames(i.map((u) => u.name)),
        this.getSheet(t)
      );
    }
    addSheet(t) {
      Fn(t);
      let n = this.getWorkbookContext();
      if (_t(n.sheets, t)) throw new p(`Sheet already exists: ${t}`);
      let r = this.readEntryText(n.workbookPath),
        o = this.readEntryText(n.workbookRelsPath),
        i = Cu(r),
        s = ku(o),
        l = vu(n.workbookDir, this.entryOrder),
        a = Ru(n.workbookDir, l),
        u = this.readEntryText("[Content_Types].xml");
      return (
        this.writeEntryText(l, ur()),
        this.writeEntryText(
          n.workbookPath,
          $r(r, "sheets", `<sheet name="${D(t)}" sheetId="${i}" r:id="${s}"/>`),
        ),
        this.writeEntryText(
          n.workbookRelsPath,
          $r(
            o,
            "Relationships",
            `<Relationship Id="${s}" Type="${Fg}" Target="${D(a)}"/>`,
          ),
        ),
        this.writeEntryText(
          "[Content_Types].xml",
          $r(u, "Types", `<Override PartName="/${D(l)}" ContentType="${Mg}"/>`),
        ),
        this.rewriteAppSheetNames([...n.sheets.map((c) => c.name), t]),
        this.getSheet(t)
      );
    }
    deleteSheet(t) {
      let n = this.getWorkbookContext();
      if (n.sheets.length === 1) throw new p("Cannot delete the last sheet");
      let r = Ct(n.sheets, t),
        o = kt(n.sheets, t);
      if (r === -1) throw new p(`Sheet not found: ${t}`);
      let i = this.readEntryText(n.workbookPath),
        s = this.readEntryText(n.workbookRelsPath),
        l = this.readEntryText("[Content_Types].xml");
      for (let u of n.sheets)
        u.path !== o.path &&
          this.rewriteSheetFormulaTexts(u.path, (c) => or(c, o.name));
      (this.writeEntryText(n.workbookPath, Mu(i, o.relationshipId, o.name, r)),
        this.writeEntryText(n.workbookRelsPath, bl(s, o.relationshipId)),
        this.writeEntryText("[Content_Types].xml", Sl(l, o.path)),
        this.rewriteAppSheetNames(
          n.sheets
            .filter((u) => u.relationshipId !== o.relationshipId)
            .map((u) => u.name),
        ),
        this.removeEntry(o.path));
      let a = `${Ye(o.path)}/_rels/${Gt(o.path)}.rels`;
      this.entries.has(a) && this.removeEntry(a);
    }
    async save(t) {
      await this.adapter.writeArchive(t, this.getEntriesView());
    }
    toUint8Array() {
      return this.adapter.writeArchiveData(this.getEntriesView());
    }
    toEntries() {
      return (
        this.flushBatchedSheets(),
        this.entryOrder.map((t) => {
          let n = this.entries.get(t);
          if (!n) throw new p(`Entry missing from map: ${t}`);
          return { path: t, data: new Uint8Array(n) };
        })
      );
    }
    *getEntriesView() {
      this.flushBatchedSheets();
      for (let t of this.entryOrder) {
        let n = this.entries.get(t);
        if (!n) throw new p(`Entry missing from map: ${t}`);
        yield { path: t, data: n };
      }
    }
    flushBatchedSheets() {
      for (let t of this.batchedSheets) t.finalizeBatchWrite();
    }
    getWorkbookContext() {
      return this.workbookContext
        ? this.workbookContext
        : ((this.workbookContext = wc(this, (t) => this.readEntryText(t))),
          this.workbookContext);
    }
    readSharedStrings() {
      return [...this.getSharedStringsCache()];
    }
    getSharedString(t) {
      return this.getSharedStringsCache()[t] ?? null;
    }
    getSharedStringsCache() {
      return (
        (this.sharedStringsCache = tc(
          this.sharedStringsCache,
          this.getWorkbookContext(),
          (t) => this.entries.has(t),
          (t) => this.readEntryText(t),
        )),
        this.sharedStringsCache
      );
    }
    getStylesCache() {
      return (
        (this.stylesCache = nc(
          this.stylesCache,
          this.getWorkbookContext(),
          (t) => this.entries.has(t),
          (t) => this.readEntryText(t),
        )),
        this.stylesCache
      );
    }
    rewriteDefinedNamesForSheetStructure(t, n, r, o, i, s) {
      let l = this.getWorkbookContext(),
        a = Ct(l.sheets, t);
      if (a === -1) return;
      let u = this.readEntryText(l.workbookPath),
        c = ct(u, (f) => {
          let d = b(f, "localSheetId"),
            m = d !== void 0 && Number(d) === a,
            h = $(f.innerXml ?? ""),
            g =
              s === "shift" ? Ut(h, t, n, r, o, i, m) : Ht(h, t, n, r, o, i, m);
          return g === h ? f.source : Wr(f.attributesSource, g);
        });
      c.changed && this.writeEntryText(l.workbookPath, c.workbookXml);
    }
    rewriteSheetFormulaTexts(t, n) {
      let r = Cl(this.readEntryText(t), n);
      r.changed && this.writeEntryText(t, r.sheetXml);
    }
    rewriteSheetHyperlinkLocations(t, n, r) {
      let o = kl(this.readEntryText(t), n, r);
      o.changed && this.writeEntryText(t, o.sheetXml);
    }
    rewriteAppSheetNames(t) {
      let n = "docProps/app.xml";
      if (!this.entries.has(n)) return;
      let r = this.readEntryText(n),
        o = wl(r, t);
      o !== r && this.writeEntryText(n, o);
    }
    readEntryText(t) {
      let n = this.entries.get(t);
      if (!n) throw new p(`Entry not found: ${t}`);
      const xml = Ig.decode(n);
      // Normalize valid self-closing sheetData in the read view only.
      // All indexes and writers can then keep using explicit closing tags.
      if (
        !/^\s*(?:(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->)\s*)*<worksheet(?=[\s>])/.test(
          xml,
        )
      )
        return xml;
      const start = xml.indexOf("<sheetData");
      if (start === -1) return xml;
      const end = xml.indexOf(">", start);
      if (
        end === -1 ||
        !/^<sheetData(?:\s[^<>]*?)?\/>$/.test(xml.slice(start, end + 1))
      )
        return xml;
      return xml.slice(0, end - 1) + "></sheetData>" + xml.slice(end + 1);
    }
    invalidateEntryReadState(t) {
      this.readRevision += 1;
      let n = this.workbookContext;
      (n?.sheets.some((r) => r.path === t)
        ? this.sheetReadRevisions.set(t, this.readRevision)
        : (this.sharedReadRevision = this.readRevision),
        Ns(this, t, !n || qr(n, t) || t.endsWith(".rels")));
    }
    writeEntryText(t, n) {
      (this.invalidateEntryReadState(t),
        this.entries.has(t) || this.entryOrder.push(t),
        qr(this.workbookContext, t) && (this.sharedStringsCache = void 0),
        zi(this.workbookContext, t) && (this.stylesCache = void 0),
        Vi(this.workbookContext, t) && (this.workbookContext = void 0),
        this.entries.set(t, Ng.encode(n)),
        fi(this));
    }
    removeEntry(t) {
      this.entries.delete(t) &&
        (this.invalidateEntryReadState(t),
        rc(this.entryOrder, t),
        qr(this.workbookContext, t) && (this.sharedStringsCache = void 0),
        zi(this.workbookContext, t) && (this.stylesCache = void 0),
        (Vi(this.workbookContext, t) ||
          this.workbookContext?.sharedStringsPath === t) &&
          (this.workbookContext = void 0),
        fi(this));
    }
    isBatching() {
      return this.batchDepth > 0;
    }
    markSheetDirty(t) {
      this.batchedSheets.add(t);
    }
  };
function Dg(e) {
  let t = e && e.length > 0 ? e : ["Sheet1"];
  return t.map((n, r) => {
    let o =
      typeof n == "string"
        ? { name: n }
        : {
            columnWidths: n.columnWidths ? { ...n.columnWidths } : void 0,
            comments: n.comments ? n.comments.map((s) => ({ ...s })) : void 0,
            frozenPane: n.frozenPane ? { ...n.frozenPane } : void 0,
            headers: n.headers ? [...n.headers] : void 0,
            headerStyle: n.headerStyle ? { ...n.headerStyle } : void 0,
            name: n.name,
            printArea: n.printArea,
            printTitles: n.printTitles ? { ...n.printTitles } : void 0,
            rangeStyles: n.rangeStyles
              ? n.rangeStyles.map((s) => ({
                  ...s,
                  patch: s.patch ? { ...s.patch } : void 0,
                }))
              : void 0,
            records: n.records ? n.records.map((s) => ({ ...s })) : void 0,
            rowHeights: n.rowHeights ? { ...n.rowHeights } : void 0,
            visibility: n.visibility,
          };
    Fn(o.name);
    let i = o.visibility ?? "visible";
    if ((Ii(i), r > 0 && t.some((s, l) => l < r && xl(Pg(s), o.name))))
      throw new p(`Sheet already exists: ${o.name}`);
    return { ...o, visibility: i };
  });
}
function Pg(e) {
  return typeof e == "string" ? e : e.name;
}
function Eg(e) {
  if (e < 1) return "A1";
  let t = e,
    n = "";
  for (; t > 0;) {
    let r = (t - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (t = Math.floor((t - 1) / 26)));
  }
  return `${n}1`;
}
Pt();
yc();
function Cc(e) {
  let t = [];
  for (let n of e) {
    let r = t[t.length - 1];
    if (
      r?.type === n.type &&
      r.sheetName === n.sheetName &&
      r.sheetKey === n.sheetKey &&
      "count" in r &&
      "count" in n &&
      Number.isSafeInteger(r.count) &&
      r.count > 0 &&
      Number.isSafeInteger(n.count) &&
      n.count > 0 &&
      Number.isSafeInteger(r.count + n.count)
    ) {
      let o = "rowNumber" in r ? r.rowNumber : r.columnNumber,
        i = "rowNumber" in n ? n.rowNumber : n.columnNumber,
        s = n.type === "insertRow" || n.type === "insertColumn";
      if (Number.isSafeInteger(o) && o > 0 && i === o + (s ? r.count : 0)) {
        r.count += n.count;
        continue;
      }
    }
    t.push({ ...n });
  }
  return t;
}
function Wg(e) {
  if (e === void 0) return "undefined";
  if (
    e === null ||
    typeof e == "number" ||
    typeof e == "boolean" ||
    typeof e == "bigint"
  )
    return String(e);
  if (typeof e == "string") return JSON.stringify(e);
  try {
    return JSON.stringify(e) ?? String(e);
  } catch {
    return String(e);
  }
}
function $g() {
  let e = globalThis.performance;
  return typeof e?.now != "function" ? null : Number(e.now().toFixed(2));
}
function Gi(e, t = {}) {
  let n = new Date(),
    r = Object.entries({
      time: n.toISOString(),
      epochMs: n.getTime(),
      perfNowMs: $g(),
      ...t,
    }).map(([o, i]) => `${o}=${Wg(i)}`);
  console.info(`[xlsx-editor][core] ${e} ${r.join(" ")}`);
}
function Ki(e, t) {
  return t && t.length > 0 ? [...t] : Object.keys(e ?? {});
}
function Xg(e, t) {
  let n = Jr(t.range),
    r = e?.range === n ? e.columns : [];
  return {
    range: n,
    columns: r,
    sortState: t.sort
      ? {
          range: n,
          conditions: [
            {
              columnNumber: t.sort.columnNumber,
              descending: t.sort.direction === "desc",
            },
          ],
        }
      : null,
  };
}
function kc(e, t) {
  let n = performance.now();
  (e.batch((r) => {
    for (let s of t.sheetEdits) {
      if (s.type === "addSheet") {
        (r.addSheet(s.sheetName), r.moveSheet(s.sheetName, s.targetIndex));
        continue;
      }
      if (s.type === "renameSheet") {
        r.renameSheet(s.sheetName, s.nextSheetName);
        continue;
      }
      s.type === "deleteSheet" && r.deleteSheet(s.sheetName);
    }
    let o = new Map(),
      i = (s) => {
        let l = o.get(s);
        if (l) return l;
        let a = r.getSheet(s);
        return (o.set(s, a), a);
      };
    for (let s of Cc(t.sheetEdits)) {
      if (s.type === "insertRow") {
        i(s.sheetName).insertRow(s.rowNumber, s.count);
        continue;
      }
      if (s.type === "deleteRow") {
        i(s.sheetName).deleteRow(s.rowNumber, s.count);
        continue;
      }
      if (s.type === "insertColumn") {
        i(s.sheetName).insertColumn(s.columnNumber, s.count);
        continue;
      }
      s.type === "deleteColumn" &&
        i(s.sheetName).deleteColumn(s.columnNumber, s.count);
    }
    for (let s of t.cellEdits) {
      let l = i(s.sheetName),
        a = Re(s.rowNumber, s.columnNumber);
      l.cell(a).setValue(s.value);
    }
    for (let s of t.commentEdits ?? []) {
      let l = i(s.sheetName),
        a = Re(s.rowNumber, s.columnNumber);
      if (s.text === null) {
        l.removeComment(a);
        continue;
      }
      l.setComment(a, s.text, { author: s.author ?? void 0 });
    }
    for (let s of t.viewEdits ?? []) {
      let l = i(s.sheetName),
        a = performance.now(),
        u = Ki(s.cellAlignments, s.dirtyCellAlignmentKeys),
        c = Ki(s.rowAlignments, s.dirtyRowAlignmentKeys),
        f = Ki(s.columnAlignments, s.dirtyColumnAlignmentKeys);
      (Gi("writeWorkbookEdits:viewEdit:start", {
        sheetName: s.sheetName,
        columnWidthCount: s.columnWidths?.length ?? 0,
        rowHeightCount: Object.keys(s.rowHeights ?? {}).length,
        cellAlignmentCount: Object.keys(s.cellAlignments ?? {}).length,
        rowAlignmentCount: Object.keys(s.rowAlignments ?? {}).length,
        columnAlignmentCount: Object.keys(s.columnAlignments ?? {}).length,
        dirtyCellAlignmentKeyCount: s.dirtyCellAlignmentKeys?.length ?? 0,
        dirtyRowAlignmentKeyCount: s.dirtyRowAlignmentKeys?.length ?? 0,
        dirtyColumnAlignmentKeyCount: s.dirtyColumnAlignmentKeys?.length ?? 0,
        appliedCellAlignmentKeyCount: u.length,
        appliedRowAlignmentKeyCount: c.length,
        appliedColumnAlignmentKeyCount: f.length,
      }),
        s.autoFilter === null
          ? l.removeAutoFilter()
          : s.autoFilter &&
            l.setAutoFilterDefinition(
              Xg(l.getAutoFilterDefinition(), s.autoFilter),
            ),
        !s.freezePane ||
        (s.freezePane.columnCount === 0 && s.freezePane.rowCount === 0)
          ? l.unfreezePane()
          : l.freezePane(s.freezePane.columnCount, s.freezePane.rowCount));
      for (let d = 0; d < (s.columnWidths?.length ?? 0); d += 1)
        l.setColumnWidth(d + 1, s.columnWidths?.[d] ?? null);
      for (let [d, m] of Object.entries(s.rowHeights ?? {}))
        l.setRowHeight(Number(d), m ?? null);
      for (let d of f) {
        let m = s.columnAlignments?.[d] ?? null,
          h = Number(d);
        Number.isInteger(h) &&
          l.setColumnStyle(Number(d), {
            applyAlignment: m ? !0 : null,
            alignment: m,
          });
      }
      for (let d of c) {
        let m = s.rowAlignments?.[d] ?? null,
          h = Number(d);
        Number.isInteger(h) &&
          l.setRowStyle(h, { applyAlignment: m ? !0 : null, alignment: m });
      }
      for (let d of u) {
        let m = s.cellAlignments?.[d] ?? null,
          [h, g] = d.split(":"),
          S = Number(h),
          w = Number(g);
        !Number.isInteger(S) || !Number.isInteger(w) || l.setAlignment(S, w, m);
      }
      Gi("writeWorkbookEdits:viewEdit:done", {
        sheetName: s.sheetName,
        durationMs: Number((performance.now() - a).toFixed(2)),
        appliedCellAlignmentKeyCount: u.length,
        appliedRowAlignmentKeyCount: c.length,
        appliedColumnAlignmentKeyCount: f.length,
      });
    }
  }),
    Gi("writeWorkbookEdits:applied", {
      durationMs: Number((performance.now() - n).toFixed(2)),
    }));
}
var Ac = require("node:crypto");
Pt();
function vc(e) {
  if (Object.is(e, -0)) return "0";
  let t = Number(e.toPrecision(15));
  return Object.is(t, -0) ? "0" : String(t);
}
function Vg(e) {
  let t = [],
    n = "",
    r = !1;
  for (let o = 0; o < e.length; o += 1) {
    let i = e[o];
    if (i === '"') {
      ((r = !r), (n += i));
      continue;
    }
    if (i === "\\" && o + 1 < e.length) {
      ((n += i), (n += e[o + 1]), (o += 1));
      continue;
    }
    if (i === ";" && !r) {
      (t.push(n), (n = ""));
      continue;
    }
    n += i;
  }
  return (t.push(n), t);
}
function zg(e) {
  let t = e.match(/^\[\$([^\]-]+)(?:-[^\]]+)?\]$/);
  return t ? (t[1] ?? null) : null;
}
function Lg(e) {
  let t = "",
    n = !1;
  for (let r = 0; r < e.length; r += 1) {
    let o = e[r];
    if (o === '"') {
      let i = "";
      for (r += 1; r < e.length && e[r] !== '"';) ((i += e[r]), (r += 1));
      t += i;
      continue;
    }
    if (o === "\\") {
      r + 1 < e.length && ((t += e[r + 1]), (r += 1));
      continue;
    }
    if (o === "_") {
      r += 1;
      continue;
    }
    if (o === "*") {
      r += 1;
      continue;
    }
    if (o === "[") {
      let i = e.indexOf("]", r);
      if (i === -1) {
        n = !0;
        break;
      }
      let s = e.slice(r, i + 1),
        l = zg(s);
      if (l !== null) {
        ((t += l), (r = i));
        continue;
      }
      if (/^\[(<=|>=|<>|=|<|>).+\]$/i.test(s) || /^\[[hms]+\]$/i.test(s)) {
        n = !0;
        break;
      }
      r = i;
      continue;
    }
    t += o;
  }
  return { sanitizedSection: t, unsupported: n };
}
function Og(e, t) {
  if (!t) return null;
  let n = t.trim();
  if (!n || /^general$/i.test(n)) return null;
  let r = Vg(n);
  return r.length === 0
    ? null
    : e > 0
      ? { section: r[0] ?? "", implicitNegative: !1 }
      : e < 0
        ? { section: r[1] ?? r[0] ?? "", implicitNegative: r[1] === void 0 }
        : { section: r[2] ?? r[0] ?? "", implicitNegative: !1 };
}
function Bg(e) {
  let t = e.replace(/E[+-]0+/gi, "");
  return /@/.test(t) || /[ymdhsa]/i.test(t) || /[#0?]+\/[#0?]+/.test(t);
}
function Ug(e, t) {
  let n = t.match(/^(.*?)([0#?]+(?:\.[0#?]+)?)E([+-])([0#?]+)(.*)$/i);
  if (!n) return null;
  let r = n[1] ?? "",
    o = n[2] ?? "",
    i = n[3] ?? "+",
    s = n[4] ?? "",
    l = n[5] ?? "",
    a = o.split(".")[1] ?? "",
    u = Math.min(a.replaceAll("#", "").replaceAll("?", "").length, 15),
    c = Math.min(a.length, 15),
    f = Number(e.toPrecision(15)),
    [d, m] = f.toExponential(c).split("e");
  if (!d || !m) return null;
  let h = d;
  if (c > u && h.includes(".")) {
    let [y, x = ""] = h.split("."),
      k = x;
    for (; k.length > u && k.endsWith("0");) k = k.slice(0, -1);
    h = k ? `${y}.${k}` : y;
  }
  let g = Number(m),
    S = String(Math.abs(g)).padStart(s.length, "0"),
    w = g < 0 ? "-" : i === "+" ? "+" : "";
  return `${r}${h.toUpperCase()}E${w}${S}${l}`;
}
function Hg(e, t) {
  let { sanitizedSection: n, unsupported: r } = Lg(t);
  if (r || !n.trim() || Bg(n)) return null;
  let o = n.search(/[0#?]/);
  if (o === -1) return n;
  let i = Math.max(n.lastIndexOf("0"), n.lastIndexOf("#"), n.lastIndexOf("?"));
  if (i < o) return null;
  let s = n.slice(0, o),
    l = n.slice(o, i + 1),
    a = n.slice(i + 1);
  if (/E[+-][0#?]+/i.test(l)) return Ug(e, `${s}${l}${a}`);
  let u = (s + l + a).match(/%/g)?.length ?? 0,
    c = 100 ** u;
  ((s = s.replaceAll("%", "")),
    (l = l.replaceAll("%", "")),
    (a = a.replaceAll("%", "") + "%".repeat(u)));
  let f = l.indexOf("."),
    d = f === -1 ? l : l.slice(0, f),
    m = f === -1 ? "" : l.slice(f + 1),
    h = d.match(/,+$/),
    g = h ? h[0].length : 0,
    S = d.replace(/,+$/, "").replaceAll(",", ""),
    w = Math.max(1, S.match(/0/g)?.length ?? 0),
    y = Math.min(m.replaceAll("#", "").replaceAll("?", "").length, 15),
    x = Math.min(m.length, 15),
    k = (Number(e.toPrecision(15)) * c) / 1e3 ** g,
    N = new Intl.NumberFormat("en-US", {
      minimumIntegerDigits: w,
      minimumFractionDigits: y,
      maximumFractionDigits: x,
      useGrouping: d.includes(","),
    });
  return `${s}${N.format(k)}${a}`;
}
function eo({ rawValue: e, displayValue: t, numberFormatCode: n }) {
  if (e === null) return t;
  if (typeof e != "number" || !Number.isFinite(e)) return t ?? String(e);
  let r = Og(e, n);
  if (!r) return vc(e);
  let o = Hg(Math.abs(e), r.section);
  return o === null
    ? (t ?? vc(e))
    : e < 0 && r.implicitNegative
      ? o.startsWith("-") || o.startsWith("(")
        ? o
        : `-${o}`
      : o;
}
Pt();
function _g(e) {
  return { author: e.author ?? null, text: e.text };
}
function jg(e) {
  let t = new Map();
  for (let n of e) {
    let r = Xn(n.address);
    r && t.set(Te(r.rowNumber, r.columnNumber), _g(n));
  }
  return t;
}
function qg(e) {
  if (!e) return null;
  let t = Qr(e.range);
  if (!t) return null;
  let n = e.sortState?.conditions[0] ?? null;
  return {
    range: t,
    sort: n
      ? {
          columnNumber: n.columnNumber,
          direction: n.descending ? "desc" : "asc",
        }
      : null,
  };
}
function Gg(e) {
  let t = [];
  for (let [n, r] of Object.entries(e).sort(
    ([o], [i]) => (en(o) ?? 0) - (en(i) ?? 0),
  )) {
    let o = en(n);
    if (o) {
      for (; t.length < o - 1;) t.push(null);
      t.push(r);
    }
  }
  return t;
}
function Kg(e) {
  let t = Object.fromEntries(
    Object.entries(e).sort(([n], [r]) => Number(n) - Number(r)),
  );
  return Object.keys(t).length > 0 ? t : void 0;
}
function Zg(e) {
  let t = {};
  for (let n of Object.keys(e).sort((r, o) => r.localeCompare(o))) t[n] = e[n];
  return t;
}
function Yg(e) {
  return Object.fromEntries(
    Object.entries(e).sort(([t], [n]) => Number(t) - Number(n)),
  );
}
function Qg(e) {
  return Object.fromEntries(
    Object.entries(e).sort(([t], [n]) => Number(t) - Number(n)),
  );
}
function Rc(e, t, n, r) {
  let o = {},
    i = jg(t.comments),
    s = {},
    l = {},
    a = {},
    u = new Map();
  for (let c of Object.keys(t.cellAlignments)) {
    let f = Xn(c);
    if (!f) continue;
    let d = Te(f.rowNumber, f.columnNumber);
    s[d] = { ...t.cellAlignments[c] };
  }
  for (let [c, f] of Object.entries(t.rowAlignments)) l[c] = { ...f };
  for (let [c, f] of Object.entries(t.columnAlignments)) {
    let d = en(c);
    d && (a[String(d)] = { ...f });
  }
  for (let c of t.cells) {
    let f = Te(c.rowNumber, c.columnNumber);
    c.styleId !== null && !u.has(c.styleId) && u.set(c.styleId, r(c.styleId));
    let d = c.styleId === null ? null : u.get(c.styleId),
      m = eo({
        rawValue: c.value,
        displayValue: c.displayValue,
        numberFormatCode: d,
      });
    o[f] = {
      key: f,
      rowNumber: c.rowNumber,
      columnNumber: c.columnNumber,
      address: c.address ?? Re(c.rowNumber, c.columnNumber),
      displayValue: m ?? "",
      formula: c.formula,
      styleId: c.styleId,
    };
    let h = i.get(f);
    h && (o[f].comment = h);
  }
  for (let [c, f] of i) {
    if (o[c]) continue;
    let [d, m] = c.split(":"),
      h = Number(d),
      g = Number(m);
    !Number.isInteger(h) ||
      !Number.isInteger(g) ||
      (o[c] = {
        key: c,
        rowNumber: h,
        columnNumber: g,
        address: Re(h, g),
        displayValue: "",
        formula: null,
        styleId: null,
        comment: f,
      });
  }
  return {
    name: e,
    rowCount: t.rowCount,
    columnCount: t.columnCount,
    visibility: n,
    mergedRanges: [...t.mergedRanges].sort((c, f) => c.localeCompare(f)),
    columnWidths: Gg(t.columnWidths),
    rowHeights: Kg(t.rowHeights),
    cellAlignments: Zg(s),
    rowAlignments: Yg(l),
    columnAlignments: Qg(a),
    freezePane: t.freezePane ? { ...t.freezePane } : null,
    autoFilter: qg(t.autoFilter),
    cells: o,
    signature: "",
  };
}
function Jg(e) {
  return e ? [e.columnCount, e.rowCount, e.activePane ?? ""].join(":") : null;
}
function eb(e) {
  let t = (0, Ac.createHash)("sha1"),
    n = Object.values(e.cells)
      .filter((s) => xc(s.displayValue, s.formula))
      .sort((s, l) => s.key.localeCompare(l.key)),
    r = n.reduce((s, l) => Math.max(s, l.rowNumber), 0),
    o = n.reduce((s, l) => Math.max(s, l.columnNumber), 0);
  (t.update(`${r}:${o}
`),
    t.update(`visibility:${e.visibility}
`));
  for (let s of e.mergedRanges)
    t.update(`merge:${s}
`);
  let i = Jg(e.freezePane);
  (i &&
    t.update(`freeze:${i}
`),
    e.autoFilter &&
      (t.update(`autoFilter:${e.autoFilter.range.startRow}:${e.autoFilter.range.endRow}:${e.autoFilter.range.startColumn}:${e.autoFilter.range.endColumn}
`),
      e.autoFilter.sort &&
        t.update(`autoFilterSort:${e.autoFilter.sort.columnNumber}:${e.autoFilter.sort.direction}
`)));
  for (let s of n)
    t.update(`${s.address}\0${mt(s.displayValue)}\0${mt(s.formula ?? "")}
`);
  return t.digest("hex");
}
var tb = 1048576,
  nb = 16384;
function Ic(e, t) {
  let n = e.readSheetWindow(t, {
      startRow: 1,
      endRow: tb,
      startColumn: 1,
      endColumn: nb,
    }),
    r = Rc(t, n, e.getSheetVisibility(t), (o) => {
      let i = e.getStyle(o);
      return i === null ? null : (e.getNumberFormat(i.numFmtId)?.code ?? null);
    });
  return ((r.signature = eb(r)), r);
}
function rb(e, t) {
  let n = e.getSheetNames().map((r) => Ic(e, r));
  return Nc(e, t, n);
}
var Tc = new WeakMap();
function to(e, t) {
  if (!e.getSheetReadVersion) return rb(e, t);
  let n = Tc.get(e),
    r = new Map(),
    o = e.getSheetNames().map((s) => {
      let l = e.getSheetReadVersion(s),
        a = n?.get(s),
        u = a?.version === l ? a.sheet : Ic(e, s);
      return (r.set(s, { version: l, sheet: u }), u);
    }),
    i = Nc(e, t, o);
  return (Tc.set(e, r), i);
}
function Nc(e, t, n) {
  let r = e
    .getDefinedNames()
    .map((o) => ({
      name: o.name,
      scope: o.scope ?? null,
      value: o.value,
      hidden: o.hidden,
    }))
    .sort((o, i) => {
      let s = (o.scope ?? "").localeCompare(i.scope ?? "");
      if (s !== 0) return s;
      let l = o.name.localeCompare(i.name);
      if (l !== 0) return l;
      let a = o.value.localeCompare(i.value);
      return a !== 0 ? a : Number(o.hidden) - Number(i.hidden);
    });
  return { ...t, definedNames: r, sheets: n };
}
var uo = require("node:fs/promises"),
  Ff = Xt(require("node:path"), 1);
zn();
Pt();
function Zi(e, t, n) {
  if (e.length === 0) return t.map((a) => ({ left: null, right: a }));
  if (t.length === 0) return e.map((a) => ({ left: a, right: null }));
  let r = Array.from({ length: e.length + 1 }, () =>
      Array(t.length + 1).fill(0),
    ),
    o = Array.from({ length: e.length + 1 }, () =>
      Array(t.length + 1).fill(null),
    );
  for (let a = 1; a <= e.length; a += 1)
    ((r[a][0] = r[a - 1][0] + n.getGapCost(e[a - 1])), (o[a][0] = "delete"));
  for (let a = 1; a <= t.length; a += 1)
    ((r[0][a] = r[0][a - 1] + n.getGapCost(t[a - 1])), (o[0][a] = "insert"));
  for (let a = 1; a <= e.length; a += 1)
    for (let u = 1; u <= t.length; u += 1) {
      let c = r[a - 1][u - 1] + n.getPairCost(e[a - 1], t[u - 1]),
        f = r[a - 1][u] + n.getGapCost(e[a - 1]),
        d = r[a][u - 1] + n.getGapCost(t[u - 1]);
      if (c < f && c < d) {
        ((r[a][u] = c), (o[a][u] = "pair"));
        continue;
      }
      if (f <= d) {
        ((r[a][u] = f), (o[a][u] = "delete"));
        continue;
      }
      ((r[a][u] = d), (o[a][u] = "insert"));
    }
  let i = [],
    s = e.length,
    l = t.length;
  for (; s > 0 || l > 0;) {
    let a = o[s][l];
    if (a === "pair") {
      (i.push({ left: e[s - 1], right: t[l - 1] }), (s -= 1), (l -= 1));
      continue;
    }
    if (a === "delete") {
      (i.push({ left: e[s - 1], right: null }), (s -= 1));
      continue;
    }
    (i.push({ left: null, right: t[l - 1] }), (l -= 1));
  }
  return i.reverse();
}
function Mc(e) {
  return [...e].sort((t, n) => t.localeCompare(n));
}
function Fc(e) {
  return [e.scope ?? "", e.name, e.value, e.hidden ? "1" : "0"].join("\0");
}
function Et(e) {
  return e == null ? null : mt(e);
}
function Dc(e) {
  return e ? [e.columnCount, e.rowCount, e.activePane ?? ""].join(":") : null;
}
function Xc(e) {
  return { compareFormula: e?.compareFormula ?? !1 };
}
function Ln(e, t, n) {
  return (
    (n.compareFormula && t !== null && t !== void 0) || (e != null && e !== "")
  );
}
function nn(e, t) {
  return t.compareFormula ? Et(e) : null;
}
function Vc(e, t, n) {
  return `${t}\0${Et(e.displayValue) ?? ""}\0${nn(e.formula, n) ?? ""}`;
}
function Pc(e, t) {
  let n = Object.values(e.cells)
      .filter((i) => Ln(i.displayValue, i.formula, t))
      .sort((i, s) => i.key.localeCompare(s.key)),
    r = n.reduce((i, s) => Math.max(i, s.rowNumber), 0),
    o = n.reduce((i, s) => Math.max(i, s.columnNumber), 0);
  return [
    `${r}:${o}`,
    ...n.map(
      (i) =>
        `${i.address}\0${Et(i.displayValue) ?? ""}\0${nn(i.formula, t) ?? ""}`,
    ),
  ].filter((i) => i !== null).join(`
`);
}
function ob(e, t) {
  if (!e || !t || e.mergedRanges.length !== t.mergedRanges.length) return !1;
  let n = Mc(e.mergedRanges),
    r = Mc(t.mergedRanges);
  return n.every((o, i) => o === r[i]);
}
function ib(e, t) {
  return Dc(e?.freezePane) === Dc(t?.freezePane);
}
function sb(e, t) {
  return !e || !t ? !1 : e.visibility === t.visibility;
}
function lb(e, t) {
  if (e.definedNames.length !== t.definedNames.length) return !1;
  let n = e.definedNames.map(Fc).sort(),
    r = t.definedNames.map(Fc).sort();
  return n.every((o, i) => o === r[i]);
}
function Ji(e, t, n) {
  return (
    e && !Ln(e.displayValue, e.formula, n) && (e = void 0),
    t && !Ln(t.displayValue, t.formula, n) && (t = void 0),
    !e && !t
      ? !0
      : !e || !t
        ? !1
        : Et(e.displayValue) === Et(t.displayValue) &&
          nn(e.formula, n) === nn(t.formula, n)
  );
}
function ab(e, t, n) {
  return `${e}:${t ?? "-"}:${n ?? "-"}`;
}
function Ec(e, t) {
  if (!e || e.rowCount <= 0) return [];
  let n = new Map(),
    r = 0;
  for (let i of Object.values(e.cells)) {
    if (!Ln(i.displayValue, i.formula, t)) continue;
    let s = n.get(i.rowNumber) ?? [];
    (s.push(i), n.set(i.rowNumber, s), (r = Math.max(r, i.rowNumber)));
  }
  if (r <= 0) return [];
  let o = [];
  for (let i = 1; i <= r; i += 1) {
    let s = (n.get(i) ?? []).sort((u, c) => u.columnNumber - c.columnNumber),
      l = new Map(s.map((u) => [u.columnNumber, u])),
      a = s.map((u) => Vc(u, u.columnNumber, t)).join(`
`);
    o.push({
      rowNumber: i,
      signature: a,
      nonEmptyCellCount: s.length,
      cellsByColumn: l,
    });
  }
  return o;
}
function Wc(e, t, n) {
  if (!e || e.columnCount <= 0) return [];
  let r = new Map(),
    o = 0;
  for (let s of Object.values(e.cells)) {
    if (!Ln(s.displayValue, s.formula, n)) continue;
    let l = r.get(s.columnNumber) ?? [];
    (l.push(s), r.set(s.columnNumber, l), (o = Math.max(o, s.columnNumber)));
  }
  if (o <= 0) return [];
  let i = [];
  for (let s = 1; s <= o; s += 1) {
    let l = (r.get(s) ?? []).sort((c, f) => {
        let d = t.get(c.rowNumber) ?? c.rowNumber,
          m = t.get(f.rowNumber) ?? f.rowNumber;
        return d - m;
      }),
      a = new Map(l.map((c) => [t.get(c.rowNumber) ?? c.rowNumber, c])),
      u = l.map((c) => {
        let f = t.get(c.rowNumber) ?? c.rowNumber;
        return Vc(c, f, n);
      }).join(`
`);
    i.push({
      columnNumber: s,
      signature: u,
      nonEmptyCellCount: l.length,
      cellsByRow: a,
    });
  }
  return i;
}
function zc(e, t) {
  let n = e.length + t.length,
    r = n + 1,
    o = new Array(r * 2 + 1).fill(0),
    i = [];
  for (let s = 0; s <= n; s += 1) {
    let l = [...o];
    for (let a = -s; a <= s; a += 2) {
      let u;
      a === -s || (a !== s && o[r + a - 1] < o[r + a + 1])
        ? (u = o[r + a + 1])
        : (u = o[r + a - 1] + 1);
      let c = u - a;
      for (; u < e.length && c < t.length && e[u] === t[c];)
        ((u += 1), (c += 1));
      if (((l[r + a] = u), u >= e.length && c >= t.length))
        return (i.push(l), fb(i, e.length, t.length));
    }
    (i.push(l), (o = l));
  }
  return [];
}
function ub(e, t) {
  return zc(
    e.map((n) => n.signature),
    t.map((n) => n.signature),
  );
}
function cb(e, t) {
  return zc(
    e.map((n) => n.signature),
    t.map((n) => n.signature),
  );
}
function fb(e, t, n) {
  let r = t + n + 1,
    o = [],
    i = t,
    s = n;
  for (let l = e.length - 1; l > 0; l -= 1) {
    let a = e[l - 1],
      u = i - s,
      c;
    u === -l || (u !== l && a[r + u - 1] < a[r + u + 1])
      ? (c = u + 1)
      : (c = u - 1);
    let f = a[r + c] ?? 0,
      d = f - c;
    for (; i > f && s > d;)
      (o.push({ type: "equal", leftIndex: i - 1, rightIndex: s - 1 }),
        (i -= 1),
        (s -= 1));
    i === f
      ? (o.push({ type: "insert", rightIndex: s - 1 }), (s -= 1))
      : (o.push({ type: "delete", leftIndex: i - 1 }), (i -= 1));
  }
  for (; i > 0 && s > 0;)
    (o.push({ type: "equal", leftIndex: i - 1, rightIndex: s - 1 }),
      (i -= 1),
      (s -= 1));
  for (; i > 0;) (o.push({ type: "delete", leftIndex: i - 1 }), (i -= 1));
  for (; s > 0;) (o.push({ type: "insert", rightIndex: s - 1 }), (s -= 1));
  return o.reverse();
}
function Yi(e) {
  return Math.max(2, e.nonEmptyCellCount * 2);
}
function Lc(e, t, n) {
  let r = Et(e.displayValue)?.trim() ?? "",
    o = Et(t.displayValue)?.trim() ?? "",
    i = nn(e.formula, n)?.trim() ?? "",
    s = nn(t.formula, n)?.trim() ?? "";
  return (r.length > 0 && o.length > 0 && (r.includes(o) || o.includes(r))) ||
    (i.length > 0 && s.length > 0 && (i.includes(s) || s.includes(i)))
    ? 1
    : 2;
}
function db(e, t, n) {
  if (e.signature === t.signature) return 0;
  let r = new Set([...e.cellsByColumn.keys(), ...t.cellsByColumn.keys()]),
    o = 0,
    i = 1;
  for (let s of r) {
    let l = e.cellsByColumn.get(s),
      a = t.cellsByColumn.get(s);
    (l && a && (o += 1), !Ji(l, a, n) && (i += l && a ? Lc(l, a, n) : 3));
  }
  return o === 0 && e.nonEmptyCellCount > 0 && t.nonEmptyCellCount > 0
    ? Yi(e) + Yi(t) + 1
    : i;
}
function mb(e, t, n) {
  return Zi(e, t, { getGapCost: Yi, getPairCost: (r, o) => db(r, o, n) });
}
function hb(e, t, n) {
  let r = Ec(e, n),
    o = Ec(t, n);
  if (r.length === 0) return o.map((c) => ({ left: null, right: c }));
  if (o.length === 0) return r.map((c) => ({ left: c, right: null }));
  let i = ub(r, o),
    s = [],
    l = [],
    a = [],
    u = () => {
      (l.length === 0 && a.length === 0) ||
        (s.push(...mb(l, a, n)), (l = []), (a = []));
    };
  for (let c of i) {
    if (c.type === "equal") {
      (u(),
        s.push({
          left: r[c.leftIndex] ?? null,
          right: o[c.rightIndex] ?? null,
        }));
      continue;
    }
    if (c.type === "delete") {
      l.push(r[c.leftIndex]);
      continue;
    }
    a.push(o[c.rightIndex]);
  }
  return (u(), s);
}
function Qi(e) {
  return Math.max(2, e.nonEmptyCellCount * 2);
}
function pb(e) {
  return e <= 16 ? 3 : e <= 64 ? 1 : 0.5;
}
function gb(e, t, n) {
  if (e.signature === t.signature) return 0;
  let r = new Set([...e.cellsByRow.keys(), ...t.cellsByRow.keys()]),
    o = 0,
    i = 1;
  for (let s of r) {
    let l = e.cellsByRow.get(s),
      a = t.cellsByRow.get(s);
    (l && a && (o += 1), !Ji(l, a, n) && (i += l && a ? Lc(l, a, n) : pb(s)));
  }
  return o === 0 && e.nonEmptyCellCount > 0 && t.nonEmptyCellCount > 0
    ? Qi(e) + Qi(t) + 1
    : i;
}
function bb(e, t, n) {
  return Zi(e, t, { getGapCost: Qi, getPairCost: (r, o) => gb(r, o, n) });
}
function $c(e, t) {
  let n = new Map();
  return (
    e.forEach((r, o) => {
      let i = t === "left" ? r.left?.rowNumber : r.right?.rowNumber;
      i != null && n.set(i, o + 1);
    }),
    n
  );
}
function Sb(e, t, n, r, o) {
  let i = Wc(e, n, o),
    s = Wc(t, r, o);
  if (i.length === 0) return s.map((d) => ({ left: null, right: d }));
  if (s.length === 0) return i.map((d) => ({ left: d, right: null }));
  let l = cb(i, s),
    a = [],
    u = [],
    c = [],
    f = () => {
      (u.length === 0 && c.length === 0) ||
        (a.push(...bb(u, c, o)), (u = []), (c = []));
    };
  for (let d of l) {
    if (d.type === "equal") {
      (f(),
        a.push({
          left: i[d.leftIndex] ?? null,
          right: s[d.rightIndex] ?? null,
        }));
      continue;
    }
    if (d.type === "delete") {
      u.push(i[d.leftIndex]);
      continue;
    }
    c.push(s[d.rightIndex]);
  }
  return (f(), a);
}
function ro(e, t, n, r, o = {}) {
  let i = performance.now(),
    s = hb(t, n, r),
    l = $c(s, "left"),
    a = $c(s, "right"),
    u = Sb(t, n, l, a, r),
    c = [],
    f = u.map((y, x) => ({
      columnNumber: x + 1,
      leftColumnNumber: y.left?.columnNumber ?? null,
      rightColumnNumber: y.right?.columnNumber ?? null,
    })),
    d = performance.now(),
    m = new Set(),
    h = [],
    g = new Map(),
    S = new Map();
  (f.forEach((y) => {
    (y.leftColumnNumber !== null && g.set(y.leftColumnNumber, y.columnNumber),
      y.rightColumnNumber !== null &&
        S.set(y.rightColumnNumber, y.columnNumber));
  }),
    s.forEach((y, x) => {
      let k = x + 1;
      c.push({
        rowNumber: k,
        leftRowNumber: y.left?.rowNumber ?? null,
        rightRowNumber: y.right?.rowNumber ?? null,
      });
      let N = new Set();
      for (let F of y.left?.cellsByColumn.keys() ?? []) {
        let P = g.get(F) ?? null;
        P !== null && N.add(P);
      }
      for (let F of y.right?.cellsByColumn.keys() ?? []) {
        let P = S.get(F) ?? null;
        P !== null && N.add(P);
      }
      let W = y.left === null || y.right === null,
        X = [...N].sort((F, P) => F - P);
      for (let F of X) {
        let P = f[F - 1],
          ne =
            P?.leftColumnNumber !== null
              ? y.left?.cellsByColumn.get(P.leftColumnNumber)
              : void 0,
          E =
            P?.rightColumnNumber !== null
              ? y.right?.cellsByColumn.get(P.rightColumnNumber)
              : void 0;
        Ji(ne, E, r) ||
          ((W = !0),
          h.push({
            key: Te(k, F),
            rowNumber: k,
            columnNumber: F,
            address: Re(k, F),
            diffIndex: -1,
          }));
      }
      W && m.add(k);
    }),
    h.sort((y, x) =>
      y.rowNumber !== x.rowNumber
        ? y.rowNumber - x.rowNumber
        : y.columnNumber - x.columnNumber,
    ),
    h.forEach((y, x) => {
      y.diffIndex = x;
    }));
  let w = performance.now();
  return (
    o.buildTimings &&
      ((o.buildTimings.buildAlignmentMs += d - i),
      (o.buildTimings.buildSheetModelMs += w - d)),
    {
      key: ab(e, t?.name ?? null, n?.name ?? null),
      kind: e,
      leftSheet: t,
      rightSheet: n,
      leftSheetName: t?.name ?? null,
      rightSheetName: n?.name ?? null,
      rowCount: c.length,
      columnCount: f.length,
      alignedRows: c,
      alignedColumns: f,
      diffRows: [...m].sort((y, x) => y - x),
      diffCells: h,
      diffCellCount: h.length,
      mergedRangesChanged: !ob(t, n),
      freezePaneChanged: !ib(t, n),
      visibilityChanged: !sb(t, n),
      sheetOrderChanged: o.sheetOrderChanged ?? !1,
    }
  );
}
function es(e, t, n, r = {}) {
  return ro("matched", e, t, Xc(n), r);
}
function ts(e, t, n) {
  let r = Xc(n),
    o = new Map(t.sheets.map((h, g) => [h.name, { sheet: h, index: g }])),
    i = new Set(),
    s = [],
    l = [];
  for (let [h, g] of e.sheets.entries()) {
    let S = o.get(g.name);
    if (S) {
      (s.push(es(g, S.sheet, n, { sheetOrderChanged: h !== S.index })),
        i.add(S.sheet.name));
      continue;
    }
    l.push({ sheet: g, index: h });
  }
  let a = t.sheets
      .map((h, g) => ({ sheet: h, index: g }))
      .filter(({ sheet: h }) => !i.has(h.name)),
    u = new Map();
  for (let h of a) {
    let g = Pc(h.sheet, r),
      S = u.get(g) ?? [];
    (S.push(h), u.set(g, S));
  }
  let c = [],
    f = new Set();
  for (let h of l) {
    let g = Pc(h.sheet, r),
      w = u.get(g)?.shift();
    if (w) {
      (s.push(
        ro("renamed", h.sheet, w.sheet, r, {
          sheetOrderChanged: h.index !== w.index,
        }),
      ),
        f.add(w.sheet.name));
      continue;
    }
    c.push(h);
  }
  for (let h of c) s.push(ro("removed", h.sheet, null, r));
  for (let h of a) f.has(h.sheet.name) || s.push(ro("added", null, h.sheet, r));
  let d = s.filter((h) => h.diffRows.length > 0 || h.diffCellCount > 0),
    m = !lb(e, t);
  return {
    left: e,
    right: t,
    sheets: s,
    definedNamesChanged: m,
    totalDiffSheets: d.length,
    totalDiffRows: d.reduce((h, g) => h + g.diffRows.length, 0),
    totalDiffCells: d.reduce((h, g) => h + g.diffCellCount, 0),
  };
}
Pt();
kf();
function vf(e) {
  if (e)
    return [
      { label: e.label, value: e.value, titleValue: e.titleValue },
      ...(e.extraFacts ?? []).map((t) => ({
        label: t.label,
        value: t.value,
        titleValue: t.titleValue,
      })),
    ];
}
async function Rf(e) {
  if (typeof e == "string") {
    let [a, u] = await Promise.all([Ce.open(e), (0, uo.stat)(e)]);
    return {
      workbook: a,
      metadata: {
        filePath: e,
        fileName: Ff.basename(e),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: !1,
      },
    };
  }
  if (e.scheme === "file") {
    let [a, u] = await Promise.all([Ce.open(e.fsPath), (0, uo.stat)(e.fsPath)]);
    return {
      workbook: a,
      metadata: {
        filePath: cs(e),
        fileName: us(e),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: ao(e),
      },
    };
  }
  let t = us(e),
    n = cs(e),
    r = await xf(e),
    o = e.scheme === "git" ? decodeURIComponent(e.path) : void 0,
    i = o ? await (0, uo.stat)(o).catch(() => {}) : void 0,
    s = i ? void 0 : (wf(e) ?? `${e.scheme.toUpperCase()} resource`);
  if (yf(e))
    return {
      workbook: Ce.create("Sheet1"),
      metadata: {
        filePath: n,
        fileName: t,
        fileSize: 0,
        modifiedTime: new Date(0).toISOString(),
        modifiedTimeLabel: s,
        detailLabel: r?.label,
        detailValue: r?.value,
        detailFacts: vf(r),
        titleDetail: r?.titleValue,
        isReadonly: ao(e),
      },
    };
  let l = (await Cf(e)) ?? (await tn.fs.readFile(e));
  return {
    workbook: Ce.fromUint8Array(l),
    metadata: {
      filePath: n,
      fileName: t,
      fileSize: l.byteLength,
      modifiedTime: i?.mtime.toISOString() ?? new Date().toISOString(),
      modifiedTimeLabel: s,
      detailLabel: r?.label,
      detailValue: r?.value,
      detailFacts: vf(r),
      titleDetail: r?.titleValue,
      isReadonly: ao(e),
    },
  };
}
function fs(e) {
  return e
    .map((t) => ({
      name: t.name,
      scope: t.scope ?? null,
      value: t.value,
      hidden: t.hidden,
    }))
    .sort((t, n) => {
      let r = (t.scope ?? "").localeCompare(n.scope ?? "");
      if (r !== 0) return r;
      let o = t.name.localeCompare(n.name);
      if (o !== 0) return o;
      let i = t.value.localeCompare(n.value);
      return i !== 0 ? i : Number(t.hidden) - Number(n.hidden);
    });
}
function Kb(e, t) {
  let n = fs(e),
    r = fs(t);
  return n.length !== r.length
    ? !1
    : n.every((o, i) => {
        let s = r[i];
        return (
          o.name === s.name &&
          o.scope === s.scope &&
          o.value === s.value &&
          o.hidden === s.hidden
        );
      });
}
function Tf(e, t, n) {
  return { ...e.metadata, definedNames: fs(t), sheets: n };
}
function Df(e, t) {
  return e.length !== t.length ? !1 : e.every((n, r) => n === t[r]);
}
function Af(e) {
  return e ? [e.columnCount, e.rowCount, e.activePane ?? ""].join(":") : null;
}
function Zb(e) {
  let t = Qr(e);
  return t ? Jr(t) : e.trim().toUpperCase().replaceAll("$", "");
}
function If(e) {
  return e.map((t) => Zb(t));
}
function Yb(e) {
  return (
    eo({ rawValue: e.value, displayValue: null, numberFormatCode: null }) ?? ""
  );
}
function Qb(e, t, n) {
  return {
    key: Te(e, t),
    rowNumber: e,
    columnNumber: t,
    address: Re(e, t),
    displayValue: n,
    formula: null,
    styleId: null,
  };
}
function co(e, t, n, r, o, i, s) {
  return {
    name: e,
    rowCount: n,
    columnCount: r,
    visibility: t,
    mergedRanges: o,
    columnWidths: [],
    rowHeights: {},
    cellAlignments: {},
    rowAlignments: {},
    columnAlignments: {},
    freezePane: i,
    autoFilter: null,
    cells: s,
    signature: `values-only:${e}:${n}:${r}`,
  };
}
function Jb(e) {
  return Array.from({ length: e }, (t, n) => {
    let r = n + 1;
    return { rowNumber: r, leftRowNumber: r, rightRowNumber: r };
  });
}
function eS(e) {
  return Array.from({ length: e }, (t, n) => {
    let r = n + 1;
    return { columnNumber: r, leftColumnNumber: r, rightColumnNumber: r };
  });
}
function Un(e, t) {
  return mt(e ?? "") === mt(t ?? "");
}
function Nf(e) {
  let t = [],
    n = {};
  for (let r of e) {
    let o = Te(r.rowNumber, r.columnNumber),
      i = Yb(r);
    i !== "" &&
      (t.push({
        key: o,
        rowNumber: r.rowNumber,
        columnNumber: r.columnNumber,
        address: r.address,
        displayValue: i,
      }),
      (n[o] = Qb(r.rowNumber, r.columnNumber, i)));
  }
  return { displayCells: t, cells: n };
}
function tS(e, t) {
  let n = e.rowNumber - t.rowNumber;
  return n !== 0 ? n : e.columnNumber - t.columnNumber;
}
function Hn(e, t) {
  return {
    key: e.key,
    rowNumber: e.rowNumber,
    columnNumber: e.columnNumber,
    address: e.address,
    diffIndex: t,
  };
}
function nS(e, t) {
  let n = new Set(),
    r = [],
    o = 0,
    i = 0,
    s = 0;
  for (; i < e.length || s < t.length;) {
    let l = e[i],
      a = t[s];
    if (l && a) {
      let u = tS(l, a);
      if (u === 0) {
        (Un(l.displayValue, a.displayValue) ||
          (n.add(l.rowNumber), (o += 1), r.push(Hn(l, o))),
          (i += 1),
          (s += 1));
        continue;
      }
      if (u < 0) {
        (Un(l.displayValue, void 0) ||
          (n.add(l.rowNumber), (o += 1), r.push(Hn(l, o))),
          (i += 1));
        continue;
      }
      (Un(void 0, a.displayValue) ||
        (n.add(a.rowNumber), (o += 1), r.push(Hn(a, o))),
        (s += 1));
      continue;
    }
    if (l) {
      (Un(l.displayValue, void 0) ||
        (n.add(l.rowNumber), (o += 1), r.push(Hn(l, o))),
        (i += 1));
      continue;
    }
    (a &&
      !Un(void 0, a.displayValue) &&
      (n.add(a.rowNumber), (o += 1), r.push(Hn(a, o))),
      (s += 1));
  }
  return {
    diffRows: [...n].sort((l, a) => l - a),
    diffCells: r,
    diffCellCount: r.length,
  };
}
function Mf() {
  return {
    sheetSetupMs: 0,
    structuralCheckMs: 0,
    valueWindowMs: 0,
    leftValueWindowMs: 0,
    rightValueWindowMs: 0,
    visibilityCheckMs: 0,
    mergedRangeCheckMs: 0,
    freezePaneCheckMs: 0,
    buildLeftSnapshotMs: 0,
    buildRightSnapshotMs: 0,
    compareMs: 0,
    buildAlignmentMs: 0,
    buildSheetModelMs: 0,
  };
}
function rS(e, t) {
  ((e.sheetSetupMs += t.sheetSetupMs),
    (e.structuralCheckMs += t.structuralCheckMs),
    (e.valueWindowMs += t.valueWindowMs),
    (e.leftValueWindowMs += t.leftValueWindowMs),
    (e.rightValueWindowMs += t.rightValueWindowMs),
    (e.visibilityCheckMs += t.visibilityCheckMs),
    (e.mergedRangeCheckMs += t.mergedRangeCheckMs),
    (e.freezePaneCheckMs += t.freezePaneCheckMs),
    (e.buildLeftSnapshotMs += t.buildLeftSnapshotMs),
    (e.buildRightSnapshotMs += t.buildRightSnapshotMs),
    (e.compareMs += t.compareMs),
    (e.buildAlignmentMs += t.buildAlignmentMs),
    (e.buildSheetModelMs += t.buildSheetModelMs));
}
function oS(e) {
  return {
    sheetSetupMs: Math.round(e.sheetSetupMs),
    structuralCheckMs: Math.round(e.structuralCheckMs),
    valueWindowMs: Math.round(e.valueWindowMs),
    leftValueWindowMs: Math.round(e.leftValueWindowMs),
    rightValueWindowMs: Math.round(e.rightValueWindowMs),
    visibilityCheckMs: Math.round(e.visibilityCheckMs),
    mergedRangeCheckMs: Math.round(e.mergedRangeCheckMs),
    freezePaneCheckMs: Math.round(e.freezePaneCheckMs),
    buildLeftSnapshotMs: Math.round(e.buildLeftSnapshotMs),
    buildRightSnapshotMs: Math.round(e.buildRightSnapshotMs),
    compareMs: Math.round(e.compareMs),
    buildAlignmentMs: Math.round(e.buildAlignmentMs),
    buildSheetModelMs: Math.round(e.buildSheetModelMs),
  };
}
function iS(e, t, n, r, o, i, s, l, a, u) {
  let c = performance.now(),
    f = nS(l.displayCells, a.displayCells);
  u.compareMs += performance.now() - c;
  let d = performance.now(),
    m = co(e, t, r, o, [...i], s ? { ...s } : null, l.cells),
    h = co(e, n, r, o, [...i], s ? { ...s } : null, a.cells),
    g = performance.now(),
    S = Jb(r),
    w = eS(o),
    y = performance.now(),
    k = {
      key: `matched:${e}:${e}`,
      kind: "matched",
      leftSheet: m,
      rightSheet: h,
      leftSheetName: e,
      rightSheetName: e,
      rowCount: r,
      columnCount: o,
      alignedRows: S,
      alignedColumns: w,
      diffRows: f.diffRows,
      diffCells: f.diffCells,
      diffCellCount: f.diffCellCount,
      mergedRangesChanged: !1,
      freezePaneChanged: !1,
      visibilityChanged: !1,
      sheetOrderChanged: !1,
    },
    N = performance.now();
  return (
    (u.buildAlignmentMs += y - g),
    (u.buildSheetModelMs += N - d - (y - g)),
    {
      sheetDiff: k,
      leftCellCount: Object.keys(l.cells).length,
      rightCellCount: Object.keys(a.cells).length,
    }
  );
}
function sS(e, t, n, r, o, i, s, l, a, u, c, f) {
  let d = co(e, t, r, o, [...l], a ? { ...a } : null, u.cells),
    m = co(e, n, i, s, [...l], a ? { ...a } : null, c.cells),
    h = { buildAlignmentMs: 0, buildSheetModelMs: 0 },
    g = performance.now(),
    S = es(d, m, { compareFormula: !1 }, { buildTimings: h }),
    w = performance.now();
  return (
    (f.compareMs += Math.max(
      0,
      w - g - h.buildAlignmentMs - h.buildSheetModelMs,
    )),
    (f.buildAlignmentMs += h.buildAlignmentMs),
    (f.buildSheetModelMs += h.buildSheetModelMs),
    {
      sheetDiff: S,
      leftCellCount: Object.keys(u.cells).length,
      rightCellCount: Object.keys(c.cells).length,
    }
  );
}
function lS(e, t, n, r, o, i) {
  let s = performance.now(),
    l = t.rowCount,
    a = t.columnCount,
    u = n.rowCount,
    c = n.columnCount,
    f = l === u && a === c,
    d = performance.now();
  if (r !== o) {
    let F = performance.now();
    return (
      (i.visibilityCheckMs += F - d),
      (i.structuralCheckMs += F - s),
      { fallbackReason: `visibility changed in sheet ${e}` }
    );
  }
  i.visibilityCheckMs += performance.now() - d;
  let m = performance.now(),
    h = If(t.getMergedRanges());
  if (!Df(h, If(n.getMergedRanges()))) {
    let F = performance.now();
    return (
      (i.mergedRangeCheckMs += F - m),
      (i.structuralCheckMs += F - s),
      { fallbackReason: `merged ranges changed in sheet ${e}` }
    );
  }
  i.mergedRangeCheckMs += performance.now() - m;
  let g = performance.now(),
    S = t.getFreezePane(),
    w = n.getFreezePane();
  if (Af(S) !== Af(w)) {
    let F = performance.now();
    return (
      (i.freezePaneCheckMs += F - g),
      (i.structuralCheckMs += F - s),
      { fallbackReason: `freeze pane changed in sheet ${e}` }
    );
  }
  let y = performance.now();
  ((i.freezePaneCheckMs += y - g), (i.structuralCheckMs += y - s));
  let x = performance.now(),
    k = Nf(t.iterCellEntries()),
    N = performance.now(),
    W = Nf(n.iterCellEntries()),
    X = performance.now();
  return (
    (i.leftValueWindowMs += N - x),
    (i.rightValueWindowMs += X - N),
    (i.valueWindowMs += X - x),
    (i.buildLeftSnapshotMs += N - x),
    (i.buildRightSnapshotMs += X - N),
    f
      ? iS(e, r, o, l, a, h, S, k, W, i)
      : sS(e, r, o, l, a, u, c, h, S, k, W, i)
  );
}
function aS(e) {
  return e.filter((n) => n.diffRows.length > 0 || n.diffCellCount > 0).length;
}
async function Pf(e, t, n, r) {
  if (n.compareFormula)
    return { kind: "fallback", reason: "formula comparison enabled" };
  let o = performance.now(),
    [i, s] = r ?? (await Promise.all([Rf(e), Rf(t)])),
    l = performance.now(),
    a = i.workbook.getManifest(),
    u = s.workbook.getManifest(),
    c = a.sheets,
    f = u.sheets,
    d = (F) => {
      let P = performance.now();
      return {
        kind: "fallback",
        reason: F,
        timings: {
          openMs: Math.round(l - o),
          eligibilityMs: Math.round(P - l),
          scanMs: 0,
          sheetSetupMs: 0,
          structuralCheckMs: 0,
          valueWindowMs: 0,
          leftValueWindowMs: 0,
          rightValueWindowMs: 0,
          visibilityCheckMs: 0,
          mergedRangeCheckMs: 0,
          freezePaneCheckMs: 0,
          buildLeftSnapshotMs: 0,
          buildRightSnapshotMs: 0,
          compareMs: 0,
          buildAlignmentMs: 0,
          buildSheetModelMs: 0,
          buildWorkbookShellMs: 0,
          totalMs: Math.round(P - o),
        },
      };
    };
  if (
    !Df(
      c.map((F) => F.name),
      f.map((F) => F.name),
    )
  )
    return d("sheet names or order changed");
  if (!Kb(a.definedNames, u.definedNames)) return d("defined names changed");
  let m = performance.now(),
    h = [],
    g = [],
    S = [],
    w = Mf(),
    y = [];
  for (let [F, P] of c.entries()) {
    let ne = performance.now(),
      E = Mf(),
      K = performance.now(),
      J = P.name,
      re = i.workbook.getSheet(J),
      fe = s.workbook.getSheet(J),
      ie = P.visibility,
      I = f[F].visibility;
    E.sheetSetupMs += performance.now() - K;
    let R = lS(J, re, fe, ie, I, E),
      M = performance.now();
    if ((rS(w, E), "fallbackReason" in R)) {
      let B = performance.now();
      return {
        kind: "fallback",
        reason: R.fallbackReason,
        timings: {
          openMs: Math.round(l - o),
          eligibilityMs: Math.round(m - l),
          scanMs: Math.round(B - m),
          sheetSetupMs: Math.round(w.sheetSetupMs),
          structuralCheckMs: Math.round(w.structuralCheckMs),
          valueWindowMs: Math.round(w.valueWindowMs),
          leftValueWindowMs: Math.round(w.leftValueWindowMs),
          rightValueWindowMs: Math.round(w.rightValueWindowMs),
          visibilityCheckMs: Math.round(w.visibilityCheckMs),
          mergedRangeCheckMs: Math.round(w.mergedRangeCheckMs),
          freezePaneCheckMs: Math.round(w.freezePaneCheckMs),
          buildLeftSnapshotMs: Math.round(w.buildLeftSnapshotMs),
          buildRightSnapshotMs: Math.round(w.buildRightSnapshotMs),
          compareMs: Math.round(w.compareMs),
          buildAlignmentMs: Math.round(w.buildAlignmentMs),
          buildSheetModelMs: Math.round(w.buildSheetModelMs),
          buildWorkbookShellMs: 0,
          totalMs: Math.round(B - o),
        },
      };
    }
    (h.push(R.sheetDiff),
      g.push(R.sheetDiff.leftSheet),
      S.push(R.sheetDiff.rightSheet),
      y.push({
        key: R.sheetDiff.key,
        label: J,
        totalMs: Math.round(M - ne),
        rowCount: R.sheetDiff.rowCount,
        columnCount: R.sheetDiff.columnCount,
        leftCellCount: R.leftCellCount,
        rightCellCount: R.rightCellCount,
        diffRowCount: R.sheetDiff.diffRows.length,
        diffCellCount: R.sheetDiff.diffCellCount,
        timings: oS(E),
      }));
  }
  let x = performance.now(),
    k = !1,
    N = performance.now(),
    W = {
      left: Tf(i, a.definedNames, g),
      right: Tf(s, u.definedNames, S),
      sheets: h,
      definedNamesChanged: k,
      totalDiffSheets: aS(h),
      totalDiffRows: h.reduce((F, P) => F + P.diffRows.length, 0),
      totalDiffCells: h.reduce((F, P) => F + P.diffCellCount, 0),
    },
    X = performance.now();
  return {
    kind: "fast",
    timings: {
      openMs: Math.round(l - o),
      eligibilityMs: Math.round(m - l),
      scanMs: Math.round(x - m),
      sheetSetupMs: Math.round(w.sheetSetupMs),
      structuralCheckMs: Math.round(w.structuralCheckMs),
      valueWindowMs: Math.round(w.valueWindowMs),
      leftValueWindowMs: Math.round(w.leftValueWindowMs),
      rightValueWindowMs: Math.round(w.rightValueWindowMs),
      visibilityCheckMs: Math.round(w.visibilityCheckMs),
      mergedRangeCheckMs: Math.round(w.mergedRangeCheckMs),
      freezePaneCheckMs: Math.round(w.freezePaneCheckMs),
      buildLeftSnapshotMs: Math.round(w.buildLeftSnapshotMs),
      buildRightSnapshotMs: Math.round(w.buildRightSnapshotMs),
      compareMs: Math.round(w.compareMs),
      buildAlignmentMs: Math.round(w.buildAlignmentMs),
      buildSheetModelMs: Math.round(w.buildSheetModelMs),
      buildWorkbookShellMs: Math.round(X - N),
      totalMs: Math.round(X - o),
    },
    model: W,
    sheetProfiles: y,
  };
}
function Ef(e, t) {
  let n = (c) => e.sheets.find((f) => f.key === c),
    r = (c, f, d) => {
      let m = c.alignedRows[d - 1];
      return m ? (f === "left" ? m.leftRowNumber : m.rightRowNumber) : null;
    },
    o = (c, f, d) =>
      c.alignedRows.find((h) =>
        f === "left" ? h.leftRowNumber === d : h.rightRowNumber === d,
      )?.rowNumber ?? null,
    i = (c, f, d) => {
      let m = c.alignedColumns[d - 1];
      return m
        ? f === "left"
          ? m.leftColumnNumber
          : m.rightColumnNumber
        : null;
    },
    s = (c, f, d) =>
      c.alignedColumns.find((h) =>
        f === "left" ? h.leftColumnNumber === d : h.rightColumnNumber === d,
      )?.columnNumber ?? null,
    l = (c) => {
      let f = new Map(),
        d = (x, k) => {
          let N = f.get(x) ?? [];
          (N.push(k), f.set(x, N));
        },
        m = new Map(),
        h = (x, k) => {
          let N = m.get(x) ?? [];
          (N.push(k), m.set(x, N));
        };
      for (let x of t.rowDeletes ?? []) {
        if (x.side !== c) continue;
        let k = n(x.sheetKey),
          N = c === "left" ? k?.leftSheet?.name : k?.rightSheet?.name,
          W = k && N ? o(k, c, x.rowNumber) : null;
        !N ||
          W === null ||
          d(x.sheetKey, {
            kind: "delete",
            sheetKey: x.sheetKey,
            sheetName: N,
            alignedRowNumber: W,
            sourceRowNumber: x.rowNumber,
          });
      }
      for (let x of t.rowInserts ?? []) {
        if (x.side !== c) continue;
        let k = n(x.sheetKey),
          N = c === "left" ? k?.leftSheet?.name : k?.rightSheet?.name;
        !N ||
          x.cells.length === 0 ||
          d(x.sheetKey, {
            kind: "insert",
            id: `${x.sheetKey}:${c}:${x.alignedRowNumber}`,
            sheetKey: x.sheetKey,
            sheetName: N,
            alignedRowNumber: x.alignedRowNumber,
            sourceRowNumber: x.sourceRowNumber,
            cells: x.cells.map((W) => ({ ...W })),
          });
      }
      for (let x of t.columnDeletes ?? []) {
        if (x.side !== c) continue;
        let k = n(x.sheetKey),
          N = c === "left" ? k?.leftSheet?.name : k?.rightSheet?.name,
          W = k && N ? s(k, c, x.columnNumber) : null;
        !N ||
          W === null ||
          h(x.sheetKey, {
            kind: "delete",
            sheetKey: x.sheetKey,
            sheetName: N,
            alignedColumnNumber: W,
            sourceColumnNumber: x.columnNumber,
          });
      }
      for (let x of t.columnInserts ?? []) {
        if (x.side !== c) continue;
        let k = n(x.sheetKey),
          N = c === "left" ? k?.leftSheet?.name : k?.rightSheet?.name;
        !N ||
          x.cells.length === 0 ||
          h(x.sheetKey, {
            kind: "insert",
            id: `${x.sheetKey}:${c}:column:${x.alignedColumnNumber}`,
            sheetKey: x.sheetKey,
            sheetName: N,
            alignedColumnNumber: x.alignedColumnNumber,
            sourceColumnNumber: x.sourceColumnNumber,
            cells: x.cells.map((W) => ({ ...W })),
          });
      }
      let g = [],
        S = [],
        w = new Map();
      for (let x of t.edits) {
        if (x.side !== c) continue;
        let k = w.get(x.sheetKey) ?? [];
        (k.push(x), w.set(x.sheetKey, k));
      }
      let y = new Set([...f.keys(), ...m.keys(), ...w.keys()]);
      for (let x of y) {
        let k = n(x),
          N = c === "left" ? k?.leftSheet?.name : k?.rightSheet?.name,
          W = c === "left" ? k?.leftSheet : k?.rightSheet;
        if (!k || !N || !W) continue;
        let X = Array.from({ length: W.rowCount }, (I, R) => ({
            kind: "original",
            rowNumber: R + 1,
          })),
          F = [...(f.get(x) ?? [])].sort((I, R) =>
            I.alignedRowNumber !== R.alignedRowNumber
              ? I.alignedRowNumber - R.alignedRowNumber
              : I.kind === R.kind
                ? 0
                : I.kind === "delete"
                  ? -1
                  : 1,
          );
        for (let I of F) {
          if (I.kind === "delete") {
            let M = X.findIndex(
              (B) => B.kind === "original" && B.rowNumber === I.sourceRowNumber,
            );
            if (M < 0) continue;
            (S.push({
              type: "deleteRow",
              sheetKey: x,
              sheetName: N,
              rowNumber: M + 1,
              count: 1,
            }),
              X.splice(M, 1));
            continue;
          }
          let R = -1;
          for (let M = I.alignedRowNumber; M <= k.alignedRows.length; M += 1) {
            let B = r(k, c, M);
            if (
              B !== null &&
              ((R = X.findIndex(
                (se) => se.kind === "original" && se.rowNumber === B,
              )),
              R >= 0)
            )
              break;
          }
          if (R < 0)
            for (let M = I.alignedRowNumber - 1; M >= 1; M -= 1) {
              let B = r(k, c, M);
              if (B === null) continue;
              let se = X.findIndex(
                (be) => be.kind === "original" && be.rowNumber === B,
              );
              if (se >= 0) {
                R = se + 1;
                break;
              }
            }
          (R < 0 && (R = X.length),
            S.push({
              type: "insertRow",
              sheetKey: x,
              sheetName: N,
              rowNumber: R + 1,
              count: 1,
            }),
            X.splice(R, 0, { kind: "insert", id: I.id }));
        }
        let P = new Map(),
          ne = new Map();
        X.forEach((I, R) => {
          let M = R + 1;
          if (I.kind === "original") {
            P.set(I.rowNumber, M);
            return;
          }
          ne.set(I.id, M);
        });
        let E = Array.from({ length: W.columnCount }, (I, R) => ({
            kind: "original",
            columnNumber: R + 1,
          })),
          K = [...(m.get(x) ?? [])].sort((I, R) =>
            I.alignedColumnNumber !== R.alignedColumnNumber
              ? I.alignedColumnNumber - R.alignedColumnNumber
              : I.kind === R.kind
                ? 0
                : I.kind === "delete"
                  ? -1
                  : 1,
          );
        for (let I of K) {
          if (I.kind === "delete") {
            let M = E.findIndex(
              (B) =>
                B.kind === "original" &&
                B.columnNumber === I.sourceColumnNumber,
            );
            if (M < 0) continue;
            (S.push({
              type: "deleteColumn",
              sheetKey: x,
              sheetName: N,
              columnNumber: M + 1,
              count: 1,
            }),
              E.splice(M, 1));
            continue;
          }
          let R = -1;
          for (
            let M = I.alignedColumnNumber;
            M <= k.alignedColumns.length;
            M += 1
          ) {
            let B = i(k, c, M);
            if (
              B !== null &&
              ((R = E.findIndex(
                (se) => se.kind === "original" && se.columnNumber === B,
              )),
              R >= 0)
            )
              break;
          }
          if (R < 0)
            for (let M = I.alignedColumnNumber - 1; M >= 1; M -= 1) {
              let B = i(k, c, M);
              if (B === null) continue;
              let se = E.findIndex(
                (be) => be.kind === "original" && be.columnNumber === B,
              );
              if (se >= 0) {
                R = se + 1;
                break;
              }
            }
          (R < 0 && (R = E.length),
            S.push({
              type: "insertColumn",
              sheetKey: x,
              sheetName: N,
              columnNumber: R + 1,
              count: 1,
            }),
            E.splice(R, 0, { kind: "insert", id: I.id }));
        }
        let J = new Map(),
          re = new Map();
        E.forEach((I, R) => {
          let M = R + 1;
          if (I.kind === "original") {
            J.set(I.columnNumber, M);
            return;
          }
          re.set(I.id, M);
        });
        let fe = new Map(),
          ie = (I, R, M) => {
            !I ||
              !R ||
              fe.set(`${I}:${R}`, {
                sheetName: N,
                rowNumber: I,
                columnNumber: R,
                value: M,
              });
          };
        for (let I of w.get(x) ?? [])
          ie(P.get(I.rowNumber), J.get(I.columnNumber), I.value);
        for (let I of F) {
          if (I.kind !== "insert") continue;
          let R = ne.get(I.id);
          if (R) for (let M of I.cells) ie(R, J.get(M.columnNumber), M.value);
        }
        for (let I of K) {
          if (I.kind !== "insert") continue;
          let R = re.get(I.id);
          if (R) for (let M of I.cells) ie(P.get(M.rowNumber), R, M.value);
        }
        g.push(...fe.values());
      }
      return { sheetEdits: S, adjustedCellEdits: g };
    },
    a = l("left"),
    u = l("right");
  return { leftPlan: a, rightPlan: u };
}
function fo(e) {
  return e.sheets.reduce((t, n) => t + Object.keys(n.cells).length, 0);
}
function Wf(e) {
  return e.sheets.reduce((t, n) => t + n.rowCount, 0);
}
function $f(e) {
  return e.sheets.reduce((t, n) => t + n.columnCount, 0);
}
function _n(e) {
  return e.filter((t) => t.durationMs > 0);
}
function uS(e) {
  return Math.max(
    0,
    e.structuralCheckMs -
      e.visibilityCheckMs -
      e.mergedRangeCheckMs -
      e.freezePaneCheckMs,
  );
}
function Vf(e, { labelPrefix: t = "", baseIndent: n = 0 } = {}) {
  return _n([
    {
      label: `${t}Structural checks`,
      durationMs: e.structuralCheckMs,
      indent: n,
    },
    { label: `${t}Sheet bounds`, durationMs: uS(e), indent: n + 1 },
    { label: `${t}Visibility`, durationMs: e.visibilityCheckMs, indent: n + 1 },
    {
      label: `${t}Merged ranges`,
      durationMs: e.mergedRangeCheckMs,
      indent: n + 1,
    },
    {
      label: `${t}Freeze panes`,
      durationMs: e.freezePaneCheckMs,
      indent: n + 1,
    },
  ]);
}
function zf(e, { labelPrefix: t = "", baseIndent: n = 0 } = {}) {
  return _n([
    { label: `${t}Scan logical cells`, durationMs: e.valueWindowMs, indent: n },
    {
      label: `${t}Left cell scan`,
      durationMs: e.leftValueWindowMs,
      indent: n + 1,
    },
    {
      label: `${t}Right cell scan`,
      durationMs: e.rightValueWindowMs,
      indent: n + 1,
    },
  ]);
}
function Xf(e, { labelPrefix: t = "", baseIndent: n = 0 } = {}) {
  return _n([
    { label: `${t}Open workbooks`, durationMs: e.openMs, indent: n + 1 },
    { label: `${t}Eligibility`, durationMs: e.eligibilityMs, indent: n + 1 },
    { label: `${t}Scan sparse values`, durationMs: e.scanMs, indent: n + 1 },
    { label: `${t}Sheet setup`, durationMs: e.sheetSetupMs, indent: n + 2 },
    ...Vf(e, { labelPrefix: t, baseIndent: n + 2 }),
    ...zf(e, { labelPrefix: t, baseIndent: n + 2 }),
    {
      label: `${t}Compare sparse cells`,
      durationMs: e.compareMs,
      indent: n + 2,
    },
    {
      label: `${t}Build alignment`,
      durationMs: e.buildAlignmentMs,
      indent: n + 2,
    },
    {
      label: `${t}Build sheet models`,
      durationMs: e.buildSheetModelMs,
      indent: n + 2,
    },
    {
      label: `${t}Build workbook model`,
      durationMs: e.buildWorkbookShellMs,
      indent: n + 1,
    },
  ]);
}
function cS(e) {
  return _n([
    { label: "Sheet setup", durationMs: e.sheetSetupMs, indent: 1 },
    ...Vf(e, { baseIndent: 1 }),
    ...zf(e, { baseIndent: 1 }),
    { label: "Compare sparse cells", durationMs: e.compareMs, indent: 1 },
    { label: "Build alignment", durationMs: e.buildAlignmentMs, indent: 1 },
    { label: "Build sheet model", durationMs: e.buildSheetModelMs, indent: 1 },
  ]);
}
function fS(e) {
  return Object.fromEntries(
    e.map((t) => [
      t.key,
      {
        key: t.key,
        label: t.label,
        loadDurationMs: t.totalMs,
        timings: cS(t.timings),
        leftCellCount: t.leftCellCount,
        rightCellCount: t.rightCellCount,
        diffRowCount: t.diffRowCount,
        diffCellCount: t.diffCellCount,
        rowCount: t.rowCount,
        columnCount: t.columnCount,
      },
    ]),
  );
}
function ds(e, t) {
  return e.kind === "fast"
    ? {
        diffPath: "values-only",
        loadDurationMs: t,
        timings: Xf(e.timings),
        sheetStatsByKey: fS(e.sheetProfiles),
        leftCellCount: fo(e.diffModel.left),
        rightCellCount: fo(e.diffModel.right),
        sheetCount: e.diffModel.sheets.length,
        totalRowCount: Wf(e.diffModel.left),
        totalColumnCount: $f(e.diffModel.left),
      }
    : {
        diffPath: "full-snapshot",
        loadDurationMs: t,
        sheetStatsByKey: null,
        timings: _n([
          {
            label: "Values-only try",
            durationMs: e.valuesOnlyTryMs,
            indent: 1,
          },
          ...(e.valuesOnlyTimings
            ? Xf(e.valuesOnlyTimings, { labelPrefix: "Fast ", baseIndent: 1 })
            : []),
          { label: "Snapshot load", durationMs: e.snapshotLoadMs, indent: 1 },
          { label: "Build diff", durationMs: e.buildDiffMs, indent: 1 },
        ]),
        fallbackReason: e.fallbackReason,
        leftCellCount: fo(e.diffModel.left),
        rightCellCount: fo(e.diffModel.right),
        sheetCount: e.diffModel.sheets.length,
        totalRowCount: Wf(e.diffModel.left),
        totalColumnCount: $f(e.diffModel.left),
      };
}
Pt();
On();
function Lf(e) {
  return [e.key, e.type ?? "", e.label].join(`
`);
}
function dS() {
  return Pe().workbook.untitledSheet;
}
function ms(e) {
  return e.titleDetail ? `${e.fileName} (${e.titleDetail})` : e.fileName;
}
function Bf(e) {
  return e.syntheticEmptyWorkbook === !0;
}
function Uf(e) {
  return !!(
    e &&
    e.name === "Sheet1" &&
    e.rowCount === 0 &&
    e.columnCount === 0 &&
    Object.keys(e.cells).length === 0 &&
    e.mergedRanges.length === 0 &&
    !e.freezePane &&
    !e.autoFilter
  );
}
function mS(e, t) {
  return !!(
    (Bf(e.left) && t.leftSheet && !t.rightSheet && Uf(t.leftSheet)) ||
    (Bf(e.right) && t.rightSheet && !t.leftSheet && Uf(t.rightSheet))
  );
}
function mo(e) {
  return e.sheets.filter((t) => !mS(e, t));
}
function hS(e) {
  return (
    e.detailFacts?.map((t) => ({
      label: t.label,
      value: t.value,
      title: t.titleValue,
    })) ??
    (e.detailLabel && e.detailValue
      ? [{ label: e.detailLabel, value: e.detailValue, title: e.titleDetail }]
      : [])
  );
}
function pS(e, t) {
  let n = t[0];
  return n ? `${e.fileName} (${n.value})` : ms(e);
}
function gS(e) {
  if (e < 1024) return `${e} B`;
  let t = ["KB", "MB", "GB"],
    n = e / 1024,
    r = 0;
  for (; n >= 1024 && r < t.length - 1;) ((n /= 1024), (r += 1));
  return `${n.toFixed(n >= 10 ? 0 : 1)} ${t[r]}`;
}
function bS(e) {
  return new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(e));
}
function Gf(e) {
  return e.kind === "renamed"
    ? `${e.leftSheetName} -> ${e.rightSheetName}`
    : (e.rightSheetName ?? e.leftSheetName ?? dS());
}
function Kf(e) {
  return (
    e.diffRows.length > 0 || e.diffCellCount > 0 || !!e.columnDefinitionsChanged
  );
}
function Zf(e) {
  return Kf(e)
    ? e.kind === "added"
      ? "added"
      : e.kind === "removed"
        ? "removed"
        : "modified"
    : "equal";
}
function Hf(e) {
  switch (e) {
    case "added":
      return 3;
    case "removed":
      return 2;
    case "modified":
      return 1;
    default:
      return 0;
  }
}
function hs(e, t) {
  return !t || t === "equal" ? e : Hf(t) > Hf(e) ? t : e;
}
function Yf(e, t, n) {
  if (!t || !n) return "equal";
  let r =
      t.leftRowNumber !== null &&
      n.leftColumnNumber !== null &&
      !!e.leftSheet?.cells[Te(t.leftRowNumber, n.leftColumnNumber)],
    o =
      t.rightRowNumber !== null &&
      n.rightColumnNumber !== null &&
      !!e.rightSheet?.cells[Te(t.rightRowNumber, n.rightColumnNumber)];
  return r && o ? "modified" : r ? "removed" : o ? "added" : "equal";
}
function SS(e) {
  let t = Zf(e);
  if (e.diffCells.length === 0) return t;
  let n = new Map(e.alignedRows.map((o) => [o.rowNumber, o])),
    r = new Map(e.alignedColumns.map((o) => [o.columnNumber, o]));
  for (let o of e.diffCells)
    t = hs(t, Yf(e, n.get(o.rowNumber), r.get(o.columnNumber))) ?? "equal";
  return t;
}
function _f(e, t) {
  return !e || t === null || t < 1 ? null : (e.columnWidths?.[t - 1] ?? null);
}
function jf(e) {
  let t = hS(e);
  return {
    title: pS(e, t),
    path: e.filePath,
    sizeLabel: gS(e.fileSize),
    detailFacts: t.slice(1),
    modifiedLabel: e.modifiedTime ? bS(e.modifiedTime) : "",
    isReadonly: e.isReadonly ?? !1,
  };
}
function wS(e, t) {
  return {
    key: e.key,
    kind: e.kind,
    label: Gf(e),
    diffRowCount: e.diffRows.length,
    diffCellCount: e.diffCellCount,
    mergedRangesChanged: e.mergedRangesChanged,
    freezePaneChanged: e.freezePaneChanged,
    visibilityChanged: e.visibilityChanged,
    sheetOrderChanged: e.sheetOrderChanged,
    hasDiff: Kf(e),
    diffTone: SS(e),
    isActive: e.key === t,
  };
}
function xS(e, t) {
  return {
    key: Te(e, t),
    columnNumber: t,
    address: Re(e, t),
    status: "equal",
    diffIndex: null,
    leftPresent: !1,
    rightPresent: !1,
    leftValue: "",
    rightValue: "",
    leftFormula: null,
    rightFormula: null,
  };
}
function yS(e, t) {
  let n = e.alignedRows[t.rowNumber - 1],
    r = e.alignedColumns[t.columnNumber - 1];
  return {
    key: t.key,
    rowNumber: t.rowNumber,
    columnNumber: t.columnNumber,
    address: t.address,
    diffIndex: t.diffIndex,
    status: Yf(e, n, r),
  };
}
function qf(e, t, n) {
  let r = new Map();
  for (let o of Object.values(e)) {
    let i = t.get(o.rowNumber),
      s = n.get(o.columnNumber);
    if (!i || !s) continue;
    let l = r.get(i) ?? [];
    (l.push({ alignedColumnNumber: s, cell: o }), r.set(i, l));
  }
  return r;
}
function CS(e) {
  let t = new Map();
  for (let n of e) {
    let r = t.get(n.rowNumber) ?? [];
    (r.push(n), t.set(n.rowNumber, r));
  }
  return t;
}
function ps(e, t) {
  if (t.rowCount <= 0 || t.columnCount <= 0)
    return { rowNumbers: [], startColumn: 1, endColumn: 1 };
  let n = [...new Set(e.rowNumbers)]
      .filter((i) => Number.isInteger(i) && i >= 1)
      .map((i) => Math.min(i, t.rowCount))
      .sort((i, s) => i - s),
    r = Math.max(1, Math.min(e.startColumn, t.columnCount)),
    o = Math.max(r, Math.min(e.endColumn, t.columnCount));
  return { rowNumbers: n, startColumn: r, endColumn: o };
}
function kS(e) {
  return ps(
    {
      rowNumbers: Array.from(
        { length: Math.min(200, e.rowCount) },
        (t, n) => n + 1,
      ),
      startColumn: 1,
      endColumn: Math.min(200, e.columnCount),
    },
    e,
  );
}
function gs(e) {
  let t = new Set(e.diffRows),
    n = new Map(),
    r = new Map();
  for (let m of e.alignedRows)
    n.set(m.rowNumber, t.has(m.rowNumber) ? Zf(e) : "equal");
  let o = e.diffCells.map((m) => yS(e, m));
  for (let m of o)
    (n.set(m.rowNumber, hs(n.get(m.rowNumber) ?? "equal", m.status) ?? "equal"),
      r.set(m.columnNumber, hs(r.get(m.columnNumber) ?? null, m.status)));
  let i = e.alignedRows.map((m) => ({
      rowNumber: m.rowNumber,
      leftRowNumber: m.leftRowNumber,
      rightRowNumber: m.rightRowNumber,
      hasDiff: t.has(m.rowNumber),
      diffTone: n.get(m.rowNumber) ?? "equal",
    })),
    s = (m, h) => {
      let g = h === null ? void 0 : m?.columnHeaders?.[h - 1];
      return g ? Lf(g) : void 0;
    },
    l = (m) => {
      if (!e.leftSheet?.columnHeaders && !e.rightSheet?.columnHeaders)
        return null;
      let h =
          m.leftColumnNumber === null
            ? void 0
            : e.leftSheet?.columnHeaders?.[m.leftColumnNumber - 1],
        g =
          m.rightColumnNumber === null
            ? void 0
            : e.rightSheet?.columnHeaders?.[m.rightColumnNumber - 1];
      return h
        ? g
          ? JSON.stringify(h) !== JSON.stringify(g) ||
            m.leftColumnNumber !== m.rightColumnNumber
            ? "modified"
            : null
          : "removed"
        : "added";
    },
    a = e.alignedColumns.map((m) => ({
      columnNumber: m.columnNumber,
      leftColumnNumber: m.leftColumnNumber,
      rightColumnNumber: m.rightColumnNumber,
      columnWidth:
        Math.max(
          _f(e.leftSheet, m.leftColumnNumber) ?? 0,
          _f(e.rightSheet, m.rightColumnNumber) ?? 0,
        ) || null,
      leftLabel: m.leftColumnNumber === null ? "" : Yr(m.leftColumnNumber),
      rightLabel: m.rightColumnNumber === null ? "" : Yr(m.rightColumnNumber),
      leftDescription: s(e.leftSheet, m.leftColumnNumber),
      rightDescription: s(e.rightSheet, m.rightColumnNumber),
      diffTone: r.get(m.columnNumber) ?? l(m),
    })),
    u = new Map(),
    c = new Map();
  for (let m of e.alignedRows)
    (m.leftRowNumber !== null && u.set(m.leftRowNumber, m.rowNumber),
      m.rightRowNumber !== null && c.set(m.rightRowNumber, m.rowNumber));
  let f = new Map(),
    d = new Map();
  for (let m of e.alignedColumns)
    (m.leftColumnNumber !== null && f.set(m.leftColumnNumber, m.columnNumber),
      m.rightColumnNumber !== null &&
        d.set(m.rightColumnNumber, m.columnNumber));
  return {
    sheet: e,
    rows: i,
    columns: a,
    diffRows: [...e.diffRows],
    diffCells: o,
    leftCellsByAlignedRow: qf(e.leftSheet?.cells ?? {}, u, f),
    rightCellsByAlignedRow: qf(e.rightSheet?.cells ?? {}, c, d),
    diffCellsByAlignedRow: CS(o),
  };
}
function bs(e, t, n) {
  let r = Te(t, n),
    o = e[r];
  if (o) return o;
  let i = xS(t, n);
  return ((e[r] = i), i);
}
function vS(e, t, n, r) {
  let o = bs(e, t, n);
  ((o.leftPresent = !0),
    (o.leftValue = r.displayValue),
    r.valueKind && (o.leftValueKind = r.valueKind),
    (o.leftFormula = r.formula));
}
function RS(e, t, n, r) {
  let o = bs(e, t, n);
  ((o.rightPresent = !0),
    (o.rightValue = r.displayValue),
    r.valueKind && (o.rightValueKind = r.valueKind),
    (o.rightFormula = r.formula));
}
function TS(e, t) {
  let n = bs(e, t.rowNumber, t.columnNumber);
  ((n.key = t.key),
    (n.address = t.address),
    (n.diffIndex = t.diffIndex),
    (n.status = t.status));
}
function AS(e, t) {
  let n = ps(t, e.sheet),
    r = {};
  if (n.rowNumbers.length === 0 || e.sheet.columnCount <= 0) return {};
  for (let o of n.rowNumbers) {
    for (let i of e.leftCellsByAlignedRow.get(o) ?? [])
      i.alignedColumnNumber < n.startColumn ||
        i.alignedColumnNumber > n.endColumn ||
        vS(r, o, i.alignedColumnNumber, i.cell);
    for (let i of e.rightCellsByAlignedRow.get(o) ?? [])
      i.alignedColumnNumber < n.startColumn ||
        i.alignedColumnNumber > n.endColumn ||
        RS(r, o, i.alignedColumnNumber, i.cell);
    for (let i of e.diffCellsByAlignedRow.get(o) ?? [])
      i.columnNumber < n.startColumn ||
        i.columnNumber > n.endColumn ||
        TS(r, i);
  }
  return r;
}
function Ss(e, t, { includeStructure: n = !0 } = {}) {
  let r = ps(t, e.sheet),
    o = r.rowNumbers,
    i =
      o.length > 0 && e.sheet.columnCount > 0
        ? { startColumn: r.startColumn, endColumn: r.endColumn }
        : null;
  return {
    key: e.sheet.key,
    dataMode: "window",
    loadedRows: o,
    loadedColumnRange: i,
    cells: AS(e, r),
    ...(n
      ? {
          kind: e.sheet.kind,
          label: Gf(e.sheet),
          leftName: e.sheet.leftSheetName,
          rightName: e.sheet.rightSheetName,
          rowCount: e.sheet.rowCount,
          columnCount: e.sheet.columnCount,
          columns: e.columns,
          rows: e.rows,
          diffRows: e.diffRows,
          diffCells: e.diffCells,
          diffRowCount: e.sheet.diffRows.length,
          diffCellCount: e.sheet.diffCellCount,
          mergedRangesChanged: e.sheet.mergedRangesChanged,
          freezePaneChanged: e.sheet.freezePaneChanged,
          visibilityChanged: e.sheet.visibilityChanged,
          sheetOrderChanged: e.sheet.sheetOrderChanged,
        }
      : {}),
  };
}
function Qf(e, t, n = {}) {
  let r = mo(e),
    o = r.find((s) => s.key === t) ?? r[0] ?? null,
    i =
      o && n.projectionCache?.sheet.key === o.key
        ? n.projectionCache
        : o
          ? gs(o)
          : null;
  return {
    title: `${ms(e.left)} \u2194 ${ms(e.right)}`,
    leftFile: jf(e.left),
    rightFile: jf(e.right),
    definedNamesChanged: e.definedNamesChanged,
    definedNameChanges: e.definedNamesChanged
      ? require("../defined-names-diff.cjs").compareDefinedNames(
          e.left.definedNames,
          e.right.definedNames,
        )
      : [],
    sheets: r.map((s) => wS(s, o?.key ?? null)),
    activeSheet: o && i ? Ss(i, n.activeSheetDataRequest ?? kS(o)) : null,
  };
}
var Jf = require("node:fs/promises");
async function ed(e) {
  let t = await (0, Jf.stat)(e);
  return { size: t.size, mtimeMs: t.mtimeMs, ctimeMs: t.ctimeMs, ino: t.ino };
}
function ws(e, t) {
  return (
    e.size === t.size &&
    e.mtimeMs === t.mtimeMs &&
    e.ctimeMs === t.ctimeMs &&
    e.ino === t.ino
  );
}
var de = class extends Error {
    constructor(n, r = !1, o = []) {
      super(n);
      this.requiresReload = r;
      this.persistedPaths = o;
    }
    requiresReload;
    persistedPaths;
  },
  rn = (e, t) =>
    process.platform === "win32"
      ? (0, Le.resolve)(e).toLowerCase() === (0, Le.resolve)(t).toLowerCase()
      : (0, Le.resolve)(e) === (0, Le.resolve)(t),
  xs = (e, t) => JSON.stringify([t, e]),
  ho = (e, t) => e.every((n, r) => ws(n, t[r]));
async function jn(e) {
  return Promise.all(e.map((t) => ed(t.path)));
}
function td(e, t) {
  return e.local
    ? {
        ...e.metadata,
        fileSize: t.size,
        modifiedTime: new Date(t.mtimeMs).toISOString(),
      }
    : e.metadata;
}
var po = class {
  resident;
  async execute(t) {
    if (t.command.kind === "close")
      return (
        this.resident?.id === t.sessionId && (this.resident = void 0),
        { kind: "closed" }
      );
    let n = await this.ensureResident(t);
    return t.command.kind === "save"
      ? this.save(n, t.command)
      : (await this.refresh(n), this.view(n, t.command));
  }
  async ensureResident(t) {
    let n = await jn(t.sources);
    if (
      t.command.kind !== "load" &&
      t.expectedVersion !== xs(n, t.compareFormula)
    )
      throw new de(
        "Workbook changed since this comparison. Reload before editing.",
        !0,
      );
    let r = this.resident;
    if (
      r?.id === t.sessionId &&
      r.compareFormula === t.compareFormula &&
      r.sources.every((c, f) => rn(c.path, t.sources[f].path)) &&
      ho(r.files, n)
    )
      return r;
    this.resident = void 0;
    let o = performance.now(),
      i = await Promise.all(t.sources.map((c) => Ce.open(c.path))),
      s = i.map((c, f) => ({ workbook: c, metadata: td(t.sources[f], n[f]) })),
      l = await Pf(
        t.sources[0].path,
        t.sources[1].path,
        { compareFormula: t.compareFormula },
        s,
      ),
      a;
    if (l.kind === "fast")
      a = {
        kind: "fast",
        diffModel: l.model,
        timings: l.timings,
        sheetProfiles: l.sheetProfiles,
      };
    else {
      let c = performance.now(),
        f = to(i[0], s[0].metadata),
        d = to(i[1], s[1].metadata),
        m = performance.now();
      a = {
        kind: "full-snapshot",
        diffModel: ts(f, d, { compareFormula: t.compareFormula }),
        fallbackReason: l.reason,
        valuesOnlyTimings: l.timings,
        valuesOnlyTryMs: Math.round(c - o),
        snapshotLoadMs: Math.round(m - c),
        buildDiffMs: Math.round(performance.now() - m),
      };
    }
    if (
      ((a.diffModel.left = { ...a.diffModel.left, ...s[0].metadata }),
      (a.diffModel.right = { ...a.diffModel.right, ...s[1].metadata }),
      !ho(n, await jn(t.sources)))
    )
      throw new de(
        "Workbook changed while loading. Reload the comparison.",
        !0,
      );
    let u = {
      id: t.sessionId,
      sources: t.sources,
      files: n,
      compareFormula: t.compareFormula,
      workbooks: i,
      result: a,
      debug: ds(a, Math.round(performance.now() - o)),
      changed: new Set(),
    };
    return ((this.resident = u), u);
  }
  async refresh(t) {
    if (!t.changed.size) return;
    let n = performance.now(),
      r = t.result,
      o = (u) =>
        r.kind === "full-snapshot" && !t.changed.has(u)
          ? u === 0
            ? r.diffModel.left
            : r.diffModel.right
          : to(t.workbooks[u], td(t.sources[u], t.files[u])),
      i = o(0),
      s = o(1),
      l = performance.now(),
      a = ts(i, s, { compareFormula: t.compareFormula });
    if (!ho(t.files, await jn(t.sources)))
      throw (
        (this.resident = void 0),
        new de("Workbook changed while refreshing. Reload the comparison.", !0)
      );
    ((t.result = {
      kind: "full-snapshot",
      diffModel: a,
      fallbackReason: "Reused worker workbook session and unchanged snapshot",
      valuesOnlyTryMs: 0,
      snapshotLoadMs: Math.round(l - n),
      buildDiffMs: Math.round(performance.now() - l),
    }),
      (t.debug = ds(t.result, Math.round(performance.now() - n))),
      t.changed.clear(),
      (t.projection = void 0));
  }
  view(t, n) {
    let r = t.result.diffModel,
      o = mo(r).find((l) => l.key === n.sheetKey) ?? mo(r)[0];
    o && t.projection?.sheet !== o && (t.projection = gs(o));
    let i = n.kind === "render" ? n.window : void 0,
      s = {
        ...Qf(r, o?.key ?? null, {
          projectionCache: t.projection,
          activeSheetDataRequest: i,
        }),
        debugStats: t.debug,
      };
    return (
      n.kind === "render" &&
        n.windowOnly &&
        t.projection &&
        i &&
        (s.activeSheet = Ss(t.projection, i, { includeStructure: !1 })),
      {
        kind: "view",
        version: xs(t.files, t.compareFormula),
        files: t.files,
        payload: s,
      }
    );
  }
  async save(t, n) {
    if (t.changed.size)
      throw new de("Comparison refresh must complete before another save", !0);
    let r = performance.now(),
      o = Ef(t.result.diffModel, n.edits),
      i = [o.leftPlan, o.rightPlan].map((u) => ({
        cellEdits: u.adjustedCellEdits,
        sheetEdits: u.sheetEdits,
      })),
      s = [],
      l = i.map((u) => u.cellEdits.length > 0 || u.sheetEdits.length > 0),
      a = rn(t.sources[0].path, t.sources[1].path);
    if (a && l.every(Boolean))
      throw new de(
        "Both sides refer to the same file. Save changes from one side at a time.",
      );
    for (let u of [0, 1]) {
      if ((l[u] || n.destinations[u]) && !t.sources[u].writable)
        throw new de("Cannot save edits to a read-only workbook");
      let c = n.destinations[u];
      if (c) {
        const source = (0, Le.extname)(t.sources[u].path).toLowerCase();
        const destination = (0, Le.extname)(c).toLowerCase();
        if (![".xlsx", ".xltx"].includes(source) || source !== destination)
          throw new de(
            "Save Excel workbooks with their original .xlsx or .xltx extension. Format conversion is not supported.",
          );
      }
      if (c && !rn(c, t.sources[u].path) && rn(c, t.sources[1 - u].path))
        throw new de(
          "Save As cannot replace the other comparison source. Choose another destination.",
        );
    }
    if (
      n.destinations[0] &&
      n.destinations[1] &&
      rn(n.destinations[0], n.destinations[1])
    )
      throw new de(
        "Choose separate Save As destinations for the two workbooks.",
      );
    try {
      for (let u of [0, 1]) {
        let c = t.sources[u],
          f = n.destinations[u] ?? c.path,
          d = !rn(c.path, f);
        if (!l[u] && !d) continue;
        await (0, je.mkdir)((0, Le.dirname)(f), { recursive: !0 });
        let m = await (0, je.mkdtemp)(
          (0, Le.join)((0, Le.dirname)(f), ".xlsx-diff-save-"),
        );
        try {
          let h = (0, Le.join)(m, `workbook${(0, Le.extname)(f)}`);
          if (l[u]) {
            let g = d ? await Ce.open(c.path) : t.workbooks[u];
            (kc(g, i[u]), await g.save(h));
          } else await (0, je.copyFile)(c.path, h);
          if (!ho(t.files, await jn(t.sources)))
            throw new de(
              "Workbook changed before replacement. Reload before saving.",
              !0,
              s,
            );
          if ((await (0, je.rename)(h, f), s.push(f), !d)) {
            t.changed.add(u);
            let g = await jn(t.sources);
            if (!a && !ws(t.files[1 - u], g[1 - u]))
              throw new de(
                "Another workbook changed during replacement. Reload before retrying.",
                !0,
                s,
              );
            t.files = g;
          }
        } finally {
          await (0, je.rm)(m, { recursive: !0, force: !0 });
        }
      }
      return (
        a && t.changed.size && (this.resident = void 0),
        {
          kind: "saved",
          version: xs(t.files, t.compareFormula),
          files: t.files,
          persistedPaths: s,
          durationMs: Math.round(performance.now() - r),
        }
      );
    } catch (u) {
      throw (
        (this.resident = void 0),
        new de(
          u instanceof Error ? u.message : String(u),
          s.length > 0 || (u instanceof de && u.requiresReload),
          s,
        )
      );
    }
  }
};
zn();
if (!Cs.parentPort)
  throw new Error("Diff session worker requires a parent port");
var ys = Cs.parentPort,
  IS = new po(),
  nd = Promise.resolve();
ys.on("message", (e) => {
  nd = nd
    .then(async () => {
      let t;
      try {
        ((no.language = e.language),
          (t = { id: e.id, result: await IS.execute(e) }));
      } catch (n) {
        t = {
          id: e.id,
          error: {
            message: n instanceof Error ? n.message : String(n),
            stack: n instanceof Error ? n.stack : void 0,
            requiresReload: n instanceof de && n.requiresReload,
            persistedPaths: n instanceof de ? n.persistedPaths : [],
          },
        };
      }
      ys.postMessage(t);
    })
    .catch((t) => {
      (console.error(t), (process.exitCode = 1), ys.close());
    });
});
