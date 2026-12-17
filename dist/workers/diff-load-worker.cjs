"use strict";
var Cf = Object.create;
var go = Object.defineProperty;
var kf = Object.getOwnPropertyDescriptor;
var vf = Object.getOwnPropertyNames;
var Rf = Object.getPrototypeOf,
  Tf = Object.prototype.hasOwnProperty;
var Ne = (e, t) => () => (e && (t = e((e = 0))), t);
var If = (e, t) => {
    for (var n in t) go(e, n, { get: t[n], enumerable: !0 });
  },
  Af = (e, t, n, r) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let o of vf(t))
        !Tf.call(e, o) &&
          o !== n &&
          go(e, o, {
            get: () => t[o],
            enumerable: !(r = kf(t, o)) || r.enumerable,
          });
    return e;
  };
var et = (e, t, n) => (
  (n = e != null ? Cf(Rf(e)) : {}),
  Af(
    t || !e || !e.__esModule
      ? go(n, "default", { value: e, enumerable: !0 })
      : n,
    e,
  )
);
function Me(e, t) {
  return `${e}:${t}`;
}
function Nf(e) {
  let t = e,
    n = "";
  for (; t > 0;) {
    let r = (t - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (t = Math.floor((t - 1) / 26)));
  }
  return n;
}
function zt(e) {
  let t = e.trim().toUpperCase();
  if (!/^[A-Z]+$/.test(t)) return null;
  let n = 0;
  for (let r of t) n = n * 26 + (r.charCodeAt(0) - 64);
  return n;
}
function Fe(e, t) {
  return `${Nf(t)}${e}`;
}
function ln(e) {
  let t = e.trim().toUpperCase().replaceAll("$", ""),
    n = /^([A-Z]+)(\d+)$/.exec(t);
  if (!n) return null;
  let r = zt(n[1]),
    o = Number(n[2]);
  return r === null || !Number.isInteger(o) || o < 1
    ? null
    : { rowNumber: o, columnNumber: r };
}
function Hn(e) {
  let [t, n = t] = e.split(":", 2),
    r = ln(t),
    o = ln(n);
  return !r || !o
    ? null
    : {
        startRow: Math.min(r.rowNumber, o.rowNumber),
        endRow: Math.max(r.rowNumber, o.rowNumber),
        startColumn: Math.min(r.columnNumber, o.columnNumber),
        endColumn: Math.max(r.columnNumber, o.columnNumber),
      };
}
function gs(e) {
  return `${Fe(e.startRow, e.startColumn)}:${Fe(e.endRow, e.endColumn)}`;
}
function tt(e) {
  return e.replace(
    /\r\n?/g,
    `
`,
  );
}
function bs(e, t) {
  return t != null || (e != null && e !== "");
}
var Lt = Ne(() => {
  "use strict";
});
var nt,
  Fs,
  Ot = Ne(() => {
    "use strict";
    ((nt = {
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
      (Fs = { language: "en" }));
  });
function kg(e, t) {
  switch (e) {
    case "en":
      return "en";
    case "zh-CN":
      return "zh-CN";
    default:
      return t.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
}
function Rc() {
  let e = nt.getConfiguration(kc).get(vc, "auto");
  return kg(e, Fs.language);
}
var kc,
  vc,
  PC,
  Tc = Ne(() => {
    "use strict";
    Ot();
    ((kc = "xlsx-diff"), (vc = "displayLanguage"), (PC = `${kc}.${vc}`));
  });
function Oe(e, t = void 0) {
  return t
    ? e.replace(/\{(\w+)\}/g, (n, r) =>
        Object.prototype.hasOwnProperty.call(t, r) ? String(t[r]) : n,
      )
    : e;
}
function Ji(e) {
  return Ic[e];
}
var Ic,
  es = Ne(() => {
    "use strict";
    Ic = {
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
function De(e = Rc()) {
  return Ji(e);
}
var Yr = Ne(() => {
  "use strict";
  Tc();
  es();
  es();
});
function Ec(e) {
  if (!(e.scheme !== "git" || !e.query))
    try {
      let t = JSON.parse(e.query);
      return typeof t == "object" && t !== null ? t : void 0;
    } catch {
      return;
    }
}
async function ns(e, t) {
  try {
    let { stdout: n } = await Mc("git", ["-C", e, ...t]),
      r = n.trim();
    return r.length > 0 ? r : void 0;
  } catch {
    return;
  }
}
async function Xc(e) {
  return ns(Wt.dirname(e), ["rev-parse", "--show-toplevel"]);
}
function vg(e, t) {
  return Wt.relative(e, t).split(Wt.sep).join("/");
}
function Rg(e, t) {
  if (t === "") return `:${e}`;
  let n = /^~(\d)$/.exec(t);
  return n ? `:${n[1]}:${e}` : `${t === "~" ? "HEAD" : t}:${e}`;
}
async function Tg(e, t, n) {
  let [r, o] = await Promise.all([
      (0, ts.realpath)(e).catch(() => e),
      (0, ts.realpath)(t).catch(() => t),
    ]),
    i = vg(r, o),
    s = Rg(i, n);
  try {
    let { stdout: l } = await Mc("git", ["-C", e, "show", s], {
        encoding: "buffer",
        maxBuffer: 67108864,
      }),
      a = l instanceof Buffer ? l : Buffer.from(l ?? "");
    return new Uint8Array(a);
  } catch {
    return;
  }
}
async function Ig(e, t) {
  let n = Wt.relative(e, t);
  return !!(await ns(e, ["diff", "--cached", "--name-only", "--", n]));
}
function Ag(e, t) {
  let n = e?.trim(),
    r = t?.trim();
  if (!(!n && !r)) return n ? (r ? `${n} <${r}>` : n) : r;
}
async function Ac(e, t) {
  let n = await ns(e, ["show", "-s", "--format=%h%x00%cn%x00%ce", t]);
  if (!n) return;
  let [r, o, i] = n.split("\0"),
    s = { shortCommit: r?.trim() || void 0, committer: Ag(o, i) };
  return s.shortCommit || s.committer ? s : void 0;
}
function Ng(e) {
  if (e) return [{ label: De().scm.committerLabel, value: e }];
}
function Qr(e, t = {}) {
  let { scm: n } = De(),
    r = Ng(t.committer);
  return e === ""
    ? { label: n.sourceLabel, value: n.indexLabel }
    : /^~\d$/.test(e)
      ? { label: n.sourceLabel, value: Oe(n.stageLabel, { stage: e[1] }) }
      : e === "~"
        ? t.hasStagedChanges
          ? {
              label: n.sourceLabel,
              value: t.resolvedCommit
                ? Oe(n.indexBaseLabel, { commit: t.resolvedCommit })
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
              value: Oe(n.gitRefLabel, { ref: e }),
              extraFacts: r,
            };
}
function Pc(e, t = {}) {
  let { label: n, value: r } = Qr(e, t);
  return { label: n, value: r };
}
function Fg(e) {
  if (e.scheme !== "git") return;
  let t = Ec(e);
  return {
    provider: "git",
    uri: e,
    resourcePath: t?.path ?? decodeURIComponent(e.path),
    ref: t?.ref,
  };
}
function Mg(e) {
  if (!(e.provider !== "git" || e.ref === void 0))
    return Oe(De().scm.gitRefLabel, { ref: e.ref });
}
async function Eg(e) {
  if (e.provider !== "git" || e.ref === void 0) return;
  let t = await Xc(e.resourcePath);
  if (!t) return Pc(e.ref);
  if (e.ref === "~") {
    let [r, o] = await Promise.all([Ac(t, "HEAD"), Ig(t, e.resourcePath)]);
    return Qr(e.ref, {
      resolvedCommit: r?.shortCommit,
      hasStagedChanges: o,
      committer: r?.committer,
    });
  }
  if (e.ref === "" || /^~\d$/.test(e.ref)) return Qr(e.ref);
  let n = await Ac(t, e.ref);
  return Qr(e.ref, { resolvedCommit: n?.shortCommit, committer: n?.committer });
}
var Nc,
  ts,
  Wt,
  Fc,
  Mc,
  $c,
  rs = Ne(() => {
    "use strict";
    ((Nc = require("node:child_process")),
      (ts = require("node:fs/promises")),
      (Wt = et(require("node:path"), 1)),
      (Fc = require("node:util")));
    Yr();
    Mc = (0, Fc.promisify)(Nc.execFile);
    $c = {
      scheme: "git",
      getResourceInfo: Fg,
      getResourceTimeLabel: Mg,
      getResourceDetail: Eg,
      readWorkbookArchive: async (e) => {
        if (e.provider !== "git" || e.ref === void 0) return;
        let t = await Xc(e.resourcePath);
        if (t) return Tg(t, e.resourcePath, e.ref);
      },
      isEmptyWorkbook: (e) =>
        e.provider !== "git" ? !1 : Ec(e.uri)?.missing === !0,
    };
  });
function zc(e) {
  if (!(e.scheme !== "svn" || !e.query))
    try {
      let t = JSON.parse(e.query);
      return typeof t == "object" && t !== null ? t : void 0;
    } catch {
      return;
    }
}
function Pg(e) {
  let t = e.extra?.ref;
  if (typeof t == "string") return t;
  if (typeof t == "number") return String(t);
}
function $g(e) {
  return e === "svn-tree";
}
function On(e) {
  if (!$g(e.scheme)) return;
  let t = new URLSearchParams(e.query);
  return {
    label: t.get("label") ?? void 0,
    source: t.get("source") ?? "svn",
    target: t.get("target") ?? void 0,
    revision: t.get("revision") ?? void 0,
  };
}
function os() {
  return De().scm.sourceLabel;
}
function Jr(e) {
  return Oe(De().scm.svnRefLabel, { ref: e });
}
function Lc() {
  return De().scm.emptyWorkbookLabel;
}
function Wg() {
  return De().scm.authorLabel;
}
function Dg(e) {
  return /^\d+$/.test(e) ? `r${e}` : e;
}
function zg(e) {
  return e
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}
function Lg(e) {
  let n = /<author>([\s\S]*?)<\/author>/.exec(e)?.[1]?.trim();
  return n ? zg(n) : void 0;
}
function Wc(e) {
  let t = Ae.normalize(e);
  return process.platform === "win32" ? t.toLowerCase() : t;
}
function Vg(e, t) {
  let n = e.label ?? decodeURIComponent(t.path);
  return n.startsWith("/") ? n.slice(1) : n;
}
function Og(e) {
  return /^(.+\.(?:xlsx|xltx))(?: \([^()]+\))$/i.exec(e)?.[1] ?? e;
}
function Bg(e) {
  if (e) {
    if (Ae.isAbsolute(e)) return e;
    try {
      return decodeURIComponent(new URL(e).pathname);
    } catch {
      return e;
    }
  }
}
function Ug(e, t, n) {
  let r = [t, n]
    .filter((o) => typeof o == "string" && o.length > 0)
    .filter((o) => o !== e);
  if (r.length !== 0) return [...new Set(r)];
}
async function Hg(e, t) {
  try {
    let { stdout: n } = await Xg("svn", e, { cwd: t, maxBuffer: 16777216 }),
      r = n.trim();
    return r.length > 0 ? r : void 0;
  } catch {
    return;
  }
}
function _g(e) {
  return Ae.isAbsolute(e) ? Ae.dirname(e) : void 0;
}
async function Vc(e, t) {
  if (!e || !t) return;
  let n = await Hg(["info", "--xml", "-r", t, e], _g(e));
  return n ? Lg(n) : void 0;
}
function Oc(e) {
  if (e) return [{ label: Wg(), value: e }];
}
function Bc(e, t) {
  return new Promise((n, r) => {
    (0, is.execFile)(
      "svn",
      ["cat", "-r", t, e],
      {
        cwd: Ae.isAbsolute(e) ? Ae.dirname(e) : void 0,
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
function jg(e, t) {
  let n = zc(e);
  return n
    ? e.with({ query: JSON.stringify({ ...n, extra: { ...n.extra, ref: t } }) })
    : e;
}
function Uc(e) {
  let t = zc(e);
  if (!(t?.action !== "SHOW" || typeof t.fsPath != "string"))
    return { provider: "svn", uri: e, resourcePath: t.fsPath, ref: Pg(t) };
}
function qg(e) {
  let t = On(e);
  if (!t) return;
  let n = Og(Vg(t, e)),
    r = Bg(t.target),
    o = r && /\.(xlsx|xltx)$/i.test(r) ? r : n;
  if (!(!/\.(xlsx|xltx)$/i.test(n) && !/\.(xlsx|xltx)$/i.test(o)))
    return {
      provider: "svn-tree",
      uri: e,
      resourcePath: o,
      displayPath: n,
      comparisonPaths: Ug(o, n, r),
      ref: t.source === "svn" && t.revision ? Dg(t.revision) : void 0,
    };
}
function Gg(e) {
  if (!(e.provider !== "svn" || e.ref === void 0)) return Jr(e.ref);
}
function Zg(e) {
  if (e.provider !== "svn" || e.ref === void 0) return Promise.resolve(void 0);
  let t = e.ref;
  return Vc(e.resourcePath, t).then((n) => ({
    label: os(),
    value: Jr(t),
    titleValue: t,
    extraFacts: Oc(n),
  }));
}
function Kg(e) {
  if (e.provider !== "svn-tree") return;
  if (On(e.uri)?.source === "empty") return Lc();
  if (e.ref !== void 0) return Jr(e.ref);
}
function Yg(e) {
  if (e.provider !== "svn-tree") return Promise.resolve(void 0);
  let t = On(e.uri);
  if (t?.source === "empty")
    return Promise.resolve({ label: os(), value: Lc() });
  if (e.ref === void 0) return Promise.resolve(void 0);
  let n = e.ref;
  return Vc(t?.target, t?.revision).then((r) => ({
    label: os(),
    value: Jr(n),
    titleValue: n,
    extraFacts: Oc(r),
  }));
}
function Qg(e) {
  let t = Uc(e.original);
  return !t ||
    t.ref?.toUpperCase() !== "HEAD" ||
    e.modified.scheme !== "file" ||
    Wc(t.resourcePath) !== Wc(e.modified.fsPath)
    ? e
    : { original: jg(e.original, "BASE"), modified: e.modified };
}
var is,
  Ae,
  Dc,
  Xg,
  Hc,
  _c,
  jc = Ne(() => {
    "use strict";
    ((is = require("node:child_process")),
      (Ae = et(require("node:path"), 1)),
      (Dc = require("node:util")));
    Yr();
    Xg = (0, Dc.promisify)(is.execFile);
    ((Hc = {
      scheme: "svn",
      getResourceInfo: Uc,
      getResourceTimeLabel: Gg,
      getResourceDetail: Zg,
      readWorkbookArchive: async (e) => {
        if (!(e.provider !== "svn" || e.ref === void 0))
          return Bc(e.resourcePath, e.ref).catch(() => {});
      },
      normalizeDiffUris: Qg,
    }),
      (_c = {
        scheme: "svn-tree",
        getResourceInfo: qg,
        getResourceTimeLabel: Kg,
        getResourceDetail: Yg,
        readWorkbookArchive: async (e) => {
          if (e.provider !== "svn-tree") return;
          let t = On(e.uri);
          if (!(t?.source !== "svn" || !t.target || !t.revision))
            return Bc(t.target, t.revision);
        },
        isEmptyWorkbook: (e) =>
          e.provider !== "svn-tree" ? !1 : On(e.uri)?.source === "empty",
      }));
  });
function eo(e) {
  return qc.find((t) => t.scheme === e);
}
function Dt(e) {
  for (let t of qc) {
    if (e.scheme !== t.scheme) continue;
    let n = t.getResourceInfo(e);
    if (n) return n;
  }
}
function Gc(e) {
  return eo(e.provider)?.getResourceTimeLabel?.(e);
}
async function Zc(e) {
  return eo(e.provider)?.getResourceDetail?.(e);
}
async function Kc(e) {
  return eo(e.provider)?.readWorkbookArchive?.(e);
}
function Yc(e) {
  return eo(e.provider)?.isEmptyWorkbook?.(e) ?? !1;
}
var qc,
  Qc = Ne(() => {
    "use strict";
    rs();
    jc();
    qc = [$c, Hc, _c];
  });
function Jc(e) {
  let t = Dt(e);
  return t
    ? (t.displayPath ?? t.resourcePath)
    : e.scheme === "file"
      ? e.fsPath
      : decodeURIComponent(e.path);
}
function on(e) {
  return to.basename(Jc(e));
}
function sn(e) {
  let t = Jc(e),
    n = Dt(e);
  return n?.ref ? `${t} (${n.ref})` : t;
}
function no(e) {
  let t = Dt(e);
  if (t) {
    let n = Gc(t);
    if (n) return n;
  }
  return e.scheme === "file"
    ? void 0
    : Oe(De().workbook.schemeResource, { scheme: e.scheme.toUpperCase() });
}
async function ro(e) {
  let t = Dt(e);
  if (t) return Zc(t);
}
function oo(e) {
  let t = Dt(e);
  return t ? Yc(t) : !1;
}
async function io(e) {
  let t = Dt(e);
  if (t) return Kc(t);
}
function Ke(e) {
  let t = nt.fs.isWritableFileSystem(e.scheme);
  return t === !1 || (t === void 0 && e.scheme !== "file");
}
var to,
  so = Ne(() => {
    "use strict";
    to = et(require("node:path"), 1);
    Ot();
    Yr();
    Qc();
    rs();
  });
function ls(e) {
  let t = e[0] === 255 && e[1] === 254,
    n = e[0] === 254 && e[1] === 255,
    r = e[0] === 239 && e[1] === 187 && e[2] === 191,
    o = t ? "utf-16le" : n ? "utf-16be" : "utf-8",
    i;
  try {
    i = new TextDecoder(o, { fatal: !0 }).decode(e);
  } catch {
    throw new Error("CSV must use UTF-8 or BOM-marked UTF-16 encoding.");
  }
  if (i.includes("\0"))
    throw new Error(
      "CSV contains NUL characters. Use UTF-8 or BOM-marked UTF-16 text.",
    );
  let s = [],
    l = [],
    a = "",
    u = !1,
    c = !1,
    f,
    d = !1;
  for (let m = 0; m < i.length; m += 1) {
    let h = i[m];
    if (((d = !1), u)) {
      h === '"'
        ? i[m + 1] === '"'
          ? ((a += '"'), (m += 1))
          : ((u = !1), (c = !0))
        : (a += h);
      continue;
    }
    if (h === ",") (l.push(a), (a = ""), (c = !1));
    else if (
      h === "\r" ||
      h ===
        `
`
    ) {
      let g =
        h === "\r" &&
        i[m + 1] ===
          `
`
          ? `\r
`
          : h;
      ((f ??= g),
        g ===
          `\r
` && (m += 1),
        l.push(a),
        s.push(l),
        (l = []),
        (a = ""),
        (c = !1),
        (d = !0));
    } else if (h === '"' && a === "" && !c) u = !0;
    else {
      if (h === '"' || c)
        throw new Error(`Invalid CSV quoting near character ${m + 1}.`);
      a += h;
    }
  }
  if (u) throw new Error("Invalid CSV: unterminated quoted field.");
  return (
    !d && i.length > 0 && (l.push(a), s.push(l)),
    {
      rows: s,
      encoding: o,
      bom: t || n || r,
      lineEnding:
        f ??
        `\r
`,
      finalLineEnding: d,
    }
  );
}
function bf(e) {
  let t =
    e.rows
      .map((r) =>
        (r.length ? r : [""])
          .map((o, i) =>
            /[",\r\n]/.test(o) || (o === "" && i === 0 && r.length <= 1)
              ? `"${o.replace(/"/g, '""')}"`
              : o,
          )
          .join(","),
      )
      .join(e.lineEnding) +
    (e.finalLineEnding && e.rows.length > 0 ? e.lineEnding : "");
  if (e.encoding === "utf-8")
    return new TextEncoder().encode((e.bom ? "\uFEFF" : "") + t);
  let n = Buffer.from((e.bom ? "\uFEFF" : "") + t, "utf16le");
  return e.encoding === "utf-16be" ? n.swap16() : n;
}
function co(e) {
  return /\.csv$/i.test(e);
}
var as = Ne(() => {
  "use strict";
});
var xf = {};
If(xf, {
  CSV_SHEET_NAME: () => mo,
  loadCsvWorkbook: () => Fb,
  writeCsvWorkbookEdits: () => Mb,
});
async function Fb(e) {
  let t = typeof e == "string" ? (void 0).file(e) : e;
  if (t.scheme !== "file")
    throw new Error("CSV editing is only supported for local files.");
  let [n, r] = await Promise.all([
      (0, Ye.readFile)(t.fsPath),
      (0, Ye.stat)(t.fsPath),
    ]),
    o = ls(n),
    i = {},
    s = 1;
  return (
    o.rows.forEach((l, a) => {
      ((s = Math.max(s, l.length)),
        l.forEach((u, c) => {
          if (u === "") return;
          let f = a + 1,
            d = c + 1,
            m = Me(f, d);
          i[m] = {
            key: m,
            rowNumber: f,
            columnNumber: d,
            address: Fe(f, d),
            displayValue: u,
            formula: null,
            styleId: null,
          };
        }));
    }),
    {
      format: "csv",
      filePath: t.fsPath,
      fileName: ho.basename(t.fsPath),
      fileSize: r.size,
      modifiedTime: r.mtime.toISOString(),
      isReadonly: Ke(t),
      definedNames: [],
      sheets: [
        {
          name: mo,
          rowCount: Math.max(1, o.rows.length),
          columnCount: s,
          visibility: "visible",
          mergedRanges: [],
          cells: i,
          signature: (0, Sf.createHash)("sha256").update(n).digest("hex"),
        },
      ],
    }
  );
}
function fo(e, t) {
  if (!Number.isInteger(e) || e < 1 || e > t)
    throw new Error(`CSV coordinate must be between 1 and ${t}.`);
}
async function Mb(e, t, n) {
  if (e.scheme !== "file" || t.scheme !== "file")
    throw new Error("CSV editing is only supported for local files.");
  if (!co(t.fsPath))
    throw new Error(
      "Save CSV files with a .csv extension. Format conversion is not supported.",
    );
  if ((n.viewEdits?.length ?? 0) > 0 || (n.commentEdits?.length ?? 0) > 0)
    throw new Error(
      "CSV cannot store workbook formatting, filters, view settings, or comments.",
    );
  let r = await (0, Ye.readFile)(e.fsPath),
    o = ls(r);
  o.rows.length === 0 && n.sheetEdits.length > 0 && o.rows.push([""]);
  for (let l of n.sheetEdits) {
    if (l.sheetName !== mo) throw new Error("CSV has one sheet: Sheet1.");
    if (
      l.type === "addSheet" ||
      l.type === "deleteSheet" ||
      l.type === "renameSheet"
    )
      throw new Error("CSV cannot add, delete, or rename sheets.");
    let a = l.type === "insertRow" || l.type === "deleteRow",
      u = "rowNumber" in l ? l.rowNumber : l.columnNumber;
    if (
      (fo(u, a ? 1048576 : 16384),
      fo(l.count, a ? 1048576 : 16384),
      l.type === "insertRow")
    ) {
      let c = o.rows.reduce((f, d) => Math.max(f, d.length), 1);
      for (; o.rows.length < u - 1;) o.rows.push([""]);
      o.rows = [
        ...o.rows.slice(0, u - 1),
        ...Array.from({ length: l.count }, () => Array(c).fill("")),
        ...o.rows.slice(u - 1),
      ];
    } else if (l.type === "deleteRow") o.rows.splice(u - 1, l.count);
    else
      for (let c of o.rows)
        if (l.type === "insertColumn") {
          for (; c.length < u - 1;) c.push("");
          c.splice(u - 1, 0, ...Array(l.count).fill(""));
        } else c.splice(u - 1, l.count);
  }
  for (let l of n.cellEdits) {
    if (l.sheetName !== mo) throw new Error("CSV has one sheet: Sheet1.");
    for (
      fo(l.rowNumber, 1048576), fo(l.columnNumber, 16384);
      o.rows.length < l.rowNumber;
    )
      o.rows.push([""]);
    let a = o.rows[l.rowNumber - 1];
    for (; a.length < l.columnNumber;) a.push("");
    a[l.columnNumber - 1] = l.value;
  }
  let i = n.cellEdits.length > 0 || n.sheetEdits.length > 0,
    s = i ? bf(o) : r;
  (!i && e.toString() === t.toString()) ||
    (await (0, Ye.mkdir)(ho.dirname(t.fsPath), { recursive: !0 }),
    await (0, Ye.writeFile)(t.fsPath, s));
}
var Ye,
  Sf,
  ho,
  mo,
  wf = Ne(() => {
    "use strict";
    ((Ye = require("node:fs/promises")),
      (Sf = require("node:crypto")),
      (ho = et(require("node:path"), 1)));
    Ot();
    Lt();
    so();
    as();
    mo = "Sheet1";
  });
var cs = require("node:worker_threads");
Lt();
function bo(e, t, n) {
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
function Ss(e) {
  return [...e].sort((t, n) => t.localeCompare(n));
}
function xs(e) {
  return [e.scope ?? "", e.name, e.value, e.hidden ? "1" : "0"].join("\0");
}
function St(e) {
  return e == null ? null : tt(e);
}
function ws(e) {
  return e ? [e.columnCount, e.rowCount, e.activePane ?? ""].join(":") : null;
}
function Rs(e) {
  return { compareFormula: e?.compareFormula ?? !1 };
}
function an(e, t, n) {
  return (
    (n.compareFormula && t !== null && t !== void 0) || (e != null && e !== "")
  );
}
function Vt(e, t) {
  return t.compareFormula ? St(e) : null;
}
function Ts(e, t, n) {
  return `${t}\0${St(e.displayValue) ?? ""}\0${Vt(e.formula, n) ?? ""}`;
}
function ys(e, t) {
  let n = Object.values(e.cells)
      .filter((i) => an(i.displayValue, i.formula, t))
      .sort((i, s) => i.key.localeCompare(s.key)),
    r = n.reduce((i, s) => Math.max(i, s.rowNumber), 0),
    o = n.reduce((i, s) => Math.max(i, s.columnNumber), 0);
  return [
    `${r}:${o}`,
    ...n.map(
      (i) =>
        `${i.address}\0${St(i.displayValue) ?? ""}\0${Vt(i.formula, t) ?? ""}`,
    ),
  ].filter((i) => i !== null).join(`
`);
}
function Ff(e, t) {
  if (!e || !t || e.mergedRanges.length !== t.mergedRanges.length) return !1;
  let n = Ss(e.mergedRanges),
    r = Ss(t.mergedRanges);
  return n.every((o, i) => o === r[i]);
}
function Mf(e, t) {
  return ws(e?.freezePane) === ws(t?.freezePane);
}
function Ef(e, t) {
  return !e || !t ? !1 : e.visibility === t.visibility;
}
function Xf(e, t) {
  if (e.definedNames.length !== t.definedNames.length) return !1;
  let n = e.definedNames.map(xs).sort(),
    r = t.definedNames.map(xs).sort();
  return n.every((o, i) => o === r[i]);
}
function wo(e, t, n) {
  return (
    e && !an(e.displayValue, e.formula, n) && (e = void 0),
    t && !an(t.displayValue, t.formula, n) && (t = void 0),
    !e && !t
      ? !0
      : !e || !t
        ? !1
        : St(e.displayValue) === St(t.displayValue) &&
          Vt(e.formula, n) === Vt(t.formula, n)
  );
}
function Pf(e, t, n) {
  return `${e}:${t ?? "-"}:${n ?? "-"}`;
}
function Cs(e, t) {
  if (!e || e.rowCount <= 0) return [];
  let n = new Map(),
    r = 0;
  for (let i of Object.values(e.cells)) {
    if (!an(i.displayValue, i.formula, t)) continue;
    let s = n.get(i.rowNumber) ?? [];
    (s.push(i), n.set(i.rowNumber, s), (r = Math.max(r, i.rowNumber)));
  }
  if (r <= 0) return [];
  let o = [];
  for (let i = 1; i <= r; i += 1) {
    let s = (n.get(i) ?? []).sort((u, c) => u.columnNumber - c.columnNumber),
      l = new Map(s.map((u) => [u.columnNumber, u])),
      a = s.map((u) => Ts(u, u.columnNumber, t)).join(`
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
function ks(e, t, n) {
  if (!e || e.columnCount <= 0) return [];
  let r = new Map(),
    o = 0;
  for (let s of Object.values(e.cells)) {
    if (!an(s.displayValue, s.formula, n)) continue;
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
        return Ts(c, f, n);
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
function Is(e, t) {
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
        return (i.push(l), Df(i, e.length, t.length));
    }
    (i.push(l), (o = l));
  }
  return [];
}
function $f(e, t) {
  return Is(
    e.map((n) => n.signature),
    t.map((n) => n.signature),
  );
}
function Wf(e, t) {
  return Is(
    e.map((n) => n.signature),
    t.map((n) => n.signature),
  );
}
function Df(e, t, n) {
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
function So(e) {
  return Math.max(2, e.nonEmptyCellCount * 2);
}
function As(e, t, n) {
  let r = St(e.displayValue)?.trim() ?? "",
    o = St(t.displayValue)?.trim() ?? "",
    i = Vt(e.formula, n)?.trim() ?? "",
    s = Vt(t.formula, n)?.trim() ?? "";
  return (r.length > 0 && o.length > 0 && (r.includes(o) || o.includes(r))) ||
    (i.length > 0 && s.length > 0 && (i.includes(s) || s.includes(i)))
    ? 1
    : 2;
}
function zf(e, t, n) {
  if (e.signature === t.signature) return 0;
  let r = new Set([...e.cellsByColumn.keys(), ...t.cellsByColumn.keys()]),
    o = 0,
    i = 1;
  for (let s of r) {
    let l = e.cellsByColumn.get(s),
      a = t.cellsByColumn.get(s);
    (l && a && (o += 1), !wo(l, a, n) && (i += l && a ? As(l, a, n) : 3));
  }
  return o === 0 && e.nonEmptyCellCount > 0 && t.nonEmptyCellCount > 0
    ? So(e) + So(t) + 1
    : i;
}
function Lf(e, t, n) {
  return bo(e, t, { getGapCost: So, getPairCost: (r, o) => zf(r, o, n) });
}
function Vf(e, t, n) {
  let r = Cs(e, n),
    o = Cs(t, n);
  if (r.length === 0) return o.map((c) => ({ left: null, right: c }));
  if (o.length === 0) return r.map((c) => ({ left: c, right: null }));
  let i = $f(r, o),
    s = [],
    l = [],
    a = [],
    u = () => {
      (l.length === 0 && a.length === 0) ||
        (s.push(...Lf(l, a, n)), (l = []), (a = []));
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
function xo(e) {
  return Math.max(2, e.nonEmptyCellCount * 2);
}
function Of(e) {
  return e <= 16 ? 3 : e <= 64 ? 1 : 0.5;
}
function Bf(e, t, n) {
  if (e.signature === t.signature) return 0;
  let r = new Set([...e.cellsByRow.keys(), ...t.cellsByRow.keys()]),
    o = 0,
    i = 1;
  for (let s of r) {
    let l = e.cellsByRow.get(s),
      a = t.cellsByRow.get(s);
    (l && a && (o += 1), !wo(l, a, n) && (i += l && a ? As(l, a, n) : Of(s)));
  }
  return o === 0 && e.nonEmptyCellCount > 0 && t.nonEmptyCellCount > 0
    ? xo(e) + xo(t) + 1
    : i;
}
function Uf(e, t, n) {
  return bo(e, t, { getGapCost: xo, getPairCost: (r, o) => Bf(r, o, n) });
}
function vs(e, t) {
  let n = new Map();
  return (
    e.forEach((r, o) => {
      let i = t === "left" ? r.left?.rowNumber : r.right?.rowNumber;
      i != null && n.set(i, o + 1);
    }),
    n
  );
}
function Hf(e, t, n, r, o) {
  let i = ks(e, n, o),
    s = ks(t, r, o);
  if (i.length === 0) return s.map((d) => ({ left: null, right: d }));
  if (s.length === 0) return i.map((d) => ({ left: d, right: null }));
  let l = Wf(i, s),
    a = [],
    u = [],
    c = [],
    f = () => {
      (u.length === 0 && c.length === 0) ||
        (a.push(...Uf(u, c, o)), (u = []), (c = []));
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
function _n(e, t, n, r, o = {}) {
  let i = performance.now(),
    s = Vf(t, n, r),
    l = vs(s, "left"),
    a = vs(s, "right"),
    u = Hf(t, n, l, a, r),
    c = [],
    f = u.map((y, C) => ({
      columnNumber: C + 1,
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
    s.forEach((y, C) => {
      let I = C + 1;
      c.push({
        rowNumber: I,
        leftRowNumber: y.left?.rowNumber ?? null,
        rightRowNumber: y.right?.rowNumber ?? null,
      });
      let P = new Set();
      for (let T of y.left?.cellsByColumn.keys() ?? []) {
        let F = g.get(T) ?? null;
        F !== null && P.add(F);
      }
      for (let T of y.right?.cellsByColumn.keys() ?? []) {
        let F = S.get(T) ?? null;
        F !== null && P.add(F);
      }
      let B = y.left === null || y.right === null,
        L = [...P].sort((T, F) => T - F);
      for (let T of L) {
        let F = f[T - 1],
          ie =
            F?.leftColumnNumber !== null
              ? y.left?.cellsByColumn.get(F.leftColumnNumber)
              : void 0,
          $ =
            F?.rightColumnNumber !== null
              ? y.right?.cellsByColumn.get(F.rightColumnNumber)
              : void 0;
        wo(ie, $, r) ||
          ((B = !0),
          h.push({
            key: Me(I, T),
            rowNumber: I,
            columnNumber: T,
            address: Fe(I, T),
            diffIndex: -1,
          }));
      }
      B && m.add(I);
    }),
    h.sort((y, C) =>
      y.rowNumber !== C.rowNumber
        ? y.rowNumber - C.rowNumber
        : y.columnNumber - C.columnNumber,
    ),
    h.forEach((y, C) => {
      y.diffIndex = C;
    }));
  let x = performance.now();
  return (
    o.buildTimings &&
      ((o.buildTimings.buildAlignmentMs += d - i),
      (o.buildTimings.buildSheetModelMs += x - d)),
    {
      key: Pf(e, t?.name ?? null, n?.name ?? null),
      kind: e,
      leftSheet: t,
      rightSheet: n,
      leftSheetName: t?.name ?? null,
      rightSheetName: n?.name ?? null,
      rowCount: c.length,
      columnCount: f.length,
      alignedRows: c,
      alignedColumns: f,
      diffRows: [...m].sort((y, C) => y - C),
      diffCells: h,
      diffCellCount: h.length,
      mergedRangesChanged: !Ff(t, n),
      freezePaneChanged: !Mf(t, n),
      visibilityChanged: !Ef(t, n),
      sheetOrderChanged: o.sheetOrderChanged ?? !1,
    }
  );
}
function yo(e, t, n, r = {}) {
  return _n("matched", e, t, Rs(n), r);
}
function Ns(e, t, n) {
  let r = Rs(n),
    o = new Map(t.sheets.map((h, g) => [h.name, { sheet: h, index: g }])),
    i = new Set(),
    s = [],
    l = [];
  for (let [h, g] of e.sheets.entries()) {
    let S = o.get(g.name);
    if (S) {
      (s.push(yo(g, S.sheet, n, { sheetOrderChanged: h !== S.index })),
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
    let g = ys(h.sheet, r),
      S = u.get(g) ?? [];
    (S.push(h), u.set(g, S));
  }
  let c = [],
    f = new Set();
  for (let h of l) {
    let g = ys(h.sheet, r),
      x = u.get(g)?.shift();
    if (x) {
      (s.push(
        _n("renamed", h.sheet, x.sheet, r, {
          sheetOrderChanged: h.index !== x.index,
        }),
      ),
        f.add(x.sheet.name));
      continue;
    }
    c.push(h);
  }
  for (let h of c) s.push(_n("removed", h.sheet, null, r));
  for (let h of a) f.has(h.sheet.name) || s.push(_n("added", null, h.sheet, r));
  let d = s.filter((h) => h.diffRows.length > 0 || h.diffCellCount > 0),
    m = !Xf(e, t);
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
var lo = require("node:fs/promises"),
  af = et(require("node:path"), 1);
Ot();
var un = class {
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
var _f = /([A-Za-z_][\w:.-]*)\s*=\s*(["'])([\s\S]*?)\2/g,
  jf = /&(#x[0-9a-fA-F]+|#\d+|lt|gt|quot|apos|amp);/g;
function A(e) {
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
function N(e) {
  return e.includes("&")
    ? e.replace(jf, (t, n) => {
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
            return qf(t, n);
        }
      })
    : e;
}
function U(e, t) {
  let n = new RegExp(`${J(t)}\\s*=\\s*(["'])([\\s\\S]*?)\\1`),
    r = e.match(n);
  return r ? N(r[2]) : void 0;
}
function R(e) {
  let t = [];
  for (let n of e.matchAll(_f)) t.push([n[1], N(n[3])]);
  return t;
}
function k(e) {
  return e.map(([t, n]) => `${t}="${A(n)}"`).join(" ");
}
function J(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function qf(e, t) {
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
var cn = new WeakMap();
function Ms(e, t, n) {
  n ? cn.delete(e) : cn.get(e)?.delete(t);
}
function Es(e, t) {
  return cn.get(e)?.get(t);
}
function Co(e, t, n, r, o = []) {
  if (
    o.some((u) => {
      let c = r.rows.get(u.rowNumber)?.cellsByColumn[u.columnNumber];
      return c && U(c.formulaAttributesSource, "t") === "shared";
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
  let a = cn.get(e);
  (a || ((a = new Map()), cn.set(e, a)), a.set(t, { sheetXml: n, rows: l }));
}
var p = class extends Error {
  constructor(t, n) {
    (super(t),
      (this.name = "XlsxError"),
      n && "cause" in n && (this.cause = n.cause));
  }
};
function v(e, t) {
  let n = [],
    r = `<${t}`,
    o = 0;
  for (; o < e.length;) {
    let i = e.indexOf(r, o);
    if (i === -1) break;
    if (!Zf(e, i + r.length)) {
      o = i + r.length;
      continue;
    }
    let s = Gf(e, i + 1);
    if (s === -1) break;
    let l = e.slice(i + 1 + t.length, s);
    if (Kf(l)) {
      (n.push({
        attributesSource: Xs(l),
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
      attributesSource: Xs(l),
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
function w(e, t) {
  return v(e, t)[0] ?? null;
}
function b(e, t) {
  return U(e.attributesSource, t);
}
function Gf(e, t) {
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
function Zf(e, t) {
  if (t >= e.length) return !0;
  let n = e.charCodeAt(t);
  return n === 47 || n === 62 || fn(n);
}
function Xs(e) {
  let t = e.length;
  for (; t > 0 && fn(e.charCodeAt(t - 1));) t -= 1;
  if (t > 0 && e.charCodeAt(t - 1) === 47)
    for (t -= 1; t > 0 && fn(e.charCodeAt(t - 1));) t -= 1;
  let n = 0;
  for (; n < t && fn(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function Kf(e) {
  let t = e.length - 1;
  for (; t >= 0 && fn(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function fn(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
function Ps(e) {
  return v(e, "si")
    .filter((t) => t.innerXml !== null)
    .map((t) => ko(t.innerXml ?? ""));
}
function ko(e) {
  let n = [...v(e, "rPh")]
    .sort((r, o) => o.start - r.start)
    .reduce((r, o) => r.slice(0, o.start) + r.slice(o.end), e);
  return v(n, "t")
    .map((r) => N(r.innerXml ?? ""))
    .join("");
}
function Bt(e) {
  return e.innerXml === null
    ? e.end
    : e.end - e.innerXml.length - `</${e.tagName}>`.length;
}
function E(e, t, n) {
  if (typeof t == "string") {
    let r = e.indexOf(t);
    return r === -1 ? e : e.slice(0, r) + n + e.slice(r + t.length);
  }
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function dn(e, t, n, r) {
  let o = Bt(t);
  return e.slice(0, o + n.start) + r + e.slice(o + n.end);
}
function jn(e, t) {
  return [...t]
    .sort((n, r) => r.start - n.start)
    .reduce((n, r) => n.slice(0, r.start) + n.slice(r.end), e);
}
function ke(e, t, n) {
  let r = v(e, t);
  if (r.length === 0) return e;
  let o = "",
    i = 0;
  for (let s of r) ((o += e.slice(i, s.start)), (o += n(s)), (i = s.end));
  return ((o += e.slice(i)), o);
}
function rt(e, t, n, r) {
  let i = [...R(t)],
    s = i.findIndex(([a]) => a === n);
  s === -1 ? i.push([n, String(r.length)]) : (i[s] = [n, String(r.length)]);
  let l = k(i);
  return `<${e}${l ? ` ${l}` : ""}>${r.join("")}</${e}>`;
}
function $s(e, t, n) {
  let r = k(R(t));
  return `<${e}${r ? ` ${r}` : ""}>${n}</${e}>`;
}
function H(e, t, n) {
  let r = k(t);
  return `<${e}${r ? ` ${r}` : ""}>${n}</${e}>`;
}
function K(e, t) {
  let n = k(t);
  return `<${e}${n ? ` ${n}` : ""}/>`;
}
function ve(e, t) {
  let n = -1;
  for (let i of t) {
    let s = e.match(new RegExp(`<${J(i)}\\b`));
    !s || s.index === void 0 || ((n === -1 || s.index < n) && (n = s.index));
  }
  if (n !== -1) return n;
  let o = e.indexOf("</worksheet>");
  if (o === -1) throw new p("Worksheet is missing </worksheet>");
  return o;
}
var zs = [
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
function pn(e) {
  return _s(w(e, "autoFilter"), w(e, "sortState"));
}
function Yn(e) {
  return _s(w(e, "autoFilter"), null);
}
function Ro(e, t) {
  let n = Ys(t),
    r = st(w(e, "autoFilter"), w(e, "sortState")),
    o = js(r, n),
    i = xt(n.range, o, r?.autoFilterAttributes ?? []),
    s = hn(e, i);
  return ((s = Ks(s, n.sortState ?? null)), s);
}
function Ls(e, t) {
  let n = X(t),
    r = w(e, "autoFilter"),
    o = w(e, "sortState"),
    i = st(r, o);
  if (!i) return hn(e, K("autoFilter", [["ref", n]]));
  let s = i.rootItems.map((u) => ld(u, n)).filter((u) => u !== null),
    l = xt(n, s, i.autoFilterAttributes),
    a = hn(e, l);
  if (i.sortStateLocation === "external") {
    let u = w(a, "sortState"),
      c = u ? el(u, n) : null;
    u && (a = E(a, u, c ?? ""));
  }
  return a;
}
function Vs(e, t) {
  return Ks(e, t);
}
function Os(e, t) {
  let n = st(w(e, "autoFilter"), w(e, "sortState"));
  if (!n) throw new p("Worksheet autoFilter range is not set");
  gn(t.columnNumber, n.range);
  let r = qs(n, t),
    o = xt(n.range, r, n.autoFilterAttributes);
  return hn(e, o);
}
function Bs(e, t) {
  let n = st(w(e, "autoFilter"), w(e, "sortState"));
  if (!n) return e;
  let r = Gs(n, t),
    o = xt(n.range, r, n.autoFilterAttributes);
  return hn(e, o);
}
function To(e, t) {
  let n = Ys(t),
    r = st(w(e, "autoFilter"), null),
    o = js(r, n);
  n.sortState &&
    r?.sortStateLocation !== "autoFilter" &&
    Js(o, { kind: "sortState", source: Io(n.sortState) });
  let i = xt(n.range, o, r?.autoFilterAttributes ?? []);
  return Ao(e, i);
}
function Us(e, t) {
  let n = st(w(e, "autoFilter"), null),
    r = Sd(e),
    o = n?.range ?? r;
  if (!o) throw new p("Table range is missing");
  gn(t.columnNumber, o);
  let i = qs(n ?? xd(o), t),
    s = xt(o, i, n?.autoFilterAttributes ?? []);
  return Ao(e, s);
}
function Hs(e, t) {
  let n = st(w(e, "autoFilter"), null);
  if (!n) return e;
  let r = Gs(n, t),
    o = xt(n.range, r, n.autoFilterAttributes);
  return Ao(e, o);
}
function Qn(e, t, n, r, o) {
  let i = b(e, "ref");
  if (!i) return e.source;
  let s = X(i),
    l = t(s);
  if (l === null) return null;
  if (e.innerXml === null) return Zn(e, "autoFilter", l, null);
  let { startColumn: a } = W(s),
    { startColumn: u } = W(l),
    c = He(e.innerXml)
      .map((f) =>
        f.tagName !== "filterColumn" ? f.source : Cd(f, a, u, n, r, o),
      )
      .filter((f) => f !== null)
      .join("");
  return Zn(e, "autoFilter", l, c);
}
function Jn(e, t) {
  let n = b(e, "ref");
  if (!n) return e.source;
  let r = t(X(n));
  if (r === null) return null;
  let o = He(e.innerXml ?? ""),
    i = 0,
    s = o
      .map((l) => {
        if (l.tagName !== "sortCondition") return l.source;
        let a = kd(l, t);
        return (a !== null && (i += 1), a);
      })
      .filter((l) => l !== null)
      .join("");
  return i === 0 ? null : Zn(e, "sortState", r, s);
}
function _s(e, t) {
  let n = st(e, t);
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
function st(e, t) {
  if (!e) return null;
  let n = b(e, "ref");
  if (!n) return null;
  let r = X(n),
    o = W(r),
    i = [],
    s = t ? Ws(t) : null,
    l = t ? "external" : null;
  for (let a of He(e.innerXml ?? "")) {
    if (a.tagName === "filterColumn") {
      let u = Yf(a, o.startColumn);
      i.push({
        kind: "column",
        columnNumber: u.columnNumber,
        definition: u.definition,
        source: a.source,
      });
      continue;
    }
    if (a.tagName === "sortState" && l === null) {
      ((s = Ws(a)),
        (l = "autoFilter"),
        i.push({ kind: "sortState", source: a.source }));
      continue;
    }
    i.push({ kind: "raw", source: a.source });
  }
  return {
    range: r,
    autoFilterAttributes: R(e.attributesSource),
    rootItems: i,
    sortState: s,
    sortStateLocation: l,
  };
}
function Yf(e, t) {
  let n = b(e, "colId"),
    r = n ? Number(n) : 0,
    o = Number.isInteger(r) && r >= 0 ? t + r : t,
    i = He(e.innerXml ?? ""),
    s = i.find((m) => m.tagName === "filters") ?? null,
    l = i.find((m) => m.tagName === "customFilters") ?? null,
    a = i.find((m) => m.tagName === "colorFilter") ?? null,
    u = i.find((m) => m.tagName === "dynamicFilter") ?? null,
    c = i.find((m) => m.tagName === "top10") ?? null,
    f = i.find((m) => m.tagName === "iconFilter") ?? null,
    d = [s, l, a, u, c, f].filter((m) => m !== null).length;
  return d === 1 && s
    ? { columnNumber: o, definition: Qf(s, o) }
    : d === 1 && l
      ? { columnNumber: o, definition: Jf(l, o) }
      : d === 1 && a
        ? { columnNumber: o, definition: ed(a, o) }
        : d === 1 && u
          ? { columnNumber: o, definition: td(u, o) }
          : d === 1 && c
            ? { columnNumber: o, definition: nd(c, o) }
            : d === 1 && f
              ? { columnNumber: o, definition: rd(f, o) }
              : { columnNumber: o, definition: null };
}
function Qf(e, t) {
  let n = He(e.innerXml ?? ""),
    r = n.filter((a) => a.tagName === "filter"),
    o = n.filter((a) => a.tagName === "dateGroupItem"),
    i = n.filter(
      (a) => a.tagName !== "filter" && a.tagName !== "dateGroupItem",
    ),
    s = Ut(b(e, "blank"));
  if (i.length > 0) return null;
  if (o.length > 0 && r.length === 0) {
    let a = o.map((u) => od(u)).filter((u) => u !== null);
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
function Jf(e, t) {
  let n = He(e.innerXml ?? ""),
    r = n.filter((s) => s.tagName === "customFilter"),
    o = n.filter((s) => s.tagName !== "customFilter");
  if (r.length === 0 || o.length > 0) return null;
  let i = r.map((s) => id(s)).filter((s) => s !== null);
  return i.length !== r.length
    ? null
    : {
        columnNumber: t,
        kind: "custom",
        join: Ut(b(e, "and")) ? "and" : "or",
        conditions: i,
      };
}
function ed(e, t) {
  let n = ot(e, "dxfId");
  return n === null || n < 0
    ? null
    : {
        columnNumber: t,
        kind: "color",
        dxfId: n,
        cellColor: Ut(b(e, "cellColor")) ?? !1,
      };
}
function td(e, t) {
  let n = b(e, "type");
  if (!n) return null;
  let r = Kn(e, "val"),
    o = Kn(e, "maxVal"),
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
function nd(e, t) {
  let n = Kn(e, "val");
  if (n === null) return null;
  let r = Kn(e, "filterVal");
  return {
    columnNumber: t,
    kind: "top10",
    top: Ut(b(e, "top")) ?? !0,
    percent: Ut(b(e, "percent")) ?? !1,
    value: n,
    ...(r !== null ? { filterValue: r } : {}),
  };
}
function rd(e, t) {
  let n = b(e, "iconSet"),
    r = ot(e, "iconId");
  return n === void 0 && r === null
    ? null
    : {
        columnNumber: t,
        kind: "icon",
        ...(n !== void 0 ? { iconSet: n } : {}),
        ...(r !== null ? { iconId: r } : {}),
      };
}
function od(e) {
  let t = ot(e, "year"),
    n = b(e, "dateTimeGrouping");
  if (t === null || !Id(n)) return null;
  let r = ot(e, "month"),
    o = ot(e, "day"),
    i = ot(e, "hour"),
    s = ot(e, "minute"),
    l = ot(e, "second");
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
function id(e) {
  let t = b(e, "operator") ?? "equal",
    n = b(e, "val");
  if (n === void 0) return null;
  let r = sd(t, n);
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
function sd(e, t) {
  return e === "equal" && t.startsWith("*") && t.endsWith("*") && t.length >= 2
    ? { operator: "contains", value: Gn(t.slice(1, -1)) }
    : e === "notEqual" && t.startsWith("*") && t.endsWith("*") && t.length >= 2
      ? { operator: "notContains", value: Gn(t.slice(1, -1)) }
      : e === "equal" && t.endsWith("*") && !t.startsWith("*")
        ? { operator: "beginsWith", value: Gn(t.slice(0, -1)) }
        : e === "equal" && t.startsWith("*") && !t.endsWith("*")
          ? { operator: "endsWith", value: Gn(t.slice(1)) }
          : null;
}
function Ws(e) {
  let t = b(e, "ref");
  if (!t) return null;
  let n = X(t),
    r = He(e.innerXml ?? "")
      .filter((o) => o.tagName === "sortCondition")
      .map((o) => {
        let i = b(o, "ref");
        if (!i) return null;
        let s = X(i),
          { startColumn: l } = W(s),
          a = Ut(b(o, "descending"));
        return { columnNumber: l, ...(a ? { descending: !0 } : {}) };
      })
      .filter((o) => o !== null);
  return { range: n, conditions: r };
}
function js(e, t) {
  let n = new Map(t.columns.map((s) => [s.columnNumber, Zs(s, t.range)])),
    r = [],
    o = !1,
    i =
      t.sortState && e?.sortStateLocation === "autoFilter"
        ? { kind: "sortState", source: Io(t.sortState) }
        : null;
  for (let s of e?.rootItems ?? []) {
    if (s.kind === "column") {
      if (!er(s.columnNumber, t.range)) continue;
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
    Qs(r, s);
  return (i && !o && Js(r, i), r);
}
function qs(e, t) {
  let n = Zs(t, e.range),
    r = [],
    o = !1;
  for (let i of e.rootItems) {
    if (i.kind === "column" && i.columnNumber === t.columnNumber) {
      (r.push(n), (o = !0));
      continue;
    }
    r.push(i);
  }
  return (o || Qs(r, n), r);
}
function Gs(e, t) {
  if (t === void 0) return e.rootItems.filter((r) => r.kind !== "column");
  let n = new Set(t);
  return e.rootItems.filter(
    (r) => r.kind !== "column" || !n.has(r.columnNumber),
  );
}
function ld(e, t) {
  if (e.kind === "column")
    return er(e.columnNumber, t)
      ? { ...e, source: vd(e.source, e.columnNumber, t) }
      : null;
  if (e.kind === "sortState") {
    let n = w(e.source, "sortState");
    if (!n) return e;
    let r = el(n, t);
    return r ? { kind: "sortState", source: r } : null;
  }
  return e;
}
function Zs(e, t) {
  return {
    kind: "column",
    columnNumber: e.columnNumber,
    definition: e,
    source: ad(e, t),
  };
}
function ad(e, t) {
  gn(e.columnNumber, t);
  let { startColumn: n } = W(t),
    r = [["colId", String(e.columnNumber - n)]];
  switch (e.kind) {
    case "values":
      return H("filterColumn", r, ud(e));
    case "blank":
      return H("filterColumn", r, cd(e));
    case "custom":
      return H("filterColumn", r, fd(e));
    case "dateGroup":
      return H("filterColumn", r, dd(e));
    case "color":
      return H("filterColumn", r, md(e));
    case "dynamic":
      return H("filterColumn", r, hd(e));
    case "top10":
      return H("filterColumn", r, pd(e));
    case "icon":
      return H("filterColumn", r, gd(e));
    default:
      return K("filterColumn", r);
  }
}
function ud(e) {
  let t = [];
  e.includeBlank !== void 0 && t.push(["blank", e.includeBlank ? "1" : "0"]);
  let n = e.values.map((r) => K("filter", [["val", r]]));
  return n.length === 0 ? K("filters", t) : H("filters", t, n.join(""));
}
function cd(e) {
  return K("filters", [["blank", e.mode === "blank" ? "1" : "0"]]);
}
function fd(e) {
  let t = [];
  e.join === "and" && t.push(["and", "1"]);
  let n = e.conditions.map((r) => K("customFilter", bd(r)));
  return H("customFilters", t, n.join(""));
}
function dd(e) {
  let t = e.items.map((n) => {
    let r = [
      ["year", String(n.year)],
      ["dateTimeGrouping", n.dateTimeGrouping],
    ];
    return (
      it(r, "month", n.month),
      it(r, "day", n.day),
      it(r, "hour", n.hour),
      it(r, "minute", n.minute),
      it(r, "second", n.second),
      K("dateGroupItem", r)
    );
  });
  return H("filters", [], t.join(""));
}
function md(e) {
  return K("colorFilter", [
    ["dxfId", String(e.dxfId)],
    ["cellColor", e.cellColor ? "1" : "0"],
  ]);
}
function hd(e) {
  let t = [["type", e.type]];
  return (
    it(t, "val", e.val),
    it(t, "maxVal", e.maxVal),
    vo(t, "valIso", e.valIso),
    vo(t, "maxValIso", e.maxValIso),
    K("dynamicFilter", t)
  );
}
function pd(e) {
  let t = [
    ["top", e.top ? "1" : "0"],
    ["percent", e.percent ? "1" : "0"],
    ["val", String(e.value)],
  ];
  return (it(t, "filterVal", e.filterValue), K("top10", t));
}
function gd(e) {
  let t = [];
  return (
    vo(t, "iconSet", e.iconSet),
    e.iconId !== void 0 && t.push(["iconId", String(e.iconId)]),
    K("iconFilter", t)
  );
}
function bd(e) {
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
        ["val", `*${qn(e.value)}*`],
      ];
    case "notContains":
      return [
        ["operator", "notEqual"],
        ["val", `*${qn(e.value)}*`],
      ];
    case "beginsWith":
      return [
        ["operator", "equal"],
        ["val", `${qn(e.value)}*`],
      ];
    case "endsWith":
      return [
        ["operator", "equal"],
        ["val", `*${qn(e.value)}`],
      ];
  }
}
function Io(e) {
  let t = X(e.range),
    { startRow: n, endRow: r } = W(t),
    o = e.conditions.map((i) =>
      K("sortCondition", [
        ["ref", ae(n, i.columnNumber, r, i.columnNumber)],
        ...(i.descending ? [["descending", "1"]] : []),
      ]),
    );
  return H("sortState", [["ref", t]], o.join(""));
}
function xt(e, t, n) {
  let r = X(e),
    o = [...n],
    i = o.findIndex(([l]) => l === "ref");
  i === -1 ? o.push(["ref", r]) : (o[i] = ["ref", r]);
  let s = t.map((l) => l.source).join("");
  return s.length === 0 ? K("autoFilter", o) : H("autoFilter", o, s);
}
function hn(e, t) {
  let n = w(e, "autoFilter");
  if (n) return E(e, n, t);
  let r = ve(e, [...zs]);
  return e.slice(0, r) + t + e.slice(r);
}
function Ks(e, t) {
  let n = w(e, "sortState");
  if (!t) return n ? E(e, n, "") : e;
  let r = Io(t);
  if (n) return E(e, n, r);
  let o = w(e, "autoFilter");
  if (!o) {
    let i = ve(e, [...zs]);
    return e.slice(0, i) + r + e.slice(i);
  }
  return e.slice(0, o.end) + r + e.slice(o.end);
}
function Ao(e, t) {
  let n = w(e, "autoFilter");
  if (n) return E(e, n, t);
  let r = w(e, "table");
  if (!r) throw new p("Table XML is missing <table>");
  let o = He(r.innerXml ?? ""),
    i = o.length > 0 ? Bt(r) + o[0].start : Bt(r);
  return e.slice(0, i) + t + e.slice(i);
}
function Sd(e) {
  let t = w(e, "table");
  if (!t) return null;
  let n = b(t, "ref");
  return n ? X(n) : null;
}
function xd(e) {
  return {
    range: X(e),
    autoFilterAttributes: [],
    rootItems: [],
    sortState: null,
    sortStateLocation: null,
  };
}
function Ys(e) {
  let t = X(e.range),
    n = new Set(),
    r = [...e.columns]
      .map((i) => wd(i, t))
      .sort((i, s) => i.columnNumber - s.columnNumber);
  for (let i of r) {
    if (n.has(i.columnNumber))
      throw new p(`Duplicate autoFilter column: ${i.columnNumber}`);
    n.add(i.columnNumber);
  }
  let o = e.sortState ? yd(e.sortState, t) : null;
  return { range: t, columns: r, sortState: o };
}
function wd(e, t) {
  switch ((gn(e.columnNumber, t), e.kind)) {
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
function yd(e, t) {
  let n = X(e.range);
  for (let r of e.conditions) gn(r.columnNumber, t);
  return { range: n, conditions: e.conditions.map((r) => ({ ...r })) };
}
function gn(e, t) {
  if (!er(e, t)) throw new p(`AutoFilter column ${e} is outside range ${X(t)}`);
}
function er(e, t) {
  let { startColumn: n, endColumn: r } = W(t);
  return e >= n && e <= r;
}
function Qs(e, t) {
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
function Js(e, t) {
  let n = e.findIndex((r) => r.kind === "raw");
  e.splice(n === -1 ? e.length : n, 0, t);
}
function Cd(e, t, n, r, o, i) {
  let s = R(e.attributesSource),
    l = s.findIndex(([d]) => d === "colId");
  if (l === -1) return e.source;
  let a = Number(s[l]?.[1] ?? "");
  if (!Number.isInteger(a) || a < 0) return e.source;
  let u = t + a,
    c = i === "shift" ? Rd(u, r, o) : Td(u, r, o);
  if (c === null || c < n) return null;
  let f = [...s];
  return (
    (f[l] = ["colId", String(c - n)]),
    e.innerXml === null
      ? K("filterColumn", f)
      : H("filterColumn", f, e.innerXml)
  );
}
function kd(e, t) {
  let n = R(e.attributesSource),
    r = n.findIndex(([l]) => l === "ref");
  if (r === -1) return null;
  let o = n[r]?.[1] ?? "",
    i = t(X(o));
  if (i === null) return null;
  let s = [...n];
  return (
    (s[r] = ["ref", i]),
    e.innerXml === null
      ? K("sortCondition", s)
      : H("sortCondition", s, e.innerXml)
  );
}
function vd(e, t, n) {
  let r = w(e, "filterColumn");
  if (!r) return e;
  let { startColumn: o } = W(n),
    s = [...R(r.attributesSource)],
    l = s.findIndex(([u]) => u === "colId"),
    a = String(t - o);
  return (
    l === -1 ? s.push(["colId", a]) : (s[l] = ["colId", a]),
    r.innerXml === null
      ? K("filterColumn", s)
      : H("filterColumn", s, r.innerXml)
  );
}
function el(e, t) {
  let n = X(t),
    { startRow: r, endRow: o } = W(n),
    i = He(e.innerXml ?? ""),
    s = 0,
    l = i
      .map((a) => {
        if (a.tagName !== "sortCondition") return a.source;
        let u = b(a, "ref");
        if (!u) return null;
        let { startColumn: c } = W(X(u));
        if (!er(c, n)) return null;
        s += 1;
        let d = [...R(a.attributesSource)],
          m = d.findIndex(([g]) => g === "ref"),
          h = ae(r, c, o, c);
        return (
          m === -1 ? d.push(["ref", h]) : (d[m] = ["ref", h]),
          a.innerXml === null
            ? K("sortCondition", d)
            : H("sortCondition", d, a.innerXml)
        );
      })
      .filter((a) => a !== null)
      .join("");
  return s === 0 ? null : Zn(e, "sortState", n, l);
}
function Zn(e, t, n, r) {
  let o = R(e.attributesSource),
    i = o.findIndex(([l]) => l === "ref"),
    s = [...o];
  return (
    i === -1 ? s.push(["ref", n]) : (s[i] = ["ref", n]),
    r === null || r.length === 0 ? K(t, s) : H(t, s, r)
  );
}
function Rd(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function Td(e, t, n) {
  return t <= 0 || n <= 0
    ? e
    : e >= t && e <= t + n - 1
      ? null
      : e > t + n - 1
        ? e - n
        : e;
}
function it(e, t, n) {
  n !== void 0 && e.push([t, String(n)]);
}
function vo(e, t, n) {
  n !== void 0 && e.push([t, n]);
}
function ot(e, t) {
  let n = b(e, t);
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isInteger(r) ? r : null;
}
function Kn(e, t) {
  let n = b(e, t);
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isFinite(r) ? r : null;
}
function Ut(e) {
  return e === void 0 ? null : e === "1" || e.toLowerCase() === "true";
}
function Id(e) {
  return (
    e === "year" ||
    e === "month" ||
    e === "day" ||
    e === "hour" ||
    e === "minute" ||
    e === "second"
  );
}
function qn(e) {
  return e.replaceAll("~", "~~").replaceAll("*", "~*").replaceAll("?", "~?");
}
function Gn(e) {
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
function He(e) {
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
    if (!Nd(e, r + 1 + i.length)) {
      n = r + 1 + i.length;
      continue;
    }
    let s = Ad(e, r + 1);
    if (s === -1) break;
    let l = e.slice(r + 1 + i.length, s);
    if (Fd(l)) {
      (t.push({
        attributesSource: Ds(l),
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
      attributesSource: Ds(l),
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
function Ad(e, t) {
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
function Ds(e) {
  let t = e.length;
  for (; t > 0 && mn(e.charCodeAt(t - 1));) t -= 1;
  if (t > 0 && e.charCodeAt(t - 1) === 47)
    for (t -= 1; t > 0 && mn(e.charCodeAt(t - 1));) t -= 1;
  let n = 0;
  for (; n < t && mn(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function Nd(e, t) {
  if (t >= e.length) return !0;
  let n = e.charCodeAt(t);
  return n === 47 || n === 62 || mn(n);
}
function Fd(e) {
  let t = e.length - 1;
  for (; t >= 0 && mn(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function mn(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
var Md = ["hyperlink"],
  Ed = [
    "conditionalFormatting",
    "dataValidation",
    "selection",
    "protectedRange",
    "ignoredError",
  ],
  Xd = [
    ["selection", "activeCell"],
    ["pane", "topLeftCell"],
  ];
function Mo(e, t, n, r, o, i, s) {
  let a = R(t.attributesSource).map(([d, m]) =>
      d === "r"
        ? [d, String(wt(Number(m), i, s))]
        : d === "spans"
          ? [d, Bd(m, r, o)]
          : [d, m],
    ),
    u = `<row ${k(a)}>`,
    c = "",
    f = t.innerStart;
  for (let d of t.cells)
    ((c += e.slice(f, d.start)),
      (c += Pd(e.slice(d.start, d.end), d, n, r, o, i, s)),
      (f = d.end));
  return ((c += e.slice(f, t.innerEnd)), `${u}${c}</row>`);
}
function ol(e, t, n, r, o) {
  let i = sr(t.rowNumber, r, o),
    s = R(t.attributesSource)
      .filter(([u]) => u !== "r")
      .map(([u, c]) => [u, c]),
    l = [["r", String(i)], ...s];
  if (t.selfClosing || t.cells.length === 0) return `<row ${k(l)}/>`;
  let a = t.cells.map((u) => $d(e.slice(u.start, u.end), u, n, r, o));
  return `<row ${k(l)}>${a.join("")}</row>`;
}
function il(e, t, n, r, o) {
  let i = t.cells
      .filter((c) => !Eo(c.columnNumber, r, o))
      .map((c) => ({
        columnNumber: ir(c.columnNumber, r, o),
        xml: Wd(e.slice(c.start, c.end), c, n, r, o),
      })),
    s = R(t.attributesSource)
      .filter(([c]) => c !== "spans")
      .map(([c, f]) => [c, f]);
  if (i.length === 0) return `<row ${k(s)}/>`;
  let l = [...s],
    a = l.findIndex(([c]) => c === "spans"),
    u = `${i[0].columnNumber}:${i[i.length - 1].columnNumber}`;
  return (
    a === -1 ? l.push(["spans", u]) : (l[a] = ["spans", u]),
    `<row ${k(l)}>${i.map((c) => c.xml).join("")}</row>`
  );
}
function sl(e, t, n) {
  return _t(e, t, n, 0, 0);
}
function ll(e, t, n) {
  return _t(e, 0, 0, t, n);
}
function al(e, t, n) {
  return jt(e, t, n, 0, 0);
}
function ul(e, t, n) {
  return jt(e, 0, 0, t, n);
}
function _t(e, t, n, r, o) {
  let { startRow: i, endRow: s, startColumn: l, endColumn: a } = W(e);
  return ae(wt(i, r, o), Ht(l, t, n), wt(s, r, o), Ht(a, t, n));
}
function jt(e, t, n, r, o) {
  let { startRow: i, endRow: s, startColumn: l, endColumn: a } = W(e),
    u = tr(l, a, t, n),
    c = tr(i, s, r, o);
  return !u || !c ? null : ae(c.start, u.start, c.end, u.end);
}
function bn(e, t, n, r, o, i) {
  let s = (a) => (i === "shift" ? _t(a, t, n, r, o) : jt(a, t, n, r, o)),
    l = e;
  ((l = ke(l, "autoFilter", (a) => Qn(a, s, t, n, i) ?? "")),
    (l = ke(l, "sortState", (a) => Jn(a, s) ?? "")));
  for (let a of Md) l = tl(l, a, "ref", !1, s);
  for (let a of Ed) l = tl(l, a, "sqref", !0, s);
  for (let [a, u] of Xd) l = Vd(l, a, u, i, t, n, r, o);
  return (
    (l = zd(l, "dataValidations", "dataValidation", "count")),
    (l = Ld(l, "hyperlinks", "hyperlink")),
    l
  );
}
function qt(e, t, n, r, o, i, s = !0) {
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
      let [T, F, ie, $, Z, te, se, de, le, me, _] = d;
      if (!nr(F, t, s, m) || (se !== void 0 && !yt(se, t))) {
        ((l += T), (a += T.length));
        continue;
      }
      let ne = Ht(ze($), n, r),
        he = Ht(ze(le), n, r),
        Qe = wt(Number(te), o, i),
        Be = wt(Number(_), o, i),
        Ce = `${F ?? ""}${ie}${pe(ne)}${Z}${Qe}`,
        gt = `${se ?? ""}${de}${pe(he)}${me}${Be}`;
      ((l += `${Ce}:${gt}`), (a += T.length));
      continue;
    }
    let h = f.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!h) {
      ((l += c), (a += 1));
      continue;
    }
    let [g, S, x, y, C, I] = h;
    if (!nr(S, t, s, m)) {
      ((l += g), (a += g.length));
      continue;
    }
    let P = ze(y),
      B = Ht(P, n, r),
      L = wt(Number(I), o, i);
    ((l += `${S ?? ""}${x}${pe(B)}${C}${String(L)}`), (a += g.length));
  }
  return l;
}
function Ct(e, t, n) {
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
      let f = Hd(e, o);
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
    if (u && nl(a)) {
      let [f, d, m, h, g, S, x, y, C, I, P] = u,
        B = Fo(d, m, h, g, S, t, n),
        L = Fo(x, y, C, I, P, t, n);
      ((r += B === null || L === null ? "#REF!" : `${B}:${L}`),
        (o += f.length));
      continue;
    }
    let c = l.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (c && nl(a)) {
      let [f, d, m, h, g, S] = c,
        x = Fo(d, m, h, g, S, t, n);
      ((r += x ?? "#REF!"), (o += f.length));
      continue;
    }
    ((r += s), (o += 1));
  }
  return r;
}
function Gt(e, t, n, r, o, i, s = !0) {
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
      let [L, T, F, ie, $, Z, te, se, de, le, me] = d,
        _ = e[a - 1];
      if (!nr(T, t, s, _) || (te !== void 0 && !yt(te, t))) {
        ((l += L), (a += L.length));
        continue;
      }
      let ne = tr(ze(ie), ze(de), n, r),
        he = tr(Number(Z), Number(me), o, i);
      if (!ne || !he) l += "#REF!";
      else {
        let Qe = `${T ?? ""}${F}${pe(ne.start)}${$}${he.start}`,
          Ce = `${te ?? ""}${se}${pe(ne.end)}${le}${he.end}`;
        l += `${Qe}:${Ce}`;
      }
      a += L.length;
      continue;
    }
    let m = f.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!m) {
      ((l += c), (a += 1));
      continue;
    }
    let [h, g, S, x, y, C] = m,
      I = e[a - 1];
    if (!nr(g, t, s, I)) {
      ((l += h), (a += h.length));
      continue;
    }
    let P = ze(x),
      B = Number(C);
    (Eo(P, n, r) || dl(B, o, i)
      ? (l += "#REF!")
      : (l += `${g ?? ""}${S}${pe(ir(P, n, r))}${y}${sr(B, o, i)}`),
      (a += h.length));
  }
  return l;
}
function rr(e, t) {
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
      (yt(d, t) || yt(m, t) ? (n += "#REF!") : (n += f), (r += f.length));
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
    ((n += yt(c, t) ? "#REF!" : u), (r += u.length));
  }
  return n;
}
function or(e, t, n) {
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
      let [x, y, C, I, P, B, L, T, F, ie, $] = a,
        Z = No(y, t, n),
        te = No(L, t, n);
      ((r +=
        Z === y && te === L
          ? x
          : `${Z ?? ""}${C}${I}${P}${B}:${te ?? ""}${T}${F}${ie}${$}`),
        (o += x.length));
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
      S = No(f, t, n);
    ((r += S === f ? c : `${S ?? ""}${d}${m}${h}${g}`), (o += c.length));
  }
  return r;
}
function Pd(e, t, n, r, o, i, s) {
  let a = R(t.attributesSource).map(([m, h]) =>
      m === "r" ? [m, fl(h, r, o, i, s)] : [m, h],
    ),
    u = `<c ${k(a)}`;
  if (!e.includes("</c>")) return `${u}/>`;
  let c = e.indexOf(">") + 1,
    f = e.lastIndexOf("</c>"),
    d = e.slice(c, f);
  return (
    (d = ke(d, "f", (m) => {
      let g = R(m.attributesSource).map(([y, C]) =>
          y === "ref" ? [y, _t(C, r, o, i, s)] : [y, C],
        ),
        S = k(g),
        x = qt(N(m.innerXml ?? ""), n, r, o, i, s);
      return `<f${S ? ` ${S}` : ""}>${A(x)}</f>`;
    })),
    `${u}>${d}</c>`
  );
}
function $d(e, t, n, r, o) {
  let i = R(t.attributesSource).map(([s, l]) => {
    if (s === "r") {
      let { columnNumber: a, rowNumber: u } = j(l);
      return [s, D(sr(u, r, o), a)];
    }
    return [s, l];
  });
  return cl(e, i, n, 0, 0, r, o);
}
function Wd(e, t, n, r, o) {
  let i = R(t.attributesSource).map(([s, l]) => {
    if (s === "r") {
      let { rowNumber: a, columnNumber: u } = j(l);
      return [s, D(a, ir(u, r, o))];
    }
    return [s, l];
  });
  return cl(e, i, n, r, o, 0, 0);
}
function cl(e, t, n, r, o, i, s) {
  let l = `<c ${k(t)}`;
  if (!e.includes("</c>")) return `${l}/>`;
  let a = e.indexOf(">") + 1,
    u = e.lastIndexOf("</c>"),
    c = e.slice(a, u);
  return (
    (c = ke(c, "f", (f) => {
      let m = R(f.attributesSource).map(([S, x]) => {
          if (S === "ref") {
            let y = jt(x, r, o, i, s);
            return y === null ? [S, "#REF!"] : [S, y];
          }
          return [S, x];
        }),
        h = Gt(N(f.innerXml ?? ""), n, r, o, i, s),
        g = k(m);
      return `<f${g ? ` ${g}` : ""}>${A(h)}</f>`;
    })),
    `${l}>${c}</c>`
  );
}
function fl(e, t, n, r, o) {
  let { rowNumber: i, columnNumber: s } = j(e);
  return D(wt(i, r, o), Ht(s, t, n));
}
function Ht(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function wt(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function ir(e, t, n) {
  return t <= 0 || n <= 0 ? e : e > t + n - 1 ? e - n : e;
}
function sr(e, t, n) {
  return t <= 0 || n <= 0 ? e : e > t + n - 1 ? e - n : e;
}
function Eo(e, t, n) {
  return t > 0 && e >= t && e <= t + n - 1;
}
function dl(e, t, n) {
  return t > 0 && e >= t && e <= t + n - 1;
}
function tr(e, t, n, r) {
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
function tl(e, t, n, r, o) {
  let i = new RegExp(`<${J(t)}\\b([^>]*?)(\\/>|>[\\s\\S]*?<\\/${J(t)}>)`, "g");
  return e.replace(i, (s, l, a) => {
    let u = R(l),
      c = u.findIndex(([y]) => y === n);
    if (c === -1) return s;
    let f = u[c]?.[1] ?? "",
      d = Dd(f, r, o);
    if (d === f) return s;
    if (d === null) return "";
    let m = [...u];
    m[c] = [n, d];
    let h = k(m),
      g = h.length > 0 ? `<${t} ${h}` : `<${t}`;
    if (a === "/>") return `${g}/>`;
    let S = `</${t}>`,
      x = a.slice(1, -S.length);
    return `${g}>${x}${S}`;
  });
}
function Dd(e, t, n) {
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
function zd(e, t, n, r) {
  let o = new RegExp(`<${J(t)}\\b([^>]*)>([\\s\\S]*?)<\\/${J(t)}>`, "g");
  return e.replace(o, (i, s, l) => {
    let a = l.match(new RegExp(`<${J(n)}\\b`, "g")) ?? [];
    if (a.length === 0) return "";
    let u = R(s),
      c = u.findIndex(([m]) => m === r),
      f = [...u];
    c === -1 ? f.push([r, String(a.length)]) : (f[c] = [r, String(a.length)]);
    let d = k(f);
    return `<${t}${d ? ` ${d}` : ""}>${l}</${t}>`;
  });
}
function Ld(e, t, n) {
  let r = new RegExp(`<${J(t)}\\b([^>]*)>([\\s\\S]*?)<\\/${J(t)}>`, "g");
  return e.replace(r, (o, i, s) =>
    new RegExp(`<${J(n)}\\b`).test(s) ? o : "",
  );
}
function Vd(e, t, n, r, o, i, s, l) {
  let a = new RegExp(`<${J(t)}\\b([^>]*?)(\\/?>|>[\\s\\S]*?<\\/${J(t)}>)`, "g");
  return e.replace(a, (u, c, f) => {
    let d = R(c),
      m = d.findIndex(([P]) => P === n);
    if (m === -1) return u;
    let h = d[m]?.[1] ?? "",
      g = r === "shift" ? fl(h, o, i, s, l) : Od(h, o, i, s, l);
    if (g === h) return u;
    let S = [...d];
    g === null ? S.splice(m, 1) : (S[m] = [n, g]);
    let x = k(S),
      y = x.length > 0 ? `<${t} ${x}` : `<${t}`;
    if (f === "/>") return `${y}/>`;
    let C = `</${t}>`,
      I = f.slice(1, -C.length);
    return `${y}>${I}${C}`;
  });
}
function Od(e, t, n, r, o) {
  let { rowNumber: i, columnNumber: s } = j(e);
  return Eo(s, t, n) || dl(i, r, o) ? null : D(sr(i, r, o), ir(s, t, n));
}
function Bd(e, t, n) {
  let r = e.match(/^(\d+):(\d+)$/);
  if (!r) return e;
  let o = Number(r[1]),
    i = Number(r[2]);
  return `${o >= t ? o + n : o}:${i >= t ? i + n : i}`;
}
function nr(e, t, n, r) {
  return e ? yt(e, t) : n && !(r && /[A-Za-z0-9_.]/.test(r));
}
function nl(e) {
  return !(e && /[A-Za-z0-9_.]/.test(e));
}
function yt(e, t) {
  if (!e) return !1;
  let n = e.slice(0, -1),
    r =
      n.startsWith("'") && n.endsWith("'")
        ? n.slice(1, -1).replaceAll("''", "'")
        : n;
  return rl(r) === rl(t);
}
function No(e, t, n) {
  return yt(e, t) ? `${Ud(n)}!` : e;
}
function Ud(e) {
  return /^[A-Za-z_][A-Za-z0-9_.]*$/.test(e)
    ? e
    : `'${e.replaceAll("'", "''")}'`;
}
function Hd(e, t) {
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
function Fo(e, t, n, r, o, i, s) {
  let l = t === "$" ? ze(n) : ze(n) + i,
    a = r === "$" ? Number(o) : Number(o) + s;
  return l < 1 || a < 1 ? null : `${e ?? ""}${t}${pe(l)}${r}${String(a)}`;
}
function rl(e) {
  return e.toUpperCase();
}
function Xo(e) {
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
function kt(e, t) {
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
      g = Wo(h),
      S = g.selfClosing,
      x = g.attributesSource,
      y = g.rowNumberText,
      C = S ? m + 1 : t.indexOf("</row>", m + 1);
    if (!y || C === -1) {
      f = m + 1;
      continue;
    }
    let I = Number(y),
      P = S ? C : m + 1,
      B = C,
      L = {
        start: d,
        end: S ? C : C + Jd.length,
        attributesSource: x,
        selfClosing: S,
        rowNumber: I,
        innerStart: P,
        innerEnd: B,
        cells: [],
        cellsByColumn: [],
        maxColumnNumber: 0,
      };
    if (!S) {
      let T = P,
        F = 0,
        ie = !0;
      for (; T < B;) {
        let $ = t.indexOf("<c", T);
        if ($ === -1 || $ >= B) break;
        let Z = t.indexOf(">", $ + 2);
        if (Z === -1 || Z > B) break;
        let te = t.slice($ + 2, Z),
          se = wn(te),
          de = se.selfClosing,
          le = se.attributesSource,
          me = se.addressSource,
          _ = de ? Z + 1 : t.indexOf(hl, Z + 1);
        if (!me || _ === -1) {
          T = Z + 1;
          continue;
        }
        let ne = me.toUpperCase(),
          he = Yd(ne),
          Qe = de ? _ : Z + 1,
          Be = _,
          Ce = se.rawType,
          gt = se.styleIdText === void 0 ? null : Number(se.styleIdText),
          Je = xn(e, Ce, gt, t, Qe, Be),
          bt = {
            address: ne,
            start: $,
            end: de ? _ : _ + hl.length,
            attributesSource: le,
            formulaAttributesSource: Je.formulaAttributesSource,
            innerStart: Qe,
            innerEnd: Be,
            rawType: Ce,
            snapshot: Je.snapshot,
            styleId: gt,
            rowNumber: I,
            columnNumber: he,
          };
        (L.cells.push(bt),
          (L.cellsByColumn[he] = bt),
          he < F && (ie = !1),
          (F = he),
          (T = bt.end));
      }
      ie || L.cells.sort(($, Z) => $.columnNumber - Z.columnNumber);
    }
    (l.set(I, L), a.push(I), I < u && (c = !1), (u = I), (f = L.end));
  }
  return (
    c || a.sort((d, m) => d - m),
    Kd(l, a),
    {
      xml: t,
      rows: l,
      rowNumbers: a,
      usedBounds: Po(l, a),
      sheetDataInnerStart: i,
      sheetDataInnerEnd: s,
    }
  );
}
function Sn(e, t) {
  let { rowNumber: n, columnNumber: r } = $o(t);
  return e.rows.get(n)?.cellsByColumn[r];
}
function _d(e) {
  if (e.length === 0) return { hasUsedCells: !1, maxColumnNumber: 0 };
  let t = -1;
  for (let r = e.length - 1; r >= 0; r -= 1)
    if (ml(e[r]?.snapshot)) {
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
    if (!o || ml(o.snapshot) || o.columnNumber > n + 1) break;
    n = o.columnNumber;
  }
  return { hasUsedCells: !0, maxColumnNumber: n };
}
function Po(e, t) {
  let n = Number.POSITIVE_INFINITY,
    r = 0,
    o = Number.POSITIVE_INFINITY,
    i = 0,
    s = !1;
  for (let l of t) {
    let a = e.get(l);
    if (!a) continue;
    let u = _d(a.cells);
    ((a.maxColumnNumber = u.maxColumnNumber),
      a.maxColumnNumber > 0 &&
        ((o = Math.min(o, a.cells[0]?.columnNumber ?? a.maxColumnNumber)),
        (i = Math.max(i, a.maxColumnNumber))),
      u.hasUsedCells && ((s = !0), (n = Math.min(n, l)), (r = Math.max(r, l))));
  }
  return s ? { minRow: n, maxRow: r, minColumn: o, maxColumn: i } : null;
}
function ml(e) {
  return e !== void 0 && (e.type === "formula" || e.value !== null);
}
function $o(e) {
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
function jd(e, t, n, r, o) {
  if (t === "inlineStr") return r ?? "";
  if (t === "str") return n !== void 0 ? N(n) : o ? "" : null;
  if (t === "s") {
    let s = n;
    return s ? e.getSharedString(Number(s)) : null;
  }
  if (t === "b") return n === "1";
  if (t === "e") return n === void 0 ? null : N(n);
  if (n === void 0) return null;
  let i = Number(n);
  return Number.isFinite(i) ? i : N(n);
}
function xn(e, t, n, r, o, i) {
  let {
      formulaAttributesSource: s,
      formulaSource: l,
      hasSelfClosingValue: a,
      valueSource: u,
    } = Zd(r, o, i),
    c = t === "inlineStr" ? ko(r.slice(o, i)) : null,
    f = l === null ? null : N(l),
    d = jd(e, t, u, c, a),
    m = qd(t, u);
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
function qd(e, t) {
  if (e !== "e" || t === void 0) return null;
  let n = N(t);
  return { code: em[n] ?? null, text: n };
}
function Wo(e) {
  let t = zo(e),
    n = Do(e);
  return { attributesSource: n, rowNumberText: Gd(n, "r"), selfClosing: t };
}
function wn(e) {
  let t = zo(e),
    n = Do(e),
    r,
    o = null,
    i,
    s = 0;
  for (; s < n.length;) {
    for (; s < n.length && Re(n.charCodeAt(s));) s += 1;
    let l = s;
    for (; s < n.length;) {
      let m = n.charCodeAt(s);
      if (m === 61 || Re(m)) break;
      s += 1;
    }
    if (s <= l) break;
    let a = n.slice(l, s);
    for (; s < n.length && Re(n.charCodeAt(s));) s += 1;
    if (n.charCodeAt(s) !== 61) {
      for (; s < n.length && !Re(n.charCodeAt(s));) s += 1;
      continue;
    }
    for (s += 1; s < n.length && Re(n.charCodeAt(s));) s += 1;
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
  for (; t > 0 && Re(e.charCodeAt(t - 1));) t -= 1;
  for (
    e.charCodeAt(t - 1) === 47 && (t -= 1);
    t > 0 && Re(e.charCodeAt(t - 1));
  )
    t -= 1;
  let n = 0;
  for (; n < t && Re(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function zo(e) {
  let t = e.length - 1;
  for (; t >= 0 && Re(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function Gd(e, t) {
  let n = t,
    r = 0;
  for (; r < e.length;) {
    let o = e.indexOf(n, r);
    if (o === -1) return;
    let i = o === 0 ? 32 : e.charCodeAt(o - 1);
    if (Qd(i)) {
      let s = o + n.length;
      for (; s < e.length && Re(e.charCodeAt(s));) s += 1;
      if (e.charCodeAt(s) !== 61) {
        r = o + n.length;
        continue;
      }
      for (s += 1; s < e.length && Re(e.charCodeAt(s));) s += 1;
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
function Zd(e, t, n) {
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
      if (h === 47 || h === 62 || Re(h)) break;
      d += 1;
    }
    let m = e.slice(f, d);
    if (m === "f" || m === "v") {
      let h = zo(e.slice(d, c));
      if ((m === "f" && (r = Do(e.slice(d, c))), m === "v" && h)) s = !0;
      else if (!h) {
        let g = `</${m}>`,
          S = e.indexOf(g, c + 1);
        if (S !== -1 && S < n) {
          let x = e.slice(c + 1, S);
          (m === "f" ? (o = x) : (i = x), (l = S + g.length));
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
function Kd(e, t) {
  let n = new Map(),
    r = [];
  for (let o of t) {
    let i = e.get(o);
    if (i)
      for (let s of i.cells) {
        if (s.formulaAttributesSource.length === 0) continue;
        let l = new Map(R(s.formulaAttributesSource));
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
            c === void 0 && (c = Ct(s.formula, a, u)),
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
function Yd(e) {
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
function Re(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
function Qd(e) {
  return e === 47 || Re(e);
}
var Jd = "</row>",
  hl = "</c>",
  em = {
    "#NULL!": 0,
    "#DIV/0!": 7,
    "#VALUE!": 15,
    "#REF!": 23,
    "#NAME?": 29,
    "#NUM!": 36,
    "#N/A": 42,
    "#GETTING_DATA": 43,
  };
function j(e) {
  return $o(e);
}
function ze(e) {
  let t = 0;
  for (let n of e.toUpperCase()) t = t * 26 + (n.charCodeAt(0) - 64);
  return t;
}
function ge(e) {
  if (typeof e == "number") return (gl(e), e);
  if (!/^[A-Z]+$/i.test(e)) throw new p(`Invalid column label: ${e}`);
  return ze(e.toUpperCase());
}
function tm(e) {
  if (!/^[A-Z]+[1-9]\d*$/i.test(e)) throw new p(`Invalid cell address: ${e}`);
}
function z(e) {
  return (tm(e), e.toUpperCase());
}
function X(e) {
  let { startRow: t, endRow: n, startColumn: r, endColumn: o } = W(e);
  return ae(t, r, n, o);
}
function be(e) {
  let t = e
    .trim()
    .split(/\s+/)
    .filter((n) => n.length > 0)
    .map((n) => X(n));
  if (t.length === 0) throw new p(`Invalid sqref: ${e}`);
  return t.join(" ");
}
function W(e) {
  let t = e.toUpperCase(),
    [n, r = t] = t.split(":");
  if (!n || !r) throw new p(`Invalid range reference: ${e}`);
  let o = j(n),
    i = j(r);
  return {
    startRow: Math.min(o.rowNumber, i.rowNumber),
    endRow: Math.max(o.rowNumber, i.rowNumber),
    startColumn: Math.min(o.columnNumber, i.columnNumber),
    endColumn: Math.max(o.columnNumber, i.columnNumber),
  };
}
function D(e, t) {
  return `${pe(t)}${e}`;
}
function ae(e, t, n, r) {
  let o = D(e, t),
    i = D(n, r);
  return o === i ? o : `${o}:${i}`;
}
function pe(e) {
  gl(e);
  let t = e,
    n = "";
  for (; t > 0;) {
    let r = (t - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (t = Math.floor((t - 1) / 26)));
  }
  return n;
}
function _e(e, t) {
  let n = j(e),
    r = j(t);
  return n.rowNumber - r.rowNumber || n.columnNumber - r.columnNumber;
}
function pl(e, t) {
  let n = W(e),
    r = W(t);
  return (
    n.startRow - r.startRow ||
    n.startColumn - r.startColumn ||
    n.endRow - r.endRow ||
    n.endColumn - r.endColumn
  );
}
function gl(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid column number: ${e}`);
}
function ar() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData></sheetData></worksheet>`;
}
function Sl(e, t, n) {
  let r = e.startsWith("#") ? "#" : "",
    o = r ? e.slice(1) : e,
    i = o.indexOf("!");
  if (i === -1) return e;
  let s = o.slice(0, i),
    l =
      s.startsWith("'") && s.endsWith("'")
        ? s.slice(1, -1).replaceAll("''", "'")
        : s;
  return bl(l) !== bl(t) ? e : `${r}${ur(n)}${o.slice(i)}`;
}
function xl(e, t) {
  for (let n of v(e, "Relationship"))
    if (b(n, "Id") === t) return lr(e, n.source, "");
  return e;
}
function wl(e, t) {
  for (let n of v(e, "Override"))
    if (b(n, "PartName") === `/${t}`) return lr(e, n.source, "");
  return e;
}
function yl(e, t) {
  let n = w(e, "HeadingPairs") !== null,
    r = w(e, "TitlesOfParts") !== null;
  if (!n && !r) return e;
  let o = e;
  if (n) {
    let i = `<HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>${t.length}</vt:i4></vt:variant></vt:vector></HeadingPairs>`,
      s = w(o, "HeadingPairs");
    s && (o = lr(o, s.source, i));
  }
  if (r) {
    let i =
        `<TitlesOfParts><vt:vector size="${t.length}" baseType="lpstr">` +
        t.map((l) => `<vt:lpstr>${A(l)}</vt:lpstr>`).join("") +
        "</vt:vector></TitlesOfParts>",
      s = w(o, "TitlesOfParts");
    s && (o = lr(o, s.source, i));
  }
  return o;
}
function ur(e) {
  return /^[A-Za-z_][A-Za-z0-9_.]*$/.test(e)
    ? e
    : `'${e.replaceAll("'", "''")}'`;
}
function lr(e, t, n) {
  let r = e.indexOf(t);
  if (r === -1) throw new p("XML tag source not found");
  return e.slice(0, r) + n + e.slice(r + t.length);
}
function bl(e) {
  return e.toUpperCase();
}
function cr(e, t, n) {
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function Lo(e, t, n) {
  let r = v(e, t);
  if (r.length === 0) return e;
  let o = "",
    i = 0;
  for (let s of r) ((o += e.slice(i, s.start)), (o += n(s)), (i = s.end));
  return ((o += e.slice(i)), o);
}
function vt(e) {
  return e.toUpperCase();
}
function Cl(e, t) {
  return vt(e) === vt(t);
}
function Rt(e, t) {
  let n = vt(t);
  return e.findIndex((r) => vt(r.name) === n);
}
function Tt(e, t) {
  let n = Zt(e, t);
  if (!n) throw new p(`Sheet not found: ${t}`);
  return n;
}
function Zt(e, t) {
  let n = Rt(e, t);
  return n === -1 ? null : (e[n] ?? null);
}
function Vo(e, t) {
  if (t === null) return null;
  let n = Rt(e, t);
  if (n === -1) throw new p(`Sheet not found: ${t}`);
  return n;
}
function kl(e, t, n) {
  return t.filter((r) => n(e, r.relationshipId) === "visible").length;
}
function vl(e, t) {
  let n = !1,
    r = Lo(e, "f", (o) => {
      let i = N(o.innerXml ?? ""),
        s = t(i);
      if (s === i) return o.source;
      n = !0;
      let l = k(R(o.attributesSource));
      return `<f${l ? ` ${l}` : ""}>${A(s)}</f>`;
    });
  return { changed: n, sheetXml: r };
}
function Rl(e, t, n) {
  let r = !1,
    o = Lo(e, "hyperlink", (i) => {
      let s = R(i.attributesSource),
        l = s.findIndex(([d]) => d === "location");
      if (l === -1) return i.source;
      let a = s[l]?.[1] ?? "",
        u = Sl(a, t, n);
      if (u === a) return i.source;
      r = !0;
      let c = [...s];
      c[l] = ["location", u];
      let f = k(c);
      return `<hyperlink${f ? ` ${f}` : ""}/>`;
    });
  return { changed: r, sheetXml: o };
}
var El = {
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
  nm = Object.keys(El).sort((e, t) => t.length - e.length),
  Oo = class {
    index = 0;
    tokens;
    constructor(t) {
      this.tokens = gm(t);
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
      if ((this.advance(), n !== null || am(o))) {
        let i = Nl(o);
        if (this.match("colon")) {
          let s = this.expect("identifier");
          return {
            kind: "range",
            endAddress: Nl(s.value),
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
  Bo = class {
    workbook;
    astCache = new Map();
    formulaCellCaches = new Map();
    formulaResults = new Map();
    nameResults = new Map();
    activeKeys = [];
    sheets = new Map();
    constructor(t) {
      this.workbook = t;
      for (let n of t.getSheets()) this.sheets.set(vt(n.name), n);
    }
    evaluateFormulaCell(t, n) {
      let r = this.resolveSheetName(t),
        o = cm(r, n),
        i = this.formulaResults.get(o);
      if (i) return i;
      let s = this.getFormulaCellDefinition(r, n);
      if (!s) return Fl(this.requireSheet(r).readCellSnapshot(n));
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
          a = xe(l);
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
          let l = xe(this.evaluateNode(t.arguments[0], n));
          if (l.error !== null) return M(l);
          let a = yn(l) ? 1 : 2;
          return t.arguments[a]
            ? this.evaluateNode(t.arguments[a], n)
            : M({ error: null, value: null });
        }
        case "LEN": {
          if (t.arguments.length !== 1) throw new p("LEN expects one argument");
          let l = xe(this.evaluateNode(t.arguments[0], n));
          return l.error !== null
            ? M(l)
            : M({ error: null, value: Kt(l).length });
        }
        case "NOT": {
          if (t.arguments.length !== 1) throw new p("NOT expects one argument");
          let l = xe(this.evaluateNode(t.arguments[0], n));
          return l.error !== null ? M(l) : M({ error: null, value: !yn(l) });
        }
        case "MATCH":
          return this.evaluateMatchFunction(t, n);
        case "VLOOKUP":
          return this.evaluateVlookupFunction(t, n);
      }
      let o = t.arguments.map((l) => this.evaluateNode(l, n)),
        i = o.flatMap(Wl),
        s = fm(i);
      if (s) return M(s);
      switch (r) {
        case "AND":
          return M({ error: null, value: o.every((l) => yn(xe(l))) });
        case "AVERAGE": {
          let l = fr(o, { ignoreText: !0, includeBlankAsZero: !1 });
          return Array.isArray(l)
            ? l.length === 0
              ? M(ue("#DIV/0!"))
              : M({
                  error: null,
                  value: l.reduce((a, u) => a + u, 0) / l.length,
                })
            : M(l);
        }
        case "CONCAT":
        case "CONCATENATE":
          return M({ error: null, value: i.map(Kt).join("") });
        case "COUNT":
          return M({
            error: null,
            value: i.filter((l) => typeof l.value == "number").length,
          });
        case "COUNTA":
          return M({
            error: null,
            value: i.filter((l) => l.value !== null).length,
          });
        case "MAX": {
          let l = fr(o, { ignoreText: !0, includeBlankAsZero: !1 });
          return Array.isArray(l)
            ? M({ error: null, value: l.length === 0 ? 0 : Math.max(...l) })
            : M(l);
        }
        case "MIN": {
          let l = fr(o, { ignoreText: !0, includeBlankAsZero: !1 });
          return Array.isArray(l)
            ? M({ error: null, value: l.length === 0 ? 0 : Math.min(...l) })
            : M(l);
        }
        case "OR":
          return M({ error: null, value: o.some((l) => yn(xe(l))) });
        case "SUM": {
          let l = fr(o, { ignoreText: !0, includeBlankAsZero: !0 });
          return Array.isArray(l)
            ? M({ error: null, value: l.reduce((a, u) => a + u, 0) })
            : M(l);
        }
        default:
          return M(ue("#NAME?"));
      }
    }
    evaluateMatchFunction(t, n) {
      if (t.arguments.length < 2 || t.arguments.length > 3)
        throw new p("MATCH expects two or three arguments");
      let r = xe(this.evaluateNode(t.arguments[0], n));
      if (r.error !== null) return M(r);
      let o = Tl(this.evaluateNode(t.arguments[1], n)),
        i = sm(o);
      if (!i) return M(ue("#N/A"));
      let s = mm(
        t.arguments[2] ? xe(this.evaluateNode(t.arguments[2], n)) : null,
      );
      if (typeof s != "number") return M(s);
      let l = s === 0 ? Al(i, r) : Il(i, r, s);
      return M(l === -1 ? ue("#N/A") : { error: null, value: l + 1 });
    }
    evaluateVlookupFunction(t, n) {
      if (t.arguments.length < 3 || t.arguments.length > 4)
        throw new p("VLOOKUP expects three or four arguments");
      let r = xe(this.evaluateNode(t.arguments[0], n));
      if (r.error !== null) return M(r);
      let o = Tl(this.evaluateNode(t.arguments[1], n)),
        i = dm(xe(this.evaluateNode(t.arguments[2], n)), o.width);
      if (typeof i != "number") return M(i);
      let s = hm(
        t.arguments[3] ? xe(this.evaluateNode(t.arguments[3], n)) : null,
      );
      if (typeof s != "boolean") return M(s);
      let l = lm(o, 0),
        a = s ? Il(l, r, 1) : Al(l, r);
      return M(a === -1 ? ue("#N/A") : zl(o, a, i - 1));
    }
    evaluateName(t, n) {
      let r = `name:${n}:${t.name.toUpperCase()}`,
        o = this.nameResults.get(r);
      if (o) return o;
      let i =
        this.workbook.getDefinedName(t.name, n) ??
        this.workbook.getDefinedName(t.name);
      if (i === null) return M(ue("#NAME?"));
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
          return M({ error: null, value: t.value });
        case "error":
          return M(ue(t.errorText));
        case "function":
          return this.evaluateFunction(t, n);
        case "name":
          return this.evaluateName(t, n);
        case "number":
          return M({ error: null, value: t.value });
        case "range":
          return rm(this, t.sheetName ?? n, t.startAddress, t.endAddress);
        case "reference":
          return M(this.readCellValue(t.sheetName ?? n, t.address));
        case "string":
          return M({ error: null, value: t.value });
        case "unary":
          return M(im(t.operator, xe(this.evaluateNode(t.operand, n))));
        case "binary":
          return M(
            om(
              t.operator,
              xe(this.evaluateNode(t.left, n)),
              xe(this.evaluateNode(t.right, n)),
            ),
          );
      }
    }
    getFormulaCellDefinition(t, n) {
      return this.getFormulaCellsForSheet(t).get(z(n));
    }
    getFormulaCellsForSheet(t) {
      let n = this.formulaCellCaches.get(t);
      if (n) return n;
      let r = this.requireSheet(t);
      r.finalizeBatchWrite();
      let o = this.workbook.readEntryText(r.path),
        i = kt(this.workbook, o);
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
      return n || ((n = new Oo(t).parse()), this.astCache.set(t, n), n);
    }
    leaveStack(t) {
      if (this.activeKeys.pop() !== t)
        throw new p("Formula evaluation stack became inconsistent");
    }
    readCellValue(t, n) {
      let r = this.resolveSheetName(t),
        o = z(n),
        s = this.requireSheet(r).readCellSnapshot(o);
      return s.formula !== null ? this.evaluateFormulaCell(r, o) : Fl(s);
    }
    requireSheet(t) {
      let n = this.sheets.get(vt(t));
      if (!n) throw new p(`Sheet not found during formula evaluation: ${t}`);
      return n;
    }
    resolveSheetName(t) {
      return this.requireSheet(t).name;
    }
  };
function Xl(e, t, n) {
  let r = z(n),
    o = t.readCellSnapshot(r);
  if (o.formula === null) return o;
  let i = Ho(e);
  return (
    i.evaluateFormulaCell(t.name, r),
    Uo(e, i.getFormulaResults()),
    t.readCellSnapshot(r)
  );
}
function Pl(e, t) {
  let n = Ho(e);
  for (let r of n.listFormulaAddresses(t.name))
    n.evaluateFormulaCell(t.name, r);
  return Uo(e, n.getFormulaResults(), new Set([t.name]));
}
function $l(e) {
  let t = Ho(e),
    n = new Set(e.getSheetNames());
  for (let r of n)
    for (let o of t.listFormulaAddresses(r)) t.evaluateFormulaCell(r, o);
  return Uo(e, t.getFormulaResults(), n);
}
function Uo(e, t, n) {
  let r = 0;
  return (
    e.batch((o) => {
      for (let [i, s] of t) {
        let { address: l, sheetName: a } = Ml(i),
          u = o.getSheet(a),
          c = u.readCellSnapshot(l);
        um(c, s) &&
          ((r += 1), u.applyRecalculatedFormulaValue(l, s.value, s.error));
      }
    }),
    {
      cells: t.size,
      sheets:
        n?.size ?? new Set([...t.keys()].map((o) => Ml(o).sheetName)).size,
      updated: r,
    }
  );
}
function fr(e, t) {
  let n = [];
  for (let r of e.flatMap(Wl)) {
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
    if (!t.ignoreText) return ue("#VALUE!");
  }
  return n;
}
function rm(e, t, n, r) {
  let o = j(n),
    i = j(r),
    s = W(
      `${D(o.rowNumber, o.columnNumber)}:${D(i.rowNumber, i.columnNumber)}`,
    ),
    l = s.endColumn - s.startColumn + 1,
    a = s.endRow - s.startRow + 1,
    u = [];
  for (let c = s.startRow; c <= s.endRow; c += 1)
    for (let f = s.startColumn; f <= s.endColumn; f += 1)
      u.push(e.evaluateFormulaCell(t, D(c, f)));
  return Ll(u, l, a);
}
function Ho(e) {
  for (let t of e.getSheets()) t.finalizeBatchWrite();
  return new Bo(e);
}
function xe(e) {
  return e.kind === "scalar"
    ? e.value
    : e.values.length === 1
      ? e.values[0]
      : ue("#VALUE!");
}
function om(e, t, n) {
  if (t.error !== null) return t;
  if (n.error !== null) return n;
  if (e === "&") return { error: null, value: Kt(t) + Kt(n) };
  if (
    e === "=" ||
    e === "<>" ||
    e === "<" ||
    e === ">" ||
    e === "<=" ||
    e === ">="
  ) {
    let i = Dl(t, n);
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
  let r = It(t);
  if (r.error !== null) return r;
  let o = It(n);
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
        ? ue("#DIV/0!")
        : { error: null, value: r.value / o.value };
    case "^":
      return { error: null, value: r.value ** o.value };
    default:
      throw new p(`Unsupported binary operator: ${e}`);
  }
}
function im(e, t) {
  if (t.error !== null) return t;
  let n = It(t);
  return n.error !== null
    ? n
    : { error: null, value: e === "-" ? -n.value : n.value };
}
function Wl(e) {
  return e.kind === "range" ? e.values : [e.value];
}
function Tl(e) {
  return e.kind === "range" ? e : Ll([e.value], 1, 1);
}
function sm(e) {
  return e.width === 1 || e.height === 1 ? e.values : null;
}
function lm(e, t) {
  let n = [];
  for (let r = 0; r < e.height; r += 1) n.push(zl(e, r, t));
  return n;
}
function Il(e, t, n) {
  let r = -1,
    o;
  for (let [i, s] of e.entries()) {
    if (s.error !== null) continue;
    let l = dr(s, t);
    (n > 0 && l > 0) ||
      (n < 0 && l < 0) ||
      ((o === void 0 || (n > 0 && dr(s, o) >= 0) || (n < 0 && dr(s, o) <= 0)) &&
        ((r = i), (o = s)));
  }
  return r;
}
function Al(e, t) {
  for (let [n, r] of e.entries())
    if (r.error === null && dr(r, t) === 0) return n;
  return -1;
}
function am(e) {
  return /^\$?[A-Z]+\$?\d+$/i.test(e);
}
function um(e, t) {
  let n = t.error?.text ?? null;
  return (e.error?.text ?? null) !== n ? !0 : e.value !== t.value;
}
function ue(e) {
  return { error: { code: El[e] ?? null, text: e }, value: e };
}
function cm(e, t) {
  return `${e}::${z(t)}`;
}
function Nl(e) {
  return z(e.replaceAll("$", ""));
}
function Fl(e) {
  return e.error !== null
    ? { error: e.error, value: e.error.text }
    : { error: null, value: e.value };
}
function M(e) {
  return { kind: "scalar", value: e };
}
function Dl(e, t) {
  if (e.value === null && t.value === null) return 0;
  let n = It(e, !0),
    r = It(t, !0);
  return n.error === null && r.error === null
    ? n.value - r.value
    : pm(Kt(e), Kt(t));
}
function dr(e, t) {
  return Dl(e, t);
}
function Ml(e) {
  let t = e.indexOf("::");
  return { address: e.slice(t + 2), sheetName: e.slice(0, t) };
}
function Kt(e) {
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
function yn(e) {
  if (e.value === null) return !1;
  if (typeof e.value == "boolean") return e.value;
  if (typeof e.value == "number") return e.value !== 0;
  let t = e.value.trim().toUpperCase();
  if (t === "TRUE") return !0;
  if (t === "FALSE" || t.length === 0) return !1;
  let n = Number(t);
  return Number.isFinite(n) ? n !== 0 : !0;
}
function fm(e) {
  return e.find((t) => t.error !== null) ?? null;
}
function zl(e, t, n) {
  return e.values[t * e.width + n];
}
function Ll(e, t, n) {
  return { height: n, kind: "range", values: e, width: t };
}
function dm(e, t) {
  if (e.error !== null) return e;
  let n = It(e);
  if (
    n.error !== null ||
    typeof n.value != "number" ||
    !Number.isFinite(n.value)
  )
    return ue("#VALUE!");
  let r = Math.trunc(n.value);
  return r < 1 ? ue("#VALUE!") : r > t ? ue("#REF!") : r;
}
function mm(e) {
  if (e === null) return 1;
  if (e.error !== null) return e;
  let t = It(e);
  return t.error !== null ||
    typeof t.value != "number" ||
    !Number.isFinite(t.value)
    ? ue("#VALUE!")
    : t.value === 0
      ? 0
      : t.value > 0
        ? 1
        : -1;
}
function hm(e) {
  return e === null ? !0 : e.error !== null ? e : yn(e);
}
function pm(e, t) {
  let n = e.toUpperCase(),
    r = t.toUpperCase();
  return n < r ? -1 : n > r ? 1 : 0;
}
function It(e, t = !1) {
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
      ? { error: ue("#VALUE!").error, value: null }
      : ue("#VALUE!");
}
function gm(e) {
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
    let o = nm.find((l) => e.slice(n, n + l.length).toUpperCase() === l);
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
function O(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid row number: ${e}`);
}
function lt(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid column number: ${e}`);
}
function Cn(e) {
  if (!Number.isInteger(e) || e < 1) throw new p(`Invalid insert count: ${e}`);
}
function Y(e, t) {
  if (typeof e == "string") {
    if (t !== void 0)
      throw new p("Column argument is not allowed when address is a string");
    return z(e);
  }
  if ((O(e), t === void 0)) throw new p(`Missing column index for row: ${e}`);
  return D(e, ge(t));
}
function kn(e) {
  return {
    address: e.address,
    rowNumber: e.rowNumber,
    columnNumber: e.columnNumber,
    ...e.snapshot,
  };
}
function _o(e) {
  return e.replace(/>\s*<\/row>$/, "></row>");
}
function Ol(e, t, n, r) {
  if (typeof e == "string") {
    if (typeof t != "string")
      throw new p("Missing target address for copyStyle");
    return { sourceAddress: Y(e), targetAddress: Y(t) };
  }
  if (n === void 0 || r === void 0)
    throw new p("Missing target row or column for copyStyle");
  return { sourceAddress: Y(e, t), targetAddress: Y(n, r) };
}
function mr(e) {
  let t = hr(e.usedBounds),
    n = w(e.xml, "dimension");
  if (!t) return n ? E(e.xml, n, "") : e.xml;
  let r = `<dimension ref="${t}"/>`;
  if (n) return E(e.xml, n, r);
  let o = w(e.xml, "worksheet");
  if (!o) throw new p("Worksheet is missing opening tag");
  let i = Bt(o);
  return e.xml.slice(0, i) + r + e.xml.slice(i);
}
function hr(e) {
  return e ? ae(e.minRow, e.minColumn, e.maxRow, e.maxColumn) : null;
}
var jo =
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink";
var bm = [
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
  Sm = [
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
  xm = [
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
function Bl(e) {
  let t = w(e, "autoFilter");
  if (!t) return null;
  let n = b(t, "ref");
  return n ? X(n) : null;
}
function Ul(e) {
  let t = e,
    n = w(t, "autoFilter");
  n && (t = E(t, n, ""));
  let r = w(t, "sortState");
  return (r && (t = E(t, r, "")), t);
}
function Hl(e) {
  let t = w(e, "dataValidations");
  return !t || t.innerXml === null
    ? []
    : Zo(t.innerXml)
        .map((n) => {
          let r = b(n, "sqref");
          if (!r) return null;
          let o = b(n, "errorTitle"),
            i = b(n, "error"),
            s = b(n, "promptTitle"),
            l = b(n, "prompt"),
            a = w(n.innerXml ?? "", "formula1")?.innerXml,
            u = w(n.innerXml ?? "", "formula2")?.innerXml;
          return {
            range: be(r),
            type: b(n, "type") ?? null,
            operator: b(n, "operator") ?? null,
            allowBlank: ee(b(n, "allowBlank")),
            showInputMessage: ee(b(n, "showInputMessage")),
            showErrorMessage: ee(b(n, "showErrorMessage")),
            showDropDown: ee(b(n, "showDropDown")),
            errorStyle: b(n, "errorStyle") ?? null,
            errorTitle: o ? N(o) : null,
            error: i ? N(i) : null,
            promptTitle: s ? N(s) : null,
            prompt: l ? N(l) : null,
            imeMode: b(n, "imeMode") ?? null,
            formula1: a ? N(a) : null,
            formula2: u ? N(u) : null,
          };
        })
        .filter((n) => n !== null);
}
function _l(e, t) {
  let n = [["sqref", be(e)]];
  (at(n, "type", t.type),
    at(n, "operator", t.operator),
    pr(n, "allowBlank", t.allowBlank),
    pr(n, "showInputMessage", t.showInputMessage),
    pr(n, "showErrorMessage", t.showErrorMessage),
    pr(n, "showDropDown", t.showDropDown),
    at(n, "errorStyle", t.errorStyle),
    at(n, "errorTitle", t.errorTitle),
    at(n, "error", t.error),
    at(n, "promptTitle", t.promptTitle),
    at(n, "prompt", t.prompt),
    at(n, "imeMode", t.imeMode));
  let r = [];
  return (
    t.formula1 !== void 0 && r.push(`<formula1>${A(t.formula1)}</formula1>`),
    t.formula2 !== void 0 && r.push(`<formula2>${A(t.formula2)}</formula2>`),
    r.length === 0
      ? `<dataValidation ${k(n)}/>`
      : `<dataValidation ${k(n)}>${r.join("")}</dataValidation>`
  );
}
function jl(e, t, n) {
  let r = be(n),
    o = w(e, "dataValidations"),
    i = (
      (o?.innerXml ?? "")
        ? Zo(o?.innerXml ?? "").map((a) => ({
            range: be(b(a, "sqref") ?? ""),
            xml: a.source,
          }))
        : []
    ).filter((a) => a.range !== r);
  i.push({ range: r, xml: t });
  let s = rt(
    "dataValidations",
    o?.attributesSource ?? "",
    "count",
    i.map((a) => a.xml),
  );
  if (o) return E(e, o, s);
  let l = ve(e, bm);
  return e.slice(0, l) + s + e.slice(l);
}
function ql(e, t) {
  let n = be(t),
    r = w(e, "dataValidations");
  if (!r || r.innerXml === null) return e;
  let o = Zo(r.innerXml).filter((s) => be(b(s, "sqref") ?? "") !== n),
    i =
      o.length === 0
        ? ""
        : rt(
            "dataValidations",
            r.attributesSource,
            "count",
            o.map((s) => s.source),
          );
  return E(e, r, i);
}
function Gl(e) {
  let t = w(e, "sheetProtection");
  return t
    ? {
        autoFilter: ee(b(t, "autoFilter")),
        deleteColumns: ee(b(t, "deleteColumns")),
        deleteRows: ee(b(t, "deleteRows")),
        formatCells: ee(b(t, "formatCells")),
        formatColumns: ee(b(t, "formatColumns")),
        formatRows: ee(b(t, "formatRows")),
        insertColumns: ee(b(t, "insertColumns")),
        insertHyperlinks: ee(b(t, "insertHyperlinks")),
        insertRows: ee(b(t, "insertRows")),
        objects: ee(b(t, "objects")),
        passwordHash: b(t, "password") ?? null,
        pivotTables: ee(b(t, "pivotTables")),
        scenarios: ee(b(t, "scenarios")),
        selectLockedCells: ee(b(t, "selectLockedCells")),
        selectUnlockedCells: ee(b(t, "selectUnlockedCells")),
        sheet: ee(b(t, "sheet")) ?? !0,
        sort: ee(b(t, "sort")),
      }
    : null;
}
function Zl(e, t = {}) {
  let n = [["sheet", "1"]];
  for (let s of xm) {
    if (s === "sheet") continue;
    let l = t[s];
    l !== void 0 && n.push([s, l ? "1" : "0"]);
  }
  t.passwordHash !== void 0 && n.push(["password", t.passwordHash]);
  let r = `<sheetProtection ${k(n)}/>`,
    o = w(e, "sheetProtection");
  if (o) return E(e, o, r);
  let i = ve(e, Sm);
  return e.slice(0, i) + r + e.slice(i);
}
function Kl(e) {
  let t = w(e, "sheetProtection");
  return t ? E(e, t, "") : e;
}
function Yl(e, t) {
  return v(e, "hyperlink")
    .map((n) => {
      let r = b(n, "ref"),
        o = b(n, "r:id"),
        i = b(n, "location"),
        s = b(n, "tooltip") ?? null;
      if (!r) return null;
      if (o) {
        let l = t.get(o);
        return l
          ? { address: z(r), target: l, tooltip: s, type: "external" }
          : null;
      }
      return i
        ? { address: z(r), target: i, tooltip: s, type: "internal" }
        : null;
    })
    .filter((n) => n !== null);
}
function Ql(e) {
  let t = new Map();
  for (let n of v(e, "Relationship")) {
    if (!n.selfClosing) continue;
    let r = b(n, "Id"),
      o = b(n, "Type"),
      i = b(n, "Target");
    !r || !o || !i || o !== jo || t.set(r, N(i));
  }
  return t;
}
function qo(e, t) {
  let n = z(t);
  for (let r of v(e, "hyperlink")) {
    let o = b(r, "ref");
    if (!(!o || z(o) !== n)) return b(r, "r:id") ?? null;
  }
  return null;
}
function Jl(e, t, n) {
  let r = [
    ["ref", e],
    ["location", t],
  ];
  return (n && r.push(["tooltip", n]), `<hyperlink ${k(r)}/>`);
}
function ea(e, t, n) {
  let r = [
    ["ref", e],
    ["r:id", t],
  ];
  return (n && r.push(["tooltip", n]), `<hyperlink ${k(r)}/>`);
}
function Go(e, t, n) {
  let r = z(n),
    o = w(e, "hyperlinks"),
    i = o?.innerXml ?? "",
    s = (
      i
        ? v(i, "hyperlink").map((c) => {
            let f = b(c, "ref");
            return { address: f ? z(f) : "", xml: c.source };
          })
        : []
    ).filter((c) => c.address !== r);
  (s.push({ address: r, xml: t }), s.sort((c, f) => _e(c.address, f.address)));
  let l = `<hyperlinks>${s.map((c) => c.xml).join("")}</hyperlinks>`;
  if (o) return E(e, o, l);
  let u = e.indexOf("</worksheet>");
  if (u === -1) throw new p("Worksheet is missing </worksheet>");
  return e.slice(0, u) + l + e.slice(u);
}
function ta(e, t) {
  let n = z(t),
    r = w(e, "hyperlinks");
  if (!r) return e;
  let o = v(r.innerXml ?? "", "hyperlink")
      .map((s) => {
        let l = b(s, "ref");
        return { address: l ? z(l) : "", xml: s.source };
      })
      .filter((s) => s.address !== n),
    i =
      o.length === 0
        ? ""
        : `<hyperlinks>${o.map((s) => s.xml).join("")}</hyperlinks>`;
  return E(e, r, i);
}
function Zo(e) {
  return v(e, "dataValidation");
}
function at(e, t, n) {
  n !== void 0 && e.push([t, n]);
}
function pr(e, t, n) {
  n !== void 0 && e.push([t, n ? "1" : "0"]);
}
function ee(e) {
  return e === void 0 ? null : e === "1" || e.toLowerCase() === "true";
}
var na =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml",
  ra =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/table";
function oa(e, t) {
  let n = [];
  for (let r of e) {
    let o = vn(t(r.path), r.path);
    o && n.push(o);
  }
  return n;
}
function vn(e, t) {
  let n = w(e, "table");
  if (!n) return null;
  let r = b(n, "name"),
    o = b(n, "displayName"),
    i = b(n, "ref");
  return !r || !o || !i
    ? null
    : { name: r, displayName: o, range: X(i), path: t };
}
function Ko(e, t, n) {
  return (
    e.find((r) => {
      let o = t(r.path),
        i = w(o, "table");
      return i ? b(i, "name") === n || b(i, "displayName") === n : !1;
    }) ?? null
  );
}
function ia(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/tables\/table(\d+)\.xml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `xl/tables/table${t}.xml`;
}
function sa(e, t) {
  let n = 1;
  for (let r of e) {
    if (!/^xl\/tables\/table\d+\.xml$/.test(r)) continue;
    let o = t(r),
      i = w(o, "table"),
      s = i ? b(i, "id") : void 0;
    s && (n = Math.max(n, Number(s) + 1));
  }
  return n;
}
function la(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/tables\/table(\d+)\.xml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `Table${t}`;
}
function aa(e) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e))
    throw new p(`Invalid table name: ${e}`);
}
function ua(e, t, n, r) {
  let o = W(e),
    i = o.endColumn - o.startColumn + 1,
    s = wm(r, i);
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<table xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" id="${t}" name="${A(n)}" displayName="${A(n)}" ref="${e}" totalsRowShown="0"><autoFilter ref="${e}"/><tableColumns count="${s.length}">` +
    s.map((l, a) => `<tableColumn id="${a + 1}" name="${A(l)}"/>`).join("") +
    '</tableColumns><tableStyleInfo name="TableStyleMedium2" showFirstColumn="0" showLastColumn="0" showRowStripes="1" showColumnStripes="0"/></table>'
  );
}
function ut(e) {
  let t = 1;
  for (let n of v(e, "Relationship")) {
    let r = b(n, "Id");
    r?.startsWith("rId") && (t = Math.max(t, Number(r.slice(3)) + 1));
  }
  return `rId${t}`;
}
function Rn(e, t, n, r, o) {
  let s = e.indexOf("</Relationships>");
  if (s === -1)
    throw new p("Worksheet relationships file is missing </Relationships>");
  let l = [
    ["Id", t],
    ["Type", n],
    ["Target", r],
  ];
  o && l.push(["TargetMode", o]);
  let a = `<Relationship ${k(l)}/>`;
  return e.slice(0, s) + a + e.slice(s);
}
function Tn(e, t, n, r, o) {
  let i = ym(t, n, r, o);
  for (let s of v(e, "Relationship"))
    if (b(s, "Id") === t) return E(e, s.source, i);
  return Rn(e, t, n, r, o);
}
function Le(e, t) {
  for (let n of v(e, "Relationship"))
    if (b(n, "Id") === t) return E(e, n.source, "");
  return e;
}
function Yt(e, t) {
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
function ca(e, t) {
  let n = w(e, "tableParts");
  if (n && n.innerXml !== null) {
    let i = v(n.innerXml, "tablePart")
      .filter((l) => l.selfClosing)
      .map((l) => l.source);
    i.push(`<tablePart r:id="${t}"/>`);
    let s = rt("tableParts", n.attributesSource, "count", i);
    return E(e, n.source, s);
  }
  let o = e.indexOf("</worksheet>");
  if (o === -1) throw new p("Worksheet is missing </worksheet>");
  return (
    e.slice(0, o) +
    `<tableParts count="1"><tablePart r:id="${t}"/></tableParts>` +
    e.slice(o)
  );
}
function Yo(e, t) {
  let n = w(e, "tableParts");
  if (!n || n.innerXml === null) return e;
  let r = v(n.innerXml, "tablePart")
      .map((i) => ({ relationshipId: b(i, "r:id"), xml: i.source }))
      .filter((i) => i.relationshipId && !t.includes(i.relationshipId)),
    o =
      r.length === 0
        ? ""
        : rt(
            "tableParts",
            n.attributesSource,
            "count",
            r.map((i) => i.xml),
          );
  return E(e, n.source, o);
}
function gr(e, t, n) {
  if (new RegExp(`PartName\\s*=\\s*["']/${J(t)}["']`).test(e)) return e;
  let o = e.indexOf("</Types>");
  if (o === -1) throw new p("Content types file is missing </Types>");
  return (
    e.slice(0, o) +
    `<Override PartName="/${A(t)}" ContentType="${A(n)}"/>` +
    e.slice(o)
  );
}
function In(e, t) {
  for (let n of v(e, "Override"))
    if (b(n, "PartName") === `/${t}`) return E(e, n.source, "");
  return e;
}
function wm(e, t) {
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
function ym(e, t, n, r) {
  let o = [
    ["Id", e],
    ["Type", t],
    ["Target", n],
  ];
  return (r && o.push(["TargetMode", r]), `<Relationship ${k(o)}/>`);
}
function fa(e, t, n, r, o = {}) {
  let i = qo(e, n),
    s = t;
  if (r.startsWith("#"))
    return (
      i && (s = Le(s, i)),
      { sheetXml: Go(e, Jl(n, r, o.tooltip), n), relationshipsXml: s }
    );
  let l = i ?? ut(s);
  return (
    (s = Tn(s, l, jo, r, "External")),
    { sheetXml: Go(e, ea(n, l, o.tooltip), n), relationshipsXml: s }
  );
}
function da(e, t, n) {
  let r = qo(e, n);
  return { sheetXml: ta(e, n), relationshipsXml: r ? Le(t, r) : t };
}
function An(e) {
  let t = w(e, "mergeCells");
  return t?.innerXml
    ? v(t.innerXml, "mergeCell")
        .filter((n) => n.selfClosing)
        .map((n) => b(n, "ref"))
        .filter((n) => n !== void 0)
        .map((n) => X(n))
    : [];
}
function je(e, t) {
  let n = [...new Set(t.map(X))].sort(pl),
    r = w(e, "mergeCells");
  if (n.length === 0) return r ? E(e, r, "") : e;
  let o = rt(
    "mergeCells",
    r?.attributesSource ?? "",
    "count",
    n.map((a) => `<mergeCell ref="${a}"/>`),
  );
  if (r) return E(e, r, o);
  let i = "</sheetData>",
    s = e.indexOf(i);
  if (s === -1) throw new p("Worksheet is missing </sheetData>");
  let l = s + i.length;
  return e.slice(0, l) + o + e.slice(l);
}
function ma(e) {
  let t = new Map();
  return (
    e.forEach((n, r) => {
      typeof n == "string" && n.length > 0 && !t.has(n) && t.set(n, r + 1);
    }),
    t
  );
}
function ha(e, t, n, r, o) {
  let i = Object.keys(t);
  for (let s of i) if (!n.has(s)) throw new p(`Header not found: ${s}`);
  if (r) {
    for (let [s, l] of n) {
      let a = Object.hasOwn(t, s) ? (t[s] ?? null) : null;
      o(D(e, l), a);
    }
    return;
  }
  for (let s of i) {
    let l = n.get(s);
    l && o(D(e, l), t[s] ?? null);
  }
}
function br(e) {
  if (e !== null && (!Number.isInteger(e) || e < 0))
    throw new p(`Invalid style id: ${e}`);
}
function pa(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : (t ?? {});
}
function ga(e, t, n) {
  return typeof e == "number" ? (n === void 0 ? {} : n) : t;
}
function ba(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : t;
}
function Sa(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : t;
}
function xa(e, t, n) {
  return typeof e == "number" ? (n ?? {}) : t;
}
function wa(e, t, n) {
  let r = typeof e == "number" ? (n ?? null) : t;
  return (br(r), r);
}
var Cm = [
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
function Sr(e) {
  return e ? Ea(R(e), "s") : null;
}
function Ca(e, t) {
  let n = null;
  for (let r of qe(e))
    t < r.min || t > r.max || (n = Ea(r.attributes, "style"));
  return n;
}
function ka(e, t) {
  let n = !1;
  for (let r of qe(e))
    t < r.min || t > r.max || (n = yr(r.attributes, "hidden") ?? !1);
  return n;
}
function va(e, t) {
  let n = null;
  for (let r of qe(e))
    t < r.min || t > r.max || (n = ft(r.attributes, "width"));
  return n;
}
function xr(e) {
  return e ? (yr(R(e), "hidden") ?? !1) : !1;
}
function Nn(e) {
  return e ? ft(R(e), "ht") : null;
}
function Ra(e, t, n) {
  let r = k(wr(t.rowNumber, t.attributesSource, { styleId: n }));
  return t.selfClosing
    ? `<row ${r}/>`
    : `<row ${r}>${e.slice(t.innerStart, t.innerEnd)}</row>`;
}
function Ta(e, t) {
  return `<row ${k(wr(e, "", { styleId: t }))}/>`;
}
function Qo(e, t, n) {
  let r = k(wr(t.rowNumber, t.attributesSource, n));
  return t.selfClosing
    ? `<row ${r}/>`
    : `<row ${r}>${e.slice(t.innerStart, t.innerEnd)}</row>`;
}
function Jo(e, t) {
  let n = wr(e, "", t);
  return n.length === 1 ? null : `<row ${k(n)}/>`;
}
function Ia(e, t, n) {
  return ti(e, t, { styleId: n });
}
function Aa(e, t, n) {
  return ti(e, t, { hidden: n });
}
function Na(e, t, n) {
  return ti(e, t, { width: n });
}
function ei(e, t, n, r) {
  let o = qe(e);
  if (o.length === 0) return e;
  let i = [];
  for (let s of o) {
    if (r === "shift") {
      if (s.max < t) {
        i.push(s);
        continue;
      }
      if (s.min >= t) {
        i.push(ct(s.min + n, s.max + n, s.attributes));
        continue;
      }
      (i.push(ct(s.min, t - 1, s.attributes)),
        i.push(ct(t + n, s.max + n, s.attributes)));
      continue;
    }
    let l = t + n - 1;
    if (s.max < t) {
      i.push(s);
      continue;
    }
    if (s.min > l) {
      i.push(ct(s.min - n, s.max - n, s.attributes));
      continue;
    }
    (s.min < t && i.push(ct(s.min, t - 1, s.attributes)),
      s.max > l && i.push(ct(t, s.max - n, s.attributes)));
  }
  return Fa(e, Ma(i));
}
function wr(e, t = "", n = {}) {
  let r = R(t),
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
  if (n.styleId !== void 0 ? n.styleId !== null : ft(r, "s") !== null) {
    let a = n.styleId ?? ft(r, "s");
    a !== null && i.push(["s", String(a)], ["customFormat", "1"]);
  }
  (n.hidden ?? yr(r, "hidden") ?? !1) && i.push(["hidden", "1"]);
  let l = n.height !== void 0 ? n.height : ft(r, "ht");
  return (
    l !== null && i.push(["ht", String(l)], ["customHeight", "1"]),
    i.push(...o),
    i
  );
}
function qe(e) {
  let t = w(e, "cols");
  return !t || t.innerXml === null
    ? []
    : v(t.innerXml, "col")
        .map((n) => {
          let r = R(n.attributesSource),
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
function Fa(e, t) {
  let n = w(e, "cols"),
    r =
      t.length === 0
        ? ""
        : $s("cols", n?.attributesSource ?? "", t.map((i) => km(i)).join(""));
  if (n) return E(e, n, r);
  if (t.length === 0) return e;
  let o = ve(e, Cm);
  return e.slice(0, o) + r + e.slice(o);
}
function Ma(e) {
  let t = e
      .filter((r) => r.min <= r.max)
      .sort((r, o) => r.min - o.min || r.max - o.max),
    n = [];
  for (let r of t) {
    let o = n.at(-1);
    if (o && o.max + 1 === r.min && vm(o.attributes, r.attributes)) {
      o.max = r.max;
      continue;
    }
    n.push({ min: r.min, max: r.max, attributes: [...r.attributes] });
  }
  return n;
}
function ct(e, t, n) {
  let r = n.filter(([o]) => o !== "min" && o !== "max");
  return {
    min: e,
    max: t,
    attributes: [["min", String(e)], ["max", String(t)], ...r],
  };
}
function ya(e, t, n, r) {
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
    s = r.styleId !== void 0 ? r.styleId : ft(n, "style");
  (s !== null && i.push(["style", String(s)]),
    (r.hidden !== void 0 ? r.hidden : yr(n, "hidden")) &&
      i.push(["hidden", "1"]));
  let a = r.width !== void 0 ? r.width : ft(n, "width");
  return (
    a !== null && i.push(["width", String(a)], ["customWidth", "1"]),
    i.push(...o),
    i.length === 2 ? null : { min: e, max: t, attributes: i }
  );
}
function ti(e, t, n) {
  let r = qe(e),
    o = [],
    i = !1;
  for (let s of r) {
    if (t < s.min || t > s.max) {
      o.push(s);
      continue;
    }
    ((i = !0), s.min < t && o.push(ct(s.min, t - 1, s.attributes)));
    let l = ya(t, t, s.attributes, n);
    (l && o.push(l), t < s.max && o.push(ct(t + 1, s.max, s.attributes)));
  }
  if (!i) {
    let s = ya(t, t, [], n);
    s && o.push(s);
  }
  return Fa(e, Ma(o));
}
function km(e) {
  let t = e.attributes.map(([n, r]) =>
    n === "min"
      ? [n, String(e.min)]
      : n === "max"
        ? [n, String(e.max)]
        : [n, r],
  );
  return `<col ${k(t)}/>`;
}
function vm(e, t) {
  let n = (r) => k(r.filter(([o]) => o !== "min" && o !== "max"));
  return n(e) === n(t);
}
function yr(e, t) {
  let n = e.find(([r]) => r === t)?.[1];
  return n === void 0 ? null : n === "1" || n.toLowerCase() === "true";
}
function ft(e, t) {
  let n = e.find(([o]) => o === t)?.[1];
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isFinite(r) ? r : null;
}
function Ea(e, t) {
  let n = ft(e, t);
  return Number.isInteger(n) ? n : null;
}
function Qt(e) {
  let t = e.split("/");
  return t[t.length - 1] ?? e;
}
function Ge(e) {
  let t = e.lastIndexOf("/");
  return t === -1 ? "" : e.slice(0, t);
}
function Rm(e, t) {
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
function dt(e, t) {
  let n = t.replace(/^\/+/, "");
  return t.startsWith("/") ? n : Rm(e, n);
}
var Xa =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>';
function Pa(e, t, n, r) {
  let o = v(e, "tablePart")
    .filter((u) => u.selfClosing)
    .map((u) => b(u, "r:id"))
    .filter((u) => u !== void 0);
  if (o.length === 0) return [];
  let i = Cr(t);
  if (!n.includes(i)) return [];
  let s = r(i),
    l = Ge(t),
    a = [];
  for (let u of v(s, "Relationship")) {
    if (!u.selfClosing) continue;
    let c = b(u, "Id"),
      f = b(u, "Type"),
      d = b(u, "Target");
    !c ||
      !f ||
      !d ||
      !o.includes(c) ||
      !/\/table$/.test(f) ||
      a.push({ relationshipId: c, path: dt(l, d) });
  }
  return a;
}
function $a(e, t, n, r, o) {
  let i = w(e, "table");
  if (!i) return e;
  let s = R(i.attributesSource),
    l = s.findIndex(([d]) => d === "ref");
  if (l === -1) return e;
  let a = s[l]?.[1] ?? "",
    u = t(a);
  if (u === null) return null;
  let c = [...s];
  c[l] = ["ref", u];
  let f = E(e, i, H("table", c, i.innerXml ?? ""));
  return (
    (f = ke(f, "autoFilter", (d) => Qn(d, t, n, r, o) ?? "")),
    (f = ke(f, "sortState", (d) => Jn(d, t) ?? "")),
    f
  );
}
function Cr(e) {
  return `${Ge(e)}/_rels/${Qt(e)}.rels`;
}
var ni =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",
  kr =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
  ri = "application/vnd.openxmlformats-officedocument.vmlDrawing",
  vr =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
  Tm = [
    "legacyDrawingHF",
    "picture",
    "oleObjects",
    "controls",
    "webPublishItems",
    "tableParts",
    "extLst",
  ];
function Rr(e) {
  let t = w(e, "authors"),
    n = w(e, "commentList"),
    r = t?.innerXml
      ? v(t.innerXml, "author").map((i) => N(i.innerXml ?? ""))
      : [],
    o = n?.innerXml
      ? v(n.innerXml, "comment")
          .map((i) => {
            let s = b(i, "ref");
            if (!s) return null;
            let l = Number(b(i, "authorId") ?? "-1"),
              a = w(i.innerXml ?? "", "text"),
              u = a ? Im(a.innerXml ?? "") : "";
            return {
              address: z(s),
              author: Number.isInteger(l) && l >= 0 ? (r[l] ?? null) : null,
              text: u,
            };
          })
          .filter((i) => i !== null)
      : [];
  return (
    o.sort((i, s) => _e(i.address, s.address)),
    { authors: r, comments: o }
  );
}
function Tr(e) {
  let t = [...e].sort((s, l) => _e(s.address, l.address)),
    n = [],
    r = new Map();
  for (let s of t) {
    let l = s.author ?? "fastxlsx";
    r.has(l) || (r.set(l, n.length), n.push(l));
  }
  let o = n.map((s) => `<author>${A(s)}</author>`).join(""),
    i = t
      .map((s) => {
        let l = s.author ?? "fastxlsx",
          a = r.get(l);
        if (a === void 0) throw new p(`Comment author not found: ${l}`);
        return `<comment ref="${A(s.address)}" authorId="${a}"><text><t>${A(s.text)}</t></text></comment>`;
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
      .sort((n, r) => _e(n.address, r.address))
      .map((n, r) => {
        let { rowNumber: o, columnNumber: i } = j(n.address);
        return `<v:shape id="_x0000_s${1025 + r}" type="#_x0000_t202" style="position:absolute;margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:${r + 1};visibility:hidden" fillcolor="#ffffe1" o:insetmode="auto"><v:fill color2="#ffffe1"/><v:shadow on="t" color="black" obscured="t"/><v:path o:connecttype="none"/><v:textbox style="mso-direction-alt:auto"/><x:ClientData ObjectType="Note"><x:MoveWithCells/><x:SizeWithCells/><x:Row>${o - 1}</x:Row><x:Column>${i - 1}</x:Column></x:ClientData></v:shape>`;
      })
      .join("") +
    "</xml>"
  );
}
function Fn(e, t, n) {
  let r = Ge(t),
    o = Wa(n, kr),
    i = w(e, "legacyDrawing"),
    s = i ? (b(i, "r:id") ?? null) : null,
    l = s !== null ? Am(n, s) : Wa(n, vr);
  return {
    commentsPath: o?.target !== void 0 ? dt(r, o.target) : null,
    commentsRelationshipId: o?.id ?? null,
    legacyDrawingRelationshipId: s,
    vmlPath: l?.target !== void 0 ? dt(r, l.target) : null,
    vmlRelationshipId: l?.id ?? null,
  };
}
function oi(e, t) {
  let n = w(e, "legacyDrawing"),
    r = K("legacyDrawing", [["r:id", t]]);
  if (n) return E(e, n, r);
  let o = ve(e, Tm);
  return e.slice(0, o) + r + e.slice(o);
}
function ii(e) {
  let t = w(e, "legacyDrawing");
  return t ? E(e, t, "") : e;
}
function si(e, t, n) {
  if (
    new RegExp(`<Default\\b[^>]*Extension\\s*=\\s*["']${J(t)}["']`, "i").test(e)
  )
    return e;
  let o = e.indexOf("</Types>");
  if (o === -1) throw new p("Content types file is missing </Types>");
  return (
    e.slice(0, o) +
    `<Default Extension="${A(t)}" ContentType="${A(n)}"/>` +
    e.slice(o)
  );
}
function li(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/comments(\d+)\.xml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `xl/comments${t}.xml`;
}
function ai(e) {
  let t = 1;
  for (let n of e) {
    let r = n.match(/^xl\/drawings\/vmlDrawing(\d+)\.vml$/);
    r && (t = Math.max(t, Number(r[1]) + 1));
  }
  return `xl/drawings/vmlDrawing${t}.vml`;
}
function Da(e) {
  if (e.length === 0) return null;
  let t = Number.POSITIVE_INFINITY,
    n = 0,
    r = Number.POSITIVE_INFINITY,
    o = 0;
  for (let i of e) {
    let { rowNumber: s, columnNumber: l } = j(i.address);
    ((t = Math.min(t, s)),
      (n = Math.max(n, s)),
      (r = Math.min(r, l)),
      (o = Math.max(o, l)));
  }
  return { maxColumn: o, maxRow: n, minColumn: r, minRow: t };
}
function Ar(e, t, n, r, o) {
  return e.filter((i) => {
    let { rowNumber: s, columnNumber: l } = j(i.address);
    return s >= t && s <= n && l >= r && l <= o;
  });
}
function ui(e, t, n, r, o) {
  return e.map((i) => {
    let { rowNumber: s, columnNumber: l } = j(i.address);
    return { ...i, address: D(Fm(s, r, o), Nm(l, t, n)) };
  });
}
function ci(e, t, n, r, o) {
  return e
    .filter((i) => {
      let { rowNumber: s, columnNumber: l } = j(i.address);
      return !Pm(s, r, o) && !Xm(l, t, n);
    })
    .map((i) => {
      let { rowNumber: s, columnNumber: l } = j(i.address);
      return { ...i, address: D(Em(s, r, o), Mm(l, t, n)) };
    });
}
function Im(e) {
  let t = v(e, "t");
  return t.length === 0 ? "" : t.map((n) => N(n.innerXml ?? "")).join("");
}
function Wa(e, t) {
  for (let n of v(e, "Relationship")) {
    let r = b(n, "Id"),
      o = b(n, "Type"),
      i = b(n, "Target");
    if (r && o === t && i) return { id: r, target: i };
  }
  return null;
}
function Am(e, t) {
  for (let n of v(e, "Relationship")) {
    let r = b(n, "Id"),
      o = b(n, "Target");
    if (r === t && o) return { id: r, target: o };
  }
  return null;
}
function Nm(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function Fm(e, t, n) {
  return t <= 0 || n <= 0 ? e : e >= t ? e + n : e;
}
function Mm(e, t, n) {
  return t <= 0 || n <= 0 || e < t ? e : e - n;
}
function Em(e, t, n) {
  return t <= 0 || n <= 0 || e < t ? e : e - n;
}
function Xm(e, t, n) {
  return t <= 0 || n <= 0 ? !1 : e >= t && e < t + n;
}
function Pm(e, t, n) {
  return t <= 0 || n <= 0 ? !1 : e >= t && e < t + n;
}
function za(e, t, n, r) {
  let { attributesSource: o, innerXml: i } = $m(t),
    l = R(o).filter(([S]) => S !== "r" && S !== "t"),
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
  if (Dm(i.slice(u + 2, c)))
    throw new p("Self-closing formula tags are not supported");
  let f = i.indexOf("</f>", c + 1);
  if (f === -1) throw new p("Formula cell XML is missing </f>");
  let d = f + 4,
    m = i.replace(/<v(?:\s[^>]*)?\/>|<v(?:\s[^>]*)?>[\s\S]*?<\/v>/g, ""),
    h = Wm(n, r),
    g = h.length === 0 ? m : m.slice(0, d) + h + m.slice(d);
  return `<c ${k(a)}>${g}</c>`;
}
function $m(e) {
  let t = e.indexOf(">");
  if (t === -1) throw new p("Cell XML is missing opening tag");
  let n = e.lastIndexOf("</c>");
  if (n === -1) throw new p("Cell XML is missing closing tag");
  return {
    attributesSource: e.slice(2, t).trim(),
    innerXml: e.slice(t + 1, n),
  };
}
function Wm(e, t) {
  return t !== null
    ? `<v>${A(t)}</v>`
    : e === null
      ? ""
      : typeof e == "string"
        ? `<v>${A(e)}</v>`
        : typeof e == "boolean"
          ? `<v>${e ? "1" : "0"}</v>`
          : `<v>${String(e)}</v>`;
}
function Dm(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    let n = e[t];
    if (!(!n || /\s/.test(n))) return n === "/";
  }
  return !1;
}
function La(e, t, n) {
  let o = R(n ?? "").filter(([l]) => l !== "r" && l !== "t"),
    i = [["r", e]];
  (typeof t == "string"
    ? i.push(["t", "inlineStr"])
    : typeof t == "boolean" && i.push(["t", "b"]),
    i.push(...o));
  let s = k(i);
  if (t === null) return `<c ${s}/>`;
  if (typeof t == "string") {
    let a = t.trim() !== t ? ' xml:space="preserve"' : "";
    return `<c ${s}><is><t${a}>${A(t)}</t></is></c>`;
  }
  return typeof t == "boolean"
    ? `<c ${s}><v>${t ? "1" : "0"}</v></c>`
    : `<c ${s}><v>${String(t)}</v></c>`;
}
function Va(e, t, n, r) {
  let o = k(zm(e, t, n));
  if (!r || r.endsWith("/>")) return `<c ${o}/>`;
  let i = r.indexOf(">");
  if (i === -1) throw new p("Cell XML is missing opening tag");
  return `<c ${o}>${r.slice(i + 1)}`;
}
function Oa(e, t, n, r) {
  let i = R(r ?? "").filter(([u]) => u !== "r" && u !== "t"),
    s = [["r", e]];
  (typeof n == "string"
    ? s.push(["t", "str"])
    : typeof n == "boolean" && s.push(["t", "b"]),
    s.push(...i));
  let l = k(s),
    a = Lm(n);
  return `<c ${l}><f>${A(t)}</f>${a}</c>`;
}
function Ba(e, t, n) {
  let { rowNumber: r, columnNumber: o } = j(t),
    i = e.rows.get(r);
  if (i) {
    if (i.selfClosing) {
      let u = `<row ${i.attributesSource}>${n}</row>`;
      return e.xml.slice(0, i.start) + u + e.xml.slice(i.end);
    }
    let a = Vm(i, o);
    return e.xml.slice(0, a) + n + e.xml.slice(a);
  }
  let s = `<row r="${r}">${n}</row>`,
    l = Jt(e, r);
  return e.xml.slice(0, l) + s + e.xml.slice(l);
}
function Jt(e, t) {
  for (let n of e.rowNumbers)
    if (n > t) {
      let r = e.rows.get(n);
      if (!r) break;
      return r.start;
    }
  return e.sheetDataInnerEnd;
}
function Ua(e, t, n) {
  if (typeof e == "string") return t;
  if (n === void 0) throw new p(`Missing cell value for row ${e}`);
  return n;
}
function Ha(e, t, n, r) {
  if (typeof e == "string") {
    if (typeof t != "string") throw new p(`Invalid formula: ${String(t)}`);
    return { formula: t, formulaOptions: n ?? {} };
  }
  if (typeof n != "string") throw new p(`Missing formula for row ${e}`);
  return { formula: n, formulaOptions: r };
}
function zm(e, t, n = "") {
  let o = R(n).filter(([s]) => s !== "r" && s !== "s"),
    i = [["r", e]];
  return (t !== null && i.push(["s", String(t)]), i.push(...o), i);
}
function Lm(e) {
  return e === null
    ? ""
    : typeof e == "string"
      ? `<v>${A(e)}</v>`
      : typeof e == "boolean"
        ? `<v>${e ? "1" : "0"}</v>`
        : `<v>${String(e)}</v>`;
}
function Vm(e, t) {
  for (let n of e.cells) if (n.columnNumber > t) return n.start;
  return e.innerEnd;
}
var _a = [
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
function en(e) {
  let { sheetViewTag: t } = tn(e),
    n = t && t.innerXml !== null ? w(t.innerXml, "pane") : null;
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
        topLeftCell: b(n, "topLeftCell") ?? D(i + 1, o + 1),
        activePane: Fr(b(n, "activePane")),
      };
}
function ja(e) {
  let t = en(e),
    n = Um(e);
  if (n.length === 0) return null;
  let r = t?.activePane ?? null;
  return (
    n.find((i) => i.pane === r) ??
    n.find((i) => i.activeCell !== null || i.range !== null) ??
    n[0] ??
    null
  );
}
function qa(e, t, n) {
  let r = Om(t, n),
    o = Bm(t, n),
    { sheetViewsTag: i, sheetViewTag: s } = tn(e);
  if (!i) {
    let d = ve(e, _a);
    return (
      e.slice(0, d) +
      `<sheetViews><sheetView workbookViewId="0">${r}${o}</sheetView></sheetViews>` +
      e.slice(d)
    );
  }
  if (!s)
    return E(
      e,
      i,
      `<sheetViews><sheetView workbookViewId="0">${r}${o}</sheetView></sheetViews>`,
    );
  let l = R(s.attributesSource);
  Nr(l, "workbookViewId", "0");
  let a = s.innerXml ?? "",
    u = jn(a, [...v(a, "pane"), ...v(a, "selection")]),
    c = k(l),
    f = `<sheetView${c ? ` ${c}` : ""}>${r}${o}${u}</sheetView>`;
  return dn(e, i, s, f);
}
function Ga(e) {
  let { sheetViewsTag: t, sheetViewTag: n } = tn(e);
  if (!t || !n) return e;
  let r = R(n.attributesSource);
  Nr(r, "workbookViewId", "0");
  let o = n.innerXml ?? "",
    i = w(o, "pane");
  if (!i) return e;
  let s = Fr(b(i, "activePane")),
    l = v(o, "selection"),
    a = l.map((h) => ({ attributes: R(h.attributesSource), xml: h.source })),
    u =
      a.find((h) => h.attributes.find(([g]) => g === "pane")?.[1] === s) ??
      a.find((h) =>
        h.attributes.some(([g]) => g === "activeCell" || g === "sqref"),
      ) ??
      a[0],
    c = u ? At(u.attributes.filter(([h]) => h !== "pane")) : "",
    f = jn(o, [i, ...l]),
    d = k(r),
    m = `<sheetView${d ? ` ${d}` : ""}>${c}${f}</sheetView>`;
  return dn(e, t, n, m);
}
function Za(e, t, n) {
  let o = en(e)?.activePane ?? null,
    i = At([...(o ? [["pane", o]] : []), ["activeCell", t], ["sqref", n]]),
    { sheetViewsTag: s, sheetViewTag: l } = tn(e);
  if (!s) {
    let S = ve(e, _a);
    return (
      e.slice(0, S) +
      `<sheetViews><sheetView workbookViewId="0">${i}</sheetView></sheetViews>` +
      e.slice(S)
    );
  }
  if (!l)
    return E(
      e,
      s,
      `<sheetViews><sheetView workbookViewId="0">${i}</sheetView></sheetViews>`,
    );
  let a = R(l.attributesSource);
  Nr(a, "workbookViewId", "0");
  let u = l.innerXml ?? "",
    c = v(u, "selection"),
    f = !1,
    d = 0,
    m = "";
  for (let S of c) {
    m += u.slice(d, S.start);
    let x = Fr(b(S, "pane"));
    (x === o || (!f && o === null && x === null)
      ? ((f = !0), (m += i))
      : (m += S.source),
      (d = S.end));
  }
  ((m += u.slice(d)), f || (m += i));
  let h = k(a),
    g = `<sheetView${h ? ` ${h}` : ""}>${m}</sheetView>`;
  return dn(e, s, l, g);
}
function Ka(e) {
  let { sheetViewsTag: t, sheetViewTag: n } = tn(e);
  if (!t || !n) return e;
  let r = R(n.attributesSource);
  Nr(r, "workbookViewId", "0");
  let o = n.innerXml ?? "",
    i = v(o, "selection");
  if (i.length === 0) return e;
  let s = jn(o, i),
    l = k(r),
    a = `<sheetView${l ? ` ${l}` : ""}>${s}</sheetView>`;
  return dn(e, t, n, a);
}
function tn(e) {
  let t = w(e, "sheetViews");
  return {
    sheetViewTag: t && t.innerXml !== null ? w(t.innerXml, "sheetView") : null,
    sheetViewsTag: t,
  };
}
function Nr(e, t, n) {
  e.some(([r]) => r === t) || e.push([t, n]);
}
function Om(e, t) {
  let n = [["state", "frozen"]];
  (e > 0 && n.push(["xSplit", String(e)]),
    t > 0 && n.push(["ySplit", String(t)]),
    n.push(["topLeftCell", D(t + 1, e + 1)]));
  let r = Hm(e, t);
  return (r && n.push(["activePane", r]), `<pane ${k(n)}/>`);
}
function Bm(e, t) {
  let n = D(t + 1, e + 1);
  return e > 0 && t > 0
    ? [
        At([["pane", "topRight"]]),
        At([["pane", "bottomLeft"]]),
        At([
          ["pane", "bottomRight"],
          ["activeCell", n],
          ["sqref", n],
        ]),
      ].join("")
    : e > 0
      ? At([
          ["pane", "topRight"],
          ["activeCell", n],
          ["sqref", n],
        ])
      : At([
          ["pane", "bottomLeft"],
          ["activeCell", n],
          ["sqref", n],
        ]);
}
function Um(e) {
  let { sheetViewTag: t } = tn(e);
  return v(t?.innerXml ?? e, "selection").map((n) => {
    let r = b(n, "activeCell"),
      o = b(n, "sqref");
    return {
      activeCell: r ? z(r) : null,
      range: o ? be(o) : null,
      pane: Fr(b(n, "pane")),
    };
  });
}
function At(e) {
  return e.length === 0 ? "<selection/>" : `<selection ${k(e)}/>`;
}
function Hm(e, t) {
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
function Ya(e) {
  let t = e.length;
  for (; t > 0 && ce(e.charCodeAt(t - 1));) t -= 1;
  for (
    t > 0 && e.charCodeAt(t - 1) === 47 && (t -= 1);
    t > 0 && ce(e.charCodeAt(t - 1));
  )
    t -= 1;
  let n = 0;
  for (; n < t && ce(e.charCodeAt(n));) n += 1;
  return e.slice(n, t);
}
function _m(e, t, n, r) {
  return (
    fi(e, t, n, "f") ||
    fi(e, t, n, "v") ||
    (r === "inlineStr" && fi(e, t, n, "is"))
  );
}
function Qa(e) {
  let t = e.length - 1;
  for (; t >= 0 && ce(e.charCodeAt(t));) t -= 1;
  return t >= 0 && e.charCodeAt(t) === 47;
}
function ce(e) {
  return e === 9 || e === 10 || e === 13 || e === 32;
}
function Mn(e) {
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
function Mr(e, t) {
  let n = t,
    r = 0;
  for (; r < e.length;) {
    let o = e.indexOf(n, r);
    if (o === -1) return;
    let i = o === 0 ? 32 : e.charCodeAt(o - 1);
    if (Gm(i)) {
      let s = o + n.length;
      for (; s < e.length && ce(e.charCodeAt(s));) s += 1;
      if (e.charCodeAt(s) !== 61) {
        r = o + n.length;
        continue;
      }
      for (s += 1; s < e.length && ce(e.charCodeAt(s));) s += 1;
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
function Nt(e, t, n) {
  for (; n < t;) {
    let r = e.indexOf("<c", n);
    if (r === -1 || r >= t) return null;
    let o = e.charCodeAt(r + 2);
    if (!Ja(o)) {
      n = r + 2;
      continue;
    }
    let i = e.indexOf(">", r + 2);
    if (i === -1 || i > t) return null;
    let s = jm(e, r + 2, i),
      l = s.selfClosing ? i + 1 : e.indexOf("</c>", i + 1);
    if (!s.addressSource || l === -1) {
      n = i + 1;
      continue;
    }
    let a = s.selfClosing ? l : i + 1,
      u = l;
    return {
      addressSource: s.addressSource,
      columnNumber: Mn(s.addressSource),
      innerEnd: u,
      innerStart: a,
      logical: _m(e, a, u, s.rawType),
      nextCursor: s.selfClosing ? l : l + 4,
      rawType: s.rawType,
    };
  }
  return null;
}
function jm(e, t, n) {
  let r,
    o = null,
    i = t;
  for (; i < n;) {
    for (; i < n && ce(e.charCodeAt(i));) i += 1;
    if (i >= n || e.charCodeAt(i) === 47) break;
    let s = i;
    for (; i < n;) {
      let f = e.charCodeAt(i);
      if (f === 61 || f === 47 || ce(f)) break;
      i += 1;
    }
    let l = i - s;
    for (; i < n && ce(e.charCodeAt(i));) i += 1;
    if (i >= n || e.charCodeAt(i) !== 61) {
      for (; i < n && !ce(e.charCodeAt(i));) i += 1;
      continue;
    }
    for (i += 1; i < n && ce(e.charCodeAt(i));) i += 1;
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
  return { addressSource: r, rawType: o, selfClosing: qm(e, t, n) };
}
function fi(e, t, n, r) {
  let o = `<${r}`,
    i = t;
  for (; i < n;) {
    let s = e.indexOf(o, i);
    if (s === -1 || s >= n) return !1;
    let l = e.charCodeAt(s + o.length);
    if (Ja(l)) return !0;
    i = s + o.length;
  }
  return !1;
}
function qm(e, t, n) {
  let r = n - 1;
  for (; r >= t && ce(e.charCodeAt(r));) r -= 1;
  return r >= t && e.charCodeAt(r) === 47;
}
function Ja(e) {
  return e === 47 || e === 62 || ce(e);
}
function Gm(e) {
  return e === 47 || ce(e);
}
var mi = new WeakMap();
function gi(e) {
  mi.delete(e);
}
function ru(e) {
  let t = bi(e);
  if (!t.manifest) {
    let r = e
      .getSheetNames()
      .map((o) => ({ name: o, visibility: e.getSheetVisibility(o) }));
    t.manifest = {
      activeSheetName: r.length === 0 ? null : e.getActiveSheet().name,
      definedNames: e.getDefinedNames().map(nu),
      sheetCount: r.length,
      sheets: r,
      visibleSheetCount: r.filter((o) => o.visibility === "visible").length,
    };
  }
  return {
    activeSheetName: t.manifest.activeSheetName,
    definedNames: t.manifest.definedNames.map(nu),
    sheetCount: t.manifest.sheetCount,
    sheets: t.manifest.sheets.map((n) => ({ ...n })),
    visibleSheetCount: t.manifest.visibleSheetCount,
  };
}
function ou(e, t, n) {
  cu(n);
  let r = Km(e, t),
    o = su(n, r.usedBounds),
    i = new Map(),
    s = hi(r.base.rowInfos, n.startRow, n.endRow),
    l = ah(e, r, s, n.startColumn, n.endColumn, i);
  if (!o.viewport)
    return {
      ...fh(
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
    u = hi(r.base.rowInfos, a.clampedStartRow, a.clampedEndRow),
    c = sh(e, r.base.rowInfos, u, i),
    f = lh(e, r.columnDefinitions, a.clampedStartColumn, a.clampedEndColumn, i);
  return {
    autoFilter: du(r.autoFilter),
    cellAlignments: l.cellAlignments,
    cells: l.cells,
    clampedRange: a.clampedRange,
    comments: Ar(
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
    freezePane: fu(r.freezePane),
    hiddenColumns: f.hiddenColumns,
    hiddenRows: c.hiddenRows,
    mergedRanges: r.mergedRanges
      .filter((d) =>
        hh(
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
function iu(e, t, n) {
  cu(n);
  let r = Zm(e, t),
    o = su(n, r.usedBounds);
  if (!o.viewport)
    return dh(
      t.name,
      o.requestedRange,
      o.sheetRange,
      o.rowCount,
      o.columnCount,
    );
  let i = o.viewport,
    s = hi(r.rowInfos, i.clampedStartRow, i.clampedEndRow);
  return {
    cells: uh(e, r, s, i.clampedStartColumn, i.clampedEndColumn).cells,
    clampedRange: i.clampedRange,
    columnCount: o.columnCount,
    requestedRange: o.requestedRange,
    rowCount: o.rowCount,
    sheetName: t.name,
    sheetRange: o.sheetRange,
  };
}
function su(e, t) {
  let n = ae(e.startRow, e.startColumn, e.endRow, e.endColumn),
    r = t?.maxRow ?? 0,
    o = t?.maxColumn ?? 0,
    i = t ? ae(t.minRow, t.minColumn, t.maxRow, t.maxColumn) : null;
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
          clampedRange: ae(s, a, l, u),
          clampedStartColumn: a,
          clampedStartRow: s,
        },
      };
}
function bi(e) {
  let t = mi.get(e);
  return (
    t ||
      ((t = { baseSheetCaches: new Map(), fullSheetCaches: new Map() }),
      mi.set(e, t)),
    t
  );
}
function Zm(e, t) {
  let n = bi(e),
    r = n.baseSheetCaches.get(t.path);
  return (r || ((r = lu(e, t).base), n.baseSheetCaches.set(t.path, r)), r);
}
function Km(e, t) {
  let n = bi(e),
    r = n.fullSheetCaches.get(t.path);
  if (r) return r;
  let o = Es(e, t.path);
  if (o) {
    let l = o.rows.map((u) => {
        let c = au(u.cells);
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
        usedBounds: uu(l),
        preparedCells: new Map(o.rows.map((u) => [u.rowNumber, u.cells])),
      };
    return ((r = eu(t, a, new Map())), n.fullSheetCaches.set(t.path, r), r);
  }
  let i = n.baseSheetCaches.get(t.path),
    s;
  if (i) s = oh(i);
  else {
    let l = lu(e, t, { collectSharedFormulaAnchors: !0 });
    ((i = l.base),
      (s = l.sharedFormulaAnchors),
      n.baseSheetCaches.set(t.path, i));
  }
  return ((r = eu(t, i, s)), n.fullSheetCaches.set(t.path, r), r);
}
function eu(e, t, n) {
  let r = t.sheetXml,
    o = e.getComments();
  return {
    base: t,
    autoFilter: pn(r),
    columnDefinitions: qe(r).map((i) => ({
      hidden: wh(i.attributes),
      max: i.max,
      min: i.min,
      styleId: xh(i.attributes),
      width: yh(i.attributes),
    })),
    comments: o,
    freezePane: en(r),
    mergedRanges: An(r).map((i) => {
      let s = W(i);
      return {
        endColumn: s.endColumn,
        endRow: s.endRow,
        ref: i,
        startColumn: s.startColumn,
        startRow: s.startRow,
      };
    }),
    sharedFormulaAnchors: n,
    usedBounds: th(t.usedBounds, Da(o)),
  };
}
function lu(e, t, n = {}) {
  let r = e.readEntryText(t.path),
    o = new Map(),
    i = [],
    { sheetDataInnerEnd: s, sheetDataInnerStart: l } = Ym(r),
    a = l,
    u = 0,
    c = !0;
  for (; a < s;) {
    let f = r.indexOf("<row", a);
    if (f === -1 || f >= s) break;
    let d = r.indexOf(">", f + 4);
    if (d === -1 || d >= s) break;
    let m = Wo(r.slice(f + 4, d)),
      h = m.selfClosing ? d + 1 : r.indexOf("</row>", d + 1);
    if (!m.rowNumberText || h === -1) {
      a = d + 1;
      continue;
    }
    let g = Number(m.rowNumberText),
      S = m.selfClosing ? h : d + 1,
      x = (m.selfClosing, h);
    (i.push(
      n.collectSharedFormulaAnchors
        ? Jm(e, r, S, x, m.attributesSource, m.selfClosing, g, o)
        : Qm(r, S, x, m.attributesSource, m.selfClosing, g),
    ),
      g < u && (c = !1),
      (u = g),
      (a = m.selfClosing ? h : h + 6));
  }
  return (
    c || i.sort((f, d) => f.rowNumber - d.rowNumber),
    {
      base: { rowInfos: i, sheetXml: r, usedBounds: uu(i) },
      sharedFormulaAnchors: o,
    }
  );
}
function Ym(e) {
  let t = e.indexOf("<sheetData");
  if (t === -1) throw new p("Worksheet is missing <sheetData>");
  let n = e.indexOf(">", t),
    r = e.indexOf("</sheetData>", n + 1);
  if (n === -1 || r === -1) throw new p("Worksheet is missing <sheetData>");
  return { sheetDataInnerEnd: r, sheetDataInnerStart: n + 1 };
}
function Qm(e, t, n, r, o, i) {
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
    c = Nt(e, n, l);
  for (; c;)
    (s.push({ columnNumber: c.columnNumber, logical: c.logical }),
      c.columnNumber < a && (u = !1),
      (a = c.columnNumber),
      (l = c.nextCursor),
      (c = Nt(e, n, l)));
  u || s.sort((d, m) => d.columnNumber - m.columnNumber);
  let f = mh(s);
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
function Jm(e, t, n, r, o, i, s, l) {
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
    let g = wn(t.slice(m + 2, h)),
      S = g.selfClosing ? h + 1 : t.indexOf("</c>", h + 1);
    if (!g.addressSource || S === -1) {
      u = h + 1;
      continue;
    }
    let x = Mn(g.addressSource),
      y = xn(
        e,
        g.rawType,
        g.styleIdText === void 0 ? null : Number(g.styleIdText),
        t,
        g.selfClosing ? S : h + 1,
        (g.selfClosing, S),
      );
    (a.push({ columnNumber: x, snapshot: y.snapshot }),
      eh(y.formulaAttributesSource, y.snapshot, s, x, l),
      x < c && (f = !1),
      (c = x),
      (u = g.selfClosing ? S : S + 4));
  }
  f || a.sort((m, h) => m.columnNumber - h.columnNumber);
  let d = au(a);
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
function eh(e, t, n, r, o) {
  let i = Si(e);
  !i ||
    t.formula === null ||
    t.formula.length === 0 ||
    o.set(i.sharedIndex, { columnNumber: r, formula: t.formula, rowNumber: n });
}
function au(e) {
  if (e.length === 0) return { maxColumnNumber: 0, used: !1 };
  let t = -1;
  for (let r = e.length - 1; r >= 0; r -= 1)
    if (pi(e[r].snapshot)) {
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
    if (pi(o.snapshot) || o.columnNumber > n + 1) break;
    n = o.columnNumber;
  }
  return { maxColumnNumber: n, used: !0 };
}
function uu(e) {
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
function th(e, t) {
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
function hi(e, t, n) {
  return { endExclusiveIndex: rh(e, n), startIndex: nh(e, t) };
}
function nh(e, t) {
  let n = 0,
    r = e.length;
  for (; n < r;) {
    let o = Math.floor((n + r) / 2);
    e[o].rowNumber < t ? (n = o + 1) : (r = o);
  }
  return n;
}
function rh(e, t) {
  let n = 0,
    r = e.length;
  for (; n < r;) {
    let o = Math.floor((n + r) / 2);
    e[o].rowNumber <= t ? (n = o + 1) : (r = o);
  }
  return n;
}
function oh(e) {
  let t = new Map();
  for (let n of e.rowInfos) {
    let r = n.innerStart;
    for (; r < n.innerEnd;) {
      let o = e.sheetXml.indexOf("<c", r);
      if (o === -1 || o >= n.innerEnd) break;
      let i = e.sheetXml.indexOf(">", o + 2);
      if (i === -1 || i > n.innerEnd) break;
      let s = wn(e.sheetXml.slice(o + 2, i)),
        l = s.selfClosing ? i + 1 : e.sheetXml.indexOf("</c>", i + 1);
      if (!s.addressSource || l === -1) {
        r = i + 1;
        continue;
      }
      let a = Mn(s.addressSource),
        u = ih(e.sheetXml, s.selfClosing ? l : i + 1, (s.selfClosing, l));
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
function Si(e) {
  if (e.length === 0 || Mr(e, "t") !== "shared") return null;
  let t = Mr(e, "si");
  return t ? { hasRef: Mr(e, "ref") !== void 0, sharedIndex: t } : null;
}
function ih(e, t, n) {
  let r = e.indexOf("<f", t);
  if (r === -1 || r >= n) return null;
  let o = e.charCodeAt(r + 2);
  if (o !== 62 && o !== 47 && !ce(o)) return null;
  let i = e.indexOf(">", r + 2);
  if (i === -1 || i >= n) return null;
  let s = e.slice(r + 2, i);
  if (Qa(s)) return null;
  let l = Si(Ya(s));
  if (!l) return null;
  let a = e.indexOf("</f>", i + 1);
  if (a === -1 || a >= n) return null;
  let u = e.slice(i + 1, a);
  return u.length === 0 ? null : { formula: N(u), sharedIndex: l.sharedIndex };
}
function sh(e, t, n, r) {
  let o = [],
    i = {},
    s = {},
    l = {};
  for (let a = n.startIndex; a < n.endExclusiveIndex; a += 1) {
    let u = t[a],
      c = Sr(u.attributesSource);
    if (c !== null) {
      l[String(u.rowNumber)] = c;
      let d = xi(e, c, r);
      d && (i[String(u.rowNumber)] = d);
    }
    let f = Nn(u.attributesSource);
    (f !== null && (s[String(u.rowNumber)] = f),
      xr(u.attributesSource) && o.push(u.rowNumber));
  }
  return { hiddenRows: o, rowAlignments: i, rowHeights: s, rowStyleIds: l };
}
function lh(e, t, n, r, o) {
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
        let x = S - n;
        ((c[x] = m.styleId), (f[x] = m.width), (d[x] = m.hidden));
      }
  }
  for (let m = n; m <= r; m += 1) {
    let h = m - n,
      g = c[h],
      S = f[h],
      x = d[h] ?? !1,
      y = pe(m);
    if (g !== null) {
      s[y] = g;
      let C = xi(e, g, o);
      C && (i[y] = C);
    }
    (S !== null && (l[y] = S), x && a.push(y));
  }
  return {
    columnAlignments: i,
    columnStyleIds: s,
    columnWidths: l,
    hiddenColumns: a,
  };
}
function ah(e, t, n, r, o, i) {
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
        let h = pe(m.columnNumber) + c.rowNumber;
        tu(e, m.snapshot, h, c.rowNumber, m.columnNumber, i, l, s);
      }
      continue;
    }
    let d = c.innerStart;
    for (; d < c.innerEnd;) {
      let m = a.sheetXml.indexOf("<c", d);
      if (m === -1 || m >= c.innerEnd) break;
      let h = a.sheetXml.indexOf(">", m + 2);
      if (h === -1 || h > c.innerEnd) break;
      let g = wn(a.sheetXml.slice(m + 2, h)),
        S = g.selfClosing ? h + 1 : a.sheetXml.indexOf("</c>", h + 1);
      if (!g.addressSource || S === -1) {
        d = h + 1;
        continue;
      }
      let x = g.addressSource.toUpperCase(),
        y = Mn(g.addressSource);
      if (((d = g.selfClosing ? S : S + 4), y < r || y > o)) continue;
      let C = xn(
          e,
          g.rawType,
          g.styleIdText === void 0 ? null : Number(g.styleIdText),
          a.sheetXml,
          g.selfClosing ? S : h + 1,
          (g.selfClosing, S),
        ),
        I = ch(
          C.formulaAttributesSource,
          C.snapshot,
          c.rowNumber,
          y,
          t.sharedFormulaAnchors,
        );
      tu(e, I, x, c.rowNumber, y, i, l, s);
    }
  }
  return { cellAlignments: s, cells: l };
}
function tu(e, t, n, r, o, i, s, l) {
  if (t.styleId !== null) {
    let a = xi(e, t.styleId, i);
    a && (l[n] = a);
  }
  pi(t) &&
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
      displayValue: ph(t),
    });
}
function uh(e, t, n, r, o) {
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
      u = Nt(t.sheetXml, l.innerEnd, a);
    for (; u;) {
      if (((a = u.nextCursor), u.columnNumber < r || u.columnNumber > o)) {
        u = Nt(t.sheetXml, l.innerEnd, a);
        continue;
      }
      if (!u.logical) {
        u = Nt(t.sheetXml, l.innerEnd, a);
        continue;
      }
      let c = xn(e, u.rawType, null, t.sheetXml, u.innerStart, u.innerEnd);
      (i.push({
        address: u.addressSource.toUpperCase(),
        columnNumber: u.columnNumber,
        rowNumber: l.rowNumber,
        value: c.snapshot.value,
      }),
        (u = Nt(t.sheetXml, l.innerEnd, a)));
    }
  }
  return { cells: i };
}
function ch(e, t, n, r, o) {
  let i = Si(e);
  if (!i || i.hasRef || (t.formula !== null && t.formula.length > 0)) return t;
  let s = o.get(i.sharedIndex);
  return s
    ? {
        ...t,
        formula: Ct(s.formula, r - s.columnNumber, n - s.rowNumber),
        type: "formula",
      }
    : t;
}
function fh(e, t, n, r, o, i) {
  return {
    autoFilter: du(i.autoFilter),
    cellAlignments: {},
    cells: [],
    clampedRange: null,
    comments: [],
    columnAlignments: {},
    columnCount: o,
    columnStyleIds: {},
    columnWidths: {},
    freezePane: fu(i.freezePane),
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
function dh(e, t, n, r, o) {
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
function cu(e) {
  if (
    (O(e.startRow),
    O(e.endRow),
    lt(e.startColumn),
    lt(e.endColumn),
    e.endRow < e.startRow)
  )
    throw new p(`Invalid row window: ${e.startRow}:${e.endRow}`);
  if (e.endColumn < e.startColumn)
    throw new p(`Invalid column window: ${e.startColumn}:${e.endColumn}`);
}
function pi(e) {
  return e.formula !== null || e.value !== null;
}
function mh(e) {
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
function hh(e, t, n, r, o) {
  return !(
    e.endRow < t ||
    e.startRow > n ||
    e.endColumn < r ||
    e.startColumn > o
  );
}
function ph(e) {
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
function nu(e) {
  return { ...e };
}
function xi(e, t, n) {
  if (n.has(t)) return di(n.get(t) ?? null);
  let r = e.getStyle(t)?.alignment ?? null;
  return (n.set(t, r ? di(r) : null), di(r));
}
function fu(e) {
  return e ? { ...e } : null;
}
function di(e) {
  return e ? { ...e } : null;
}
function du(e) {
  return e
    ? {
        columns: e.columns.map(gh),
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
function gh(e) {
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
        conditions: e.conditions.map(bh),
        join: e.join,
        kind: "custom",
      };
    case "dateGroup":
      return {
        columnNumber: e.columnNumber,
        items: e.items.map(Sh),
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
function bh(e) {
  return { ...e };
}
function Sh(e) {
  return { ...e };
}
function xh(e) {
  let t = e.find(([r]) => r === "style")?.[1];
  if (t === void 0) return null;
  let n = Number(t);
  return Number.isInteger(n) ? n : null;
}
function wh(e) {
  let t = U(k(e), "hidden");
  return t === "1" || t === "true";
}
function yh(e) {
  let t = U(k(e), "width");
  if (t === void 0) return null;
  let n = Number(t);
  return Number.isFinite(n) ? n : null;
}
var Pn = class {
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
    let r = Y(t, n),
      o = this.cellHandles.get(r);
    return (o || ((o = new un(this, r)), this.cellHandles.set(r, o)), o);
  }
  batch(t) {
    return this.workbook.batch(() => t(this));
  }
  getCell(t, n) {
    return typeof t == "number"
      ? this.readCellSnapshotByIndexes(t, n).value
      : this.readCellSnapshot(Y(t, n)).value;
  }
  getDisplayValue(t, n) {
    let r =
      typeof t == "number"
        ? this.readCellSnapshotByIndexes(t, n)
        : this.readCellSnapshot(Y(t, n));
    return Gh(r);
  }
  getStyleId(t, n) {
    return typeof t == "number"
      ? this.readCellSnapshotByIndexes(t, n).styleId
      : this.readCellSnapshot(Y(t, n)).styleId;
  }
  getStyle(t, n) {
    let r =
      typeof t == "number"
        ? this.readCellSnapshotByIndexes(t, n).styleId
        : this.readCellSnapshot(Y(t, n)).styleId;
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
    let n = ge(t);
    return Ca(this.getSheetIndex().xml, n);
  }
  getColumnStyle(t) {
    let n = this.getColumnStyleId(t);
    return n === null ? null : this.workbook.getStyle(n);
  }
  getColumnHidden(t) {
    return ka(this.getSheetIndex().xml, ge(t));
  }
  getColumnWidth(t) {
    return va(this.getSheetIndex().xml, ge(t));
  }
  getColumnWidths() {
    let t = {};
    for (let n of qe(this.getSheetIndex().xml)) {
      let r = n.attributes.find(([s]) => s === "width")?.[1],
        o = r === void 0 ? null : Number(r),
        i = o !== null && Number.isFinite(o) ? o : null;
      for (let s = n.min; s <= n.max; s += 1) {
        let l = pe(s);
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
    let { sourceAddress: i, targetAddress: s } = Ol(t, n, r, o);
    this.setStyleId(s, this.getStyleId(i));
  }
  setStyle(t, n, r) {
    return typeof t == "number"
      ? this.cloneStyle(t, n, r)
      : this.cloneStyle(t, n ?? {});
  }
  setAlignment(t, n, r) {
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = ga(t, n, r),
      s = this.workbook.cloneStyle(this.getStyleId(o) ?? 0, {
        alignment: i,
        applyAlignment: i === null ? null : !0,
      });
    return (this.setStyleId(o, s), s);
  }
  setFont(t, n, r) {
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = ba(t, n, r),
      s = this.getStyleId(o) ?? 0,
      l = this.workbook.getStyle(s);
    if (!l) throw new p("Cell style not found");
    let a = this.workbook.cloneFont(l.fontId, i),
      u = this.workbook.cloneStyle(s, { fontId: a, applyFont: !0 });
    return (this.setStyleId(o, u), a);
  }
  setFill(t, n, r) {
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = Sa(t, n, r),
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
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = xa(t, n, r),
      s = this.getStyleId(o) ?? 0,
      l = this.workbook.getStyle(s);
    if (!l) throw new p("Cell style not found");
    let a = this.workbook.cloneBorder(l.borderId, i),
      u = this.workbook.cloneStyle(s, { borderId: a, applyBorder: !0 });
    return (this.setStyleId(o, u), a);
  }
  setNumberFormat(t, n, r) {
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = typeof t == "number" ? (r ?? "") : n,
      s = this.getStyleId(o) ?? 0,
      l = this.workbook.ensureNumberFormat(i),
      a = this.workbook.cloneStyle(s, { numFmtId: l, applyNumberFormat: !0 });
    return (this.setStyleId(o, a), l);
  }
  cloneStyle(t, n, r) {
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = pa(t, n, r),
      s = this.workbook.cloneStyle(this.getStyleId(o) ?? 0, i);
    return (this.setStyleId(o, s), s);
  }
  rename(t) {
    this.workbook.renameSheet(this.name, t);
  }
  getFormula(t, n) {
    return typeof t == "number"
      ? this.readCellSnapshotByIndexes(t, n).formula
      : this.readCellSnapshot(Y(t, n)).formula;
  }
  recalculate() {
    return Pl(this.workbook, this);
  }
  recalculateCell(t, n) {
    let r = Y(t, n);
    return Xl(this.workbook, this, r);
  }
  get rowCount() {
    return this.getSheetIndex().usedBounds?.maxRow ?? 0;
  }
  get columnCount() {
    return this.getSheetIndex().usedBounds?.maxColumn ?? 0;
  }
  getHeaders(t = 1) {
    return (O(t), this.getRow(t).map((n) => (typeof n == "string" ? n : "")));
  }
  getRowStyleId(t) {
    return (O(t), Sr(this.getSheetIndex().rows.get(t)?.attributesSource));
  }
  getRowStyle(t) {
    let n = this.getRowStyleId(t);
    return n === null ? null : this.workbook.getStyle(n);
  }
  getRowHidden(t) {
    return (O(t), xr(this.getSheetIndex().rows.get(t)?.attributesSource));
  }
  getRowHeight(t) {
    return (O(t), Nn(this.getSheetIndex().rows.get(t)?.attributesSource));
  }
  getRowHeights() {
    let t = {};
    for (let [n, r] of this.getSheetIndex().rows) {
      let o = Nn(r.attributesSource);
      o !== null && (t[String(n)] = o);
    }
    return t;
  }
  getRow(t) {
    O(t);
    let n = this.getSheetIndex().rows.get(t);
    if (!n || n.cells.length === 0) return [];
    let r = [],
      o = n.maxColumnNumber;
    for (let i = 1; i <= o; i += 1) r.push(this.getCell(t, i));
    return r;
  }
  getRowEntries(t) {
    return this.getPhysicalRowEntries(t).filter((n) => wi(n));
  }
  getPhysicalRowEntries(t) {
    O(t);
    let n = this.getSheetIndex().rows.get(t);
    return n ? n.cells.map((r) => kn(r)) : [];
  }
  getColumn(t) {
    let n = ge(t),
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
    return this.getPhysicalColumnEntries(t).filter((n) => wi(n));
  }
  getPhysicalColumnEntries(t) {
    let n = ge(t),
      r = [],
      o = this.getSheetIndex();
    for (let i of o.rowNumbers) {
      let s = o.rows.get(i)?.cellsByColumn[n];
      s && r.push(kn(s));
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
    O(t);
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
    let r = pu(n),
      o = zh(t, r);
    if (r.mode === "append" || r.mode === "update" || r.mode === "upsert") {
      this.importRecords(o, r);
      return;
    }
    let i = r.headerOrder ?? yi(o);
    (i.length > 0 && this.setHeaders(i, r.headerRow),
      this.setRecords(o, r.headerRow));
  }
  toCsv(t = 1) {
    let n = Dh(t),
      r = En(this.getHeaders(n.headerRow));
    return r.length === 0
      ? ""
      : [
          ...(n.includeHeaders ? [r] : []),
          ...this.getRecords(n.headerRow).map((i) =>
            r.map((s) => Lh(i[s] ?? null)),
          ),
        ]
          .map((i) => i.map((s) => Oh(s)).join(","))
          .join(n.lineEnding);
  }
  fromCsv(t, n = 1) {
    let r = pu(n),
      o = Bh(t);
    if (o.length === 0) return;
    let i = o[0].map((l) => (r.trimHeaders ? l.trim() : l)),
      s = o.slice(1).map((l) => {
        let a = {};
        for (let u = 0; u < i.length; u += 1) {
          let c = i[u];
          if (!c) continue;
          let f = l[u] ?? "",
            d = r.trimValues ? f.trim() : f;
          a[c] = r.inferTypes ? Vh(d) : d.length === 0 ? null : d;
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
      i = yi(t);
    if (o === "replace")
      return (
        this.fromJson(t, r),
        {
          headers: i.length > 0 ? i : En(this.getHeaders(r)),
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
          headers: En(this.getHeaders(r)),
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
          headers: En(this.getHeaders(r)),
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
        headers: En(this.getHeaders(r)),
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
    let n = X(t);
    return (
      this.workbook.setDefinedName("_xlnm.Print_Area", n, { scope: this.name }),
      n
    );
  }
  getPrintTitles() {
    let t = this.workbook.getDefinedName("_xlnm.Print_Titles", this.name);
    if (!t) return { columns: null, rows: null };
    let n = { columns: null, rows: null };
    for (let r of Uh(t)) {
      let o = r.indexOf("!"),
        i = o === -1 ? r : r.slice(o + 1);
      Hh(i) ? (n.rows = gu(i)) : _h(i) && (n.columns = bu(i));
    }
    return n;
  }
  setPrintTitles(t) {
    let n = t.rows === void 0 ? this.getPrintTitles().rows : t.rows,
      r = t.columns === void 0 ? this.getPrintTitles().columns : t.columns,
      o = [],
      i = { columns: r == null ? null : bu(r), rows: n == null ? null : gu(n) };
    return (
      n != null && o.push(`${ur(this.name)}!${i.rows}`),
      r != null && o.push(`${ur(this.name)}!${i.columns}`),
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
    return Gl(this.getSheetIndex().xml);
  }
  protect(t = {}) {
    let n = this.getSheetIndex().xml,
      r = Zl(n, t);
    return (r !== n && this.writeSheetXml(r), this.getProtection());
  }
  unprotect() {
    let t = this.getSheetIndex().xml,
      n = Kl(t);
    n !== t && this.writeSheetXml(n);
  }
  getRange(t) {
    let { startRow: n, endRow: r, startColumn: o, endColumn: i } = W(t),
      s = [];
    for (let l = n; l <= r; l += 1) {
      let a = [];
      for (let u = o; u <= i; u += 1) a.push(this.getCell(D(l, u)));
      s.push(a);
    }
    return s;
  }
  setRangeStyle(t, n) {
    this.batch((r) => {
      Ci(t, (o) => {
        r.setStyle(o, n);
      });
    });
  }
  setRangeNumberFormat(t, n) {
    this.batch((r) => {
      Ci(t, (o) => {
        r.setNumberFormat(o, n);
      });
    });
  }
  setRangeBackgroundColor(t, n) {
    this.batch((r) => {
      Ci(t, (o) => {
        r.setBackgroundColor(o, n);
      });
    });
  }
  copyRangeStyle(t, n) {
    let r = W(t),
      o = W(n),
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
      if (r) for (let o of r.cells) wi(o.snapshot) && (yield kn(o));
    }
  }
  *iterPhysicalCellEntries() {
    let t = this.getSheetIndex();
    for (let n of t.rowNumbers) {
      let r = t.rows.get(n);
      if (r) for (let o of r.cells) yield kn(o);
    }
  }
  getRangeRef() {
    return hr(this.getSheetIndex().usedBounds);
  }
  getPhysicalRangeRef() {
    return hr(this.getPhysicalBounds());
  }
  readWindow(t, n) {
    return (
      this.ensureReadableState(),
      n?.mode === "value"
        ? iu(this.workbook, this, t)
        : ou(this.workbook, this, t)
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
    let { startRow: r, endRow: o } = W(n.clampedRange),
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
    let { startColumn: r, endColumn: o } = W(n.clampedRange),
      i = new Set(n.hiddenColumns);
    for (let s = r; s <= o; s += 1) {
      let l = pe(s);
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
    return An(this.getSheetIndex().xml);
  }
  getAutoFilter() {
    return Bl(this.getSheetIndex().xml);
  }
  getAutoFilterDefinition() {
    return pn(this.getSheetIndex().xml);
  }
  getFreezePane() {
    return en(this.getSheetIndex().xml);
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
    return ja(this.getSheetIndex().xml);
  }
  getDataValidations() {
    return Hl(this.getSheetIndex().xml);
  }
  getDataValidation(t) {
    let n = be(t);
    return this.getDataValidations().find((r) => r.range === n) ?? null;
  }
  getTables(t) {
    let n = this.getTableReferences();
    return t?.includeAutoFilter !== !0
      ? oa(n, (r) => this.workbook.readEntryText(r))
      : n
          .map((r) => {
            let o = this.workbook.readEntryText(r.path),
              i = vn(o, r.path);
            return i ? { ...i, autoFilter: Yn(o) } : null;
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
        s = vn(i, o.path);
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
      getAutoFilterDefinition: () => Yn(r().tableXml),
      setAutoFilterDefinition: (o) => {
        let { metadata: i, tableXml: s, tableReference: l } = r();
        if (X(o.range) !== i.range)
          throw new p(
            `Table autoFilter range must match table range: ${X(o.range)} !== ${i.range}`,
          );
        let a = To(s, o);
        a !== s && this.workbook.writeEntryText(l.path, a);
      },
      setAutoFilterColumn: (o) => {
        let { tableXml: i, tableReference: s } = r(),
          l = Us(i, o);
        l !== i && this.workbook.writeEntryText(s.path, l);
      },
      clearAutoFilterColumns: (o) => {
        let { tableXml: i, tableReference: s } = r(),
          l = Hs(i, o);
        l !== i && this.workbook.writeEntryText(s.path, l);
      },
    };
  }
  getComments() {
    this.ensureReadableState();
    let t = Fn(
      this.workbook.readEntryText(this.path),
      this.path,
      this.readSheetRelationshipsXml(),
    );
    return !t.commentsPath ||
      !this.workbook.listEntries().includes(t.commentsPath)
      ? []
      : Rr(this.workbook.readEntryText(t.commentsPath)).comments;
  }
  getComment(t) {
    let n = z(t);
    return this.getComments().find((r) => r.address === n) ?? null;
  }
  comment(t) {
    return this.getComment(t);
  }
  getCommentsInRange(t) {
    let { startRow: n, endRow: r, startColumn: o, endColumn: i } = W(t);
    return Ar(this.getComments(), n, r, o, i);
  }
  getHyperlinks() {
    return Yl(this.getSheetIndex().xml, Ql(this.readSheetRelationshipsXml()));
  }
  getHyperlink(t) {
    let n = z(t);
    return this.getHyperlinks().find((r) => r.address === n) ?? null;
  }
  hyperlink(t) {
    return this.getHyperlink(t);
  }
  setHyperlink(t, n, r = {}) {
    let o = z(t);
    r.text !== void 0 && this.setCell(o, r.text);
    let i = fa(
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
    let n = z(t),
      r = this.getSheetIndex().xml,
      o = this.readSheetRelationshipsXml(),
      i = da(r, o, n);
    (i.sheetXml !== r && this.writeSheetXml(i.sheetXml),
      i.relationshipsXml !== o &&
        this.writeSheetRelationshipsXml(i.relationshipsXml));
  }
  clearHyperlinks() {
    for (let t of this.getHyperlinks()) this.removeHyperlink(t.address);
  }
  setComment(t, n, r = {}) {
    let o = z(t),
      i = this.getSheetIndex().xml,
      s = i,
      l = this.readSheetRelationshipsXml(),
      a = this.readContentTypesXml(),
      u = this.workbook.listEntries(),
      c = Fn(i, this.path, l),
      f =
        c.commentsPath && u.includes(c.commentsPath)
          ? Rr(this.workbook.readEntryText(c.commentsPath)).comments
          : [],
      d = f.find((x) => x.address === o) ?? null,
      m = [
        ...f.filter((x) => x.address !== o),
        {
          address: o,
          author: r.author ?? d?.author ?? f[0]?.author ?? "fastxlsx",
          text: n,
        },
      ].sort((x, y) => _e(x.address, y.address)),
      h = c.commentsPath;
    if (!h) {
      h = li(u);
      let x = ut(l);
      ((l = Rn(l, x, kr, Yt(this.path, h))), (a = gr(a, h, ni)));
    }
    let g = c.legacyDrawingRelationshipId,
      S = c.vmlPath;
    return (
      (!g || !S) &&
        ((g = c.legacyDrawingRelationshipId ?? ut(l)),
        (S = c.vmlPath ?? ai(u)),
        (l = Tn(l, g, vr, Yt(this.path, S))),
        (s = oi(s, g)),
        (a = si(a, "vml", ri))),
      this.workbook.writeEntryText(h, Tr(m)),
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
    let n = z(t),
      r = this.getSheetIndex().xml,
      o = this.readSheetRelationshipsXml(),
      i = Fn(r, this.path, o);
    if (
      !i.commentsPath ||
      !this.workbook.listEntries().includes(i.commentsPath)
    )
      return;
    let s = Rr(this.workbook.readEntryText(i.commentsPath)).comments,
      l = s.filter((f) => f.address !== n);
    if (l.length === s.length) return;
    if (l.length > 0) {
      (this.workbook.writeEntryText(i.commentsPath, Tr(l)),
        i.vmlPath && this.workbook.writeEntryText(i.vmlPath, Ir(l)));
      return;
    }
    let a = o,
      u = r,
      c = this.readContentTypesXml();
    (this.workbook.removeEntry(i.commentsPath),
      (c = In(c, i.commentsPath)),
      i.commentsRelationshipId && (a = Le(a, i.commentsRelationshipId)),
      i.vmlPath && this.workbook.removeEntry(i.vmlPath),
      i.vmlRelationshipId && (a = Le(a, i.vmlRelationshipId)),
      (u = ii(u)),
      u !== r && this.writeSheetXml(u),
      a !== o && this.writeSheetRelationshipsXml(a),
      c !== this.readContentTypesXml() && this.writeContentTypesXml(c));
  }
  clearComments() {
    for (let t of this.getComments()) this.removeComment(t.address);
  }
  setAutoFilter(t) {
    let n = X(t),
      r = Ls(this.getSheetIndex().xml, n);
    r !== this.getSheetIndex().xml && this.writeSheetXml(r);
  }
  setAutoFilterDefinition(t) {
    let n = Ro(this.getSheetIndex().xml, t);
    n !== this.getSheetIndex().xml && this.writeSheetXml(n);
  }
  setAutoFilterColumn(t) {
    let n = Os(this.getSheetIndex().xml, t);
    n !== this.getSheetIndex().xml && this.writeSheetXml(n);
  }
  clearAutoFilterColumns(t) {
    let n = Bs(this.getSheetIndex().xml, t);
    n !== this.getSheetIndex().xml && this.writeSheetXml(n);
  }
  removeAutoFilter() {
    let t = Ul(this.getSheetIndex().xml);
    t !== this.getSheetIndex().xml && this.writeSheetXml(t);
  }
  clearAutoFilter() {
    this.removeAutoFilter();
  }
  freezePane(t, n = 0) {
    Vl(t, n);
    let r = qa(this.getSheetIndex().xml, t, n);
    r !== this.getSheetIndex().xml && this.writeSheetXml(r);
  }
  unfreezePane() {
    let t = Ga(this.getSheetIndex().xml);
    t !== this.getSheetIndex().xml && this.writeSheetXml(t);
  }
  setSelection(t, n = t) {
    let r = z(t),
      o = be(n),
      i = Za(this.getSheetIndex().xml, r, o);
    i !== this.getSheetIndex().xml && this.writeSheetXml(i);
  }
  clearSelection() {
    let t = Ka(this.getSheetIndex().xml);
    t !== this.getSheetIndex().xml && this.writeSheetXml(t);
  }
  setDataValidation(t, n = {}) {
    let r = be(t),
      o = jl(this.getSheetIndex().xml, _l(r, n), r);
    o !== this.getSheetIndex().xml && this.writeSheetXml(o);
  }
  clearDataValidations() {
    for (let t of this.getDataValidations()) this.removeDataValidation(t.range);
  }
  removeDataValidation(t) {
    let n = be(t),
      r = ql(this.getSheetIndex().xml, n);
    r !== this.getSheetIndex().xml && this.writeSheetXml(r);
  }
  addTable(t, n = {}) {
    let r = X(t),
      o = this.getTables(),
      i = n.name ?? la(this.workbook.listEntries());
    if ((aa(i), o.some((c) => c.name === i || c.displayName === i)))
      throw new p(`Table already exists: ${i}`);
    let s = ia(this.workbook.listEntries()),
      l = sa(this.workbook.listEntries(), (c) =>
        this.workbook.readEntryText(c),
      ),
      a = ut(this.readSheetRelationshipsXml()),
      u = ua(r, l, i, this.getRange(r)[0] ?? []);
    return (
      this.workbook.writeEntryText(s, u),
      this.writeSheetRelationshipsXml(
        Rn(this.readSheetRelationshipsXml(), a, ra, Yt(this.path, s)),
      ),
      this.writeSheetXml(ca(this.getSheetIndex().xml, a)),
      this.writeContentTypesXml(gr(this.readContentTypesXml(), s, na)),
      { name: i, displayName: i, range: r, path: s }
    );
  }
  removeTable(t) {
    let n = Ko(
      this.getTableReferences(),
      (r) => this.workbook.readEntryText(r),
      t,
    );
    if (!n) throw new p(`Table not found: ${t}`);
    (this.writeSheetXml(Yo(this.getSheetIndex().xml, [n.relationshipId])),
      this.writeSheetRelationshipsXml(
        Le(this.readSheetRelationshipsXml(), n.relationshipId),
      ),
      this.writeContentTypesXml(In(this.readContentTypesXml(), n.path)),
      this.workbook.removeEntry(n.path));
  }
  insertRow(t, n = 1) {
    (O(t), Cn(n));
    let r = this.getSheetIndex(),
      o = this.getComments(),
      i = r.xml,
      s = this.getMergedRanges().map((l) => ll(l, t, n));
    ((i = Er(r, (l) => Mo(r.xml, l, this.name, 0, 0, t, n))),
      (i = je(i, s)),
      (i = bn(i, 0, 0, t, n, "shift")),
      this.writeSheetXml(i),
      this.syncReferencedFormulasInOtherSheets((l) =>
        qt(l, this.name, 0, 0, t, n, !1),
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
      o.length > 0 && this.writeComments(ui(o, 0, 0, t, n)));
  }
  insertColumn(t, n = 1) {
    let r = ge(t);
    Cn(n);
    let o = this.getSheetIndex(),
      i = this.getComments(),
      s = o.xml,
      l = this.getMergedRanges().map((a) => sl(a, r, n));
    ((s = Er(o, (a) =>
      a.selfClosing || a.cells.length === 0
        ? o.xml.slice(a.start, a.end)
        : Mo(o.xml, a, this.name, r, n, 0, 0),
    )),
      (s = je(s, l)),
      (s = ei(s, r, n, "shift")),
      (s = bn(s, r, n, 0, 0, "shift")),
      this.writeSheetXml(s),
      this.syncReferencedFormulasInOtherSheets((a) =>
        qt(a, this.name, r, n, 0, 0, !1),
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
      i.length > 0 && this.writeComments(ui(i, r, n, 0, 0)));
  }
  deleteRow(t, n = 1) {
    (O(t), Cn(n));
    let r = this.getSheetIndex(),
      o = this.getComments(),
      i = t + n - 1,
      s = r.xml,
      l = this.getMergedRanges()
        .map((a) => ul(a, t, n))
        .filter((a) => a !== null);
    ((s = Er(r, (a) =>
      a.rowNumber >= t && a.rowNumber <= i ? "" : ol(r.xml, a, this.name, t, n),
    )),
      (s = je(s, l)),
      (s = bn(s, 0, 0, t, n, "delete")),
      this.writeSheetXml(s),
      this.syncReferencedFormulasInOtherSheets((a) =>
        Gt(a, this.name, 0, 0, t, n, !1),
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
      o.length > 0 && this.writeComments(ci(o, 0, 0, t, n)));
  }
  deleteColumn(t, n = 1) {
    let r = ge(t);
    Cn(n);
    let o = this.getSheetIndex(),
      i = this.getComments(),
      s = o.xml,
      l = this.getMergedRanges()
        .map((a) => al(a, r, n))
        .filter((a) => a !== null);
    ((s = Er(o, (a) => il(o.xml, a, this.name, r, n))),
      (s = je(s, l)),
      (s = ei(s, r, n, "delete")),
      (s = bn(s, r, n, 0, 0, "delete")),
      this.writeSheetXml(s),
      this.syncReferencedFormulasInOtherSheets((a) =>
        Gt(a, this.name, r, n, 0, 0, !1),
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
      i.length > 0 && this.writeComments(ci(i, r, n, 0, 0)));
  }
  sortRange(t, n) {
    let r = X(t),
      o = kh(r, n),
      i = this.getSheetIndex().xml,
      s = pn(i),
      l = this.getTableReferences()
        .map((d) => {
          let m = this.workbook.readEntryText(d.path),
            h = vn(m, d.path);
          return h
            ? { autoFilter: Yn(m), metadata: h, tableReference: d, tableXml: m }
            : null;
        })
        .filter((d) => d !== null);
    if (this.getComments().filter((d) => Xh(d.address, o)).length > 0)
      throw new p(
        `sortRange does not yet support worksheet comments inside ${r}`,
      );
    let c = [
        ...o.sourceRows.map((d) =>
          vh(d, o, (m) => this.getCurrentCellWriteState(m)),
        ),
      ].sort((d, m) => Rh(d, m, o.conditions)),
      f = new Map(c.map((d, m) => [d.rowNumber, o.dataStartRow + m]));
    this.batch(() => {
      for (let h = 0; h < c.length; h += 1) {
        let g = c[h],
          S = o.dataStartRow + h;
        for (let x = o.startColumn; x <= o.endColumn; x += 1) {
          let y = D(S, x),
            C = g.cells.get(x);
          if (!C || !C.snapshot.exists || !C.cellXml) {
            this.getCurrentCellWriteState(y).snapshot.exists &&
              this.stagePendingCellMutation(y, {
                kind: "delete",
                snapshot: Xr(),
              });
            continue;
          }
          let I = Ah(C.cellXml, g.rowNumber, S, x);
          this.stagePendingCellMutation(y, {
            attributesSource: Xn(I),
            kind: "set",
            snapshot: Ih(C.snapshot, g.rowNumber, S),
            xml: I,
          });
        }
      }
      let d = i;
      ((d = je(
        d,
        An(i).map((h) => vi(h, o, f)),
      )),
        (d = Fh(d, o, f)),
        (d = Mh(d, o, f)));
      let m = { range: r, conditions: o.conditions.map((h) => ({ ...h })) };
      ((d =
        s && s.range === r
          ? Ro(d, { range: s.range, columns: s.columns, sortState: m })
          : Vs(d, m)),
        d !== this.getSheetIndex(!1).xml && this.writeSheetXml(d));
      for (let h of l) {
        if (h.metadata.range !== r && h.autoFilter?.range !== r) continue;
        let g = To(h.tableXml, {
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
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = this.getCurrentCellWriteState(o),
      s = Ua(t, n, r),
      l = La(o, s, i.attributesSource);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(o, {
        attributesSource: Xn(l),
        kind: "set",
        snapshot: Ph(s, i.snapshot.styleId),
        xml: l,
      });
      return;
    }
    this.writeCellXml(o, l);
  }
  setStyleId(t, n, r) {
    let o = Y(t, typeof t == "number" ? n : void 0),
      i = wa(t, n, r),
      s = this.getCurrentCellWriteState(o),
      l = Va(o, i, s.attributesSource, s.cellXml);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(o, {
        attributesSource: Xn(l),
        kind: "set",
        snapshot: $h(s.snapshot, i),
        xml: l,
      });
      return;
    }
    this.writeCellXml(o, l);
  }
  setColumnStyleId(t, n) {
    let r = ge(t);
    br(n);
    let o = Ia(this.getSheetIndex().xml, r, n);
    o !== this.getSheetIndex().xml && this.writeSheetXml(o);
  }
  setColumnHidden(t, n) {
    let r = ge(t),
      o = this.getSheetIndex().xml,
      i = Aa(o, r, n);
    i !== o && this.writeSheetXml(i);
  }
  setColumnWidth(t, n) {
    let r = ge(t);
    hu(n, "column width");
    let o = this.getSheetIndex().xml,
      i = Na(o, r, n);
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
    let r = Y(t, n);
    if (!this.getCurrentCellWriteState(r).snapshot.exists) return;
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(r, { kind: "delete", snapshot: Xr() });
      return;
    }
    let i = this.getSheetIndex(),
      s = Sn(i, r);
    if (!s) return;
    let l = i.rows.get(s.rowNumber);
    if (l && l.cells.length === 1) {
      let a = _o(i.xml.slice(l.start, s.start) + i.xml.slice(s.end, l.end));
      this.writeSheetXml(i.xml.slice(0, l.start) + a + i.xml.slice(l.end));
      return;
    }
    this.writeSheetXml(i.xml.slice(0, s.start) + i.xml.slice(s.end));
  }
  setFormula(t, n, r, o = {}) {
    let i = Y(t, typeof t == "number" ? n : void 0),
      s = this.getCurrentCellWriteState(i),
      { formula: l, formulaOptions: a } = Ha(t, n, r, o),
      u = a.cachedValue ?? null,
      c = Oa(i, l, u, s.attributesSource);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(i, {
        attributesSource: Xn(c),
        kind: "set",
        snapshot: ki(l, u, s.snapshot.styleId),
        xml: c,
      });
      return;
    }
    this.writeCellXml(i, c);
  }
  applyRecalculatedFormulaValue(t, n, r) {
    let o = z(t),
      i = this.getCurrentCellWriteState(o);
    if (!i.cellXml || i.snapshot.formula === null)
      throw new p(`Cell is not a formula cell: ${o}`);
    let s = za(o, i.cellXml, n, r?.text ?? null);
    if (this.workbook.isBatching()) {
      this.stagePendingCellMutation(o, {
        attributesSource: Xn(s),
        kind: "set",
        snapshot: ki(i.snapshot.formula, n, i.snapshot.styleId, r),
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
    (O(n), lt(r), this.setRow(n, t, r));
  }
  setRowStyleId(t, n) {
    (O(t), br(n));
    let r = this.getSheetIndex(),
      o = r.rows.get(t);
    if (!o) {
      if (n === null) return;
      let i = Jt(r, t);
      this.writeSheetXml(r.xml.slice(0, i) + Ta(t, n) + r.xml.slice(i));
      return;
    }
    this.writeSheetXml(
      r.xml.slice(0, o.start) + Ra(r.xml, o, n) + r.xml.slice(o.end),
    );
  }
  setRowHidden(t, n) {
    O(t);
    let r = this.getSheetIndex(),
      o = r.rows.get(t);
    if (!o) {
      if (!n) return;
      let i = Jo(t, { hidden: !0 });
      if (!i) return;
      let s = Jt(r, t);
      this.writeSheetXml(r.xml.slice(0, s) + i + r.xml.slice(s));
      return;
    }
    this.writeSheetXml(
      r.xml.slice(0, o.start) +
        Qo(r.xml, o, { hidden: n }) +
        r.xml.slice(o.end),
    );
  }
  setRowHeight(t, n) {
    (O(t), hu(n, "row height"));
    let r = this.getSheetIndex(),
      o = r.rows.get(t);
    if (!o) {
      if (n === null) return;
      let i = Jo(t, { height: n });
      if (!i) return;
      let s = Jt(r, t);
      this.writeSheetXml(r.xml.slice(0, s) + i + r.xml.slice(s));
      return;
    }
    this.writeSheetXml(
      r.xml.slice(0, o.start) +
        Qo(r.xml, o, { height: n }) +
        r.xml.slice(o.end),
    );
  }
  setRowStyle(t, n) {
    return this.cloneRowStyle(t, n);
  }
  cloneRowStyle(t, n = {}) {
    O(t);
    let r = this.workbook.cloneStyle(this.getRowStyleId(t) ?? 0, n);
    return (this.setRowStyleId(t, r), r);
  }
  addMergedRange(t) {
    let n = X(t),
      r = this.getMergedRanges();
    r.includes(n) ||
      this.writeSheetXml(je(this.getSheetIndex().xml, [...r, n]));
  }
  removeMergedRange(t) {
    let n = X(t),
      r = this.getMergedRanges().filter((o) => o !== n);
    this.writeSheetXml(je(this.getSheetIndex().xml, r));
  }
  clearMergedRanges() {
    this.writeSheetXml(je(this.getSheetIndex().xml, []));
  }
  setRow(t, n, r = 1) {
    (O(t), lt(r));
    for (let o = 0; o < n.length; o += 1) this.setCell(D(t, r + o), n[o]);
  }
  appendRow(t, n = 1) {
    lt(n);
    let r = (this.getSheetIndex().rowNumbers.at(-1) ?? 0) + 1;
    return (this.setRow(r, t, n), r);
  }
  appendRows(t, n = 1) {
    lt(n);
    let r = [],
      o = (this.getSheetIndex().rowNumbers.at(-1) ?? 0) + 1;
    for (let i of t) (this.setRow(o, i, n), r.push(o), (o += 1));
    return r;
  }
  setColumn(t, n, r = 1) {
    let o = ge(t);
    O(r);
    for (let i = 0; i < n.length; i += 1) this.setCell(D(r + i, o), n[i]);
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
    if ((O(t), Object.keys(n).length === 0)) return;
    let o = this.resolveRecordHeaderMap(r, [n], t > r);
    this.writeRecordRow(t, n, o, !1);
  }
  replaceRecord(t, n, r = 1) {
    if ((O(t), Object.keys(n).length === 0)) return;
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
    if ((O(t), O(n), t <= n)) throw new p(`Cannot delete header row: ${t}`);
    let r = this.getSheetIndex().rows.get(t);
    if (!r) return;
    let o =
      this.getSheetIndex().xml.slice(0, r.start) +
      this.getSheetIndex().xml.slice(r.end);
    this.writeSheetXml(o);
  }
  deleteRecords(t, n = 1) {
    O(n);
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
    let n = z(t);
    if (this.hasPendingCellMutations) {
      let o = this.pendingCellMutations.get(n);
      if (o) return o.snapshot;
    }
    let r = Sn(this.getSheetIndex(!1), n);
    return Xo(r);
  }
  readCellSnapshotByIndexes(t, n) {
    if ((O(t), n === void 0)) throw new p(`Missing column index for row: ${t}`);
    let r = ge(n);
    if (this.hasPendingCellMutations) {
      let i = this.pendingCellMutations.get(D(t, r));
      if (i) return i.snapshot;
    }
    let o = this.getSheetIndex(!1).rows.get(t);
    return Xo(o?.cellsByColumn[r]);
  }
  getHeaderMap(t) {
    return (O(t), ma(this.getRow(t)));
  }
  resolveRecordHeaderMap(t, n, r) {
    let o = this.getHeaderMap(t);
    if (o.size > 0 || !r || !Wh(this.getRow(t))) return o;
    let i = yi(n);
    return i.length === 0 ? o : (this.setHeaders(i, t), this.getHeaderMap(t));
  }
  findRecordRow(t, n, r) {
    O(r);
    let o = this.getSheetIndex().rowNumbers.at(-1) ?? r;
    for (let i = r + 1; i <= o; i += 1) {
      let s = this.getRecord(i, r);
      if (s && Object.hasOwn(s, t) && s[t] === n) return i;
    }
    return null;
  }
  writeRecordRow(t, n, r, o) {
    ha(t, n, r, o, (i, s) => this.setCell(i, s));
  }
  setRange(t, n) {
    let r = z(t);
    if (n.length === 0) return;
    let o = n[0]?.length ?? 0;
    if (o === 0) throw new p("Range values must contain at least one column");
    for (let l of n)
      if (l.length !== o) throw new p("Range values must be rectangular");
    let { rowNumber: i, columnNumber: s } = j(r);
    for (let l = 0; l < n.length; l += 1) {
      let a = n[l];
      for (let u = 0; u < a.length; u += 1) this.setCell(D(i + l, s + u), a[u]);
    }
  }
  getSheetIndex(t = !0) {
    return (
      t && this.ensureReadableState(),
      this.sheetIndex
        ? this.sheetIndex
        : ((this.sheetIndex = kt(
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
      r = Sn(n, t);
    return r
      ? {
          attributesSource: r.attributesSource,
          cellXml: n.xml.slice(r.start, r.end),
          snapshot: r.snapshot,
        }
      : { snapshot: Xr() };
  }
  stagePendingCellMutation(t, n) {
    let { rowNumber: r, columnNumber: o } = j(t);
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
      n = Su(t, this.pendingCellMutations.values());
    (this.workbook.writeEntryText(this.path, n),
      (this.sheetIndex = kt(this.workbook, n)),
      this.pendingCellMutations.clear(),
      (this.hasPendingCellMutations = !1));
  }
  writeCellXml(t, n) {
    let r = this.getSheetIndex(),
      o = Sn(r, t),
      i = o ? r.xml.slice(0, o.start) + n + r.xml.slice(o.end) : Ba(r, t, n);
    this.writeSheetXml(i);
  }
  syncReferencedFormulasInOtherSheets(t) {
    for (let n of this.workbook.getSheets())
      n.path !== this.path && n.rewriteFormulaTexts(t);
  }
  rewriteFormulaTexts(t) {
    let n = this.getSheetIndex().xml,
      r = !1,
      o = ke(n, "f", (i) => {
        let s = N(i.innerXml ?? ""),
          l = t(s);
        return l === s
          ? i.source
          : ((r = !0), H("f", R(i.attributesSource), A(l)));
      });
    r && this.writeSheetXml(o);
  }
  getTableReferences() {
    return Pa(
      this.getSheetIndex().xml,
      this.path,
      this.workbook.listEntries(),
      (t) => this.workbook.readEntryText(t),
    );
  }
  findTableReferenceByName(t) {
    return Ko(
      this.getTableReferences(),
      (n) => this.workbook.readEntryText(n),
      t,
    );
  }
  readSheetRelationshipsXml() {
    let t = Cr(this.path);
    return this.workbook.listEntries().includes(t)
      ? this.workbook.readEntryText(t)
      : Xa;
  }
  writeSheetRelationshipsXml(t) {
    this.workbook.writeEntryText(Cr(this.path), t);
  }
  writeComments(t) {
    let n = this.getSheetIndex().xml,
      r = this.readSheetRelationshipsXml(),
      o = this.workbook.listEntries(),
      i = Fn(n, this.path, r),
      s = [...t].sort((m, h) => _e(m.address, h.address));
    if (s.length === 0) {
      if (!i.commentsPath || !o.includes(i.commentsPath)) return;
      let m = r,
        h = n,
        g = this.readContentTypesXml();
      (this.workbook.removeEntry(i.commentsPath),
        (g = In(g, i.commentsPath)),
        i.commentsRelationshipId && (m = Le(m, i.commentsRelationshipId)),
        i.vmlPath && this.workbook.removeEntry(i.vmlPath),
        i.vmlRelationshipId && (m = Le(m, i.vmlRelationshipId)),
        (h = ii(h)),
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
      c = li(o);
      let m = ut(a);
      ((a = Rn(a, m, kr, Yt(this.path, c))), (u = gr(u, c, ni)));
    }
    let f = i.legacyDrawingRelationshipId,
      d = i.vmlPath;
    ((!f || !d) &&
      ((f = i.legacyDrawingRelationshipId ?? ut(a)),
      (d = i.vmlPath ?? ai(o)),
      (a = Tn(a, f, vr, Yt(this.path, d))),
      (l = oi(l, f)),
      (u = si(u, "vml", ri))),
      this.workbook.writeEntryText(c, Tr(s)),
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
    let s = (f) => (i === "shift" ? _t(f, t, n, r, o) : jt(f, t, n, r, o)),
      l = [];
    for (let f of this.getTableReferences()) {
      let d = this.workbook.readEntryText(f.path),
        m = $a(d, s, t, n, i);
      if (m === null) {
        l.push(f);
        continue;
      }
      m !== d && this.workbook.writeEntryText(f.path, m);
    }
    if (l.length === 0) return;
    let a = l.map((f) => f.relationshipId),
      u = Yo(this.getSheetIndex().xml, a);
    (u !== this.getSheetIndex().xml && this.writeSheetXml(u),
      this.writeSheetRelationshipsXml(
        a.reduce((f, d) => Le(f, d), this.readSheetRelationshipsXml()),
      ));
    let c = this.readContentTypesXml();
    for (let f of l) ((c = In(c, f.path)), this.workbook.removeEntry(f.path));
    this.writeContentTypesXml(c);
  }
  writeSheetXml(t) {
    let n = kt(this.workbook, t);
    if (this.workbook.isBatching()) {
      (this.workbook.writeEntryText(this.path, t),
        (this.sheetIndex = n),
        (this.hasPendingBatchWrite = !0),
        this.workbook.markSheetDirty(this),
        (this.revision += 1));
      return;
    }
    let r = mr(n);
    (this.workbook.writeEntryText(this.path, r),
      (this.sheetIndex = r === t ? n : kt(this.workbook, r)),
      (this.revision += 1));
  }
  finalizeBatchWrite() {
    if (this.hasPendingCellMutations) {
      let n = this.getSheetIndex(!1),
        r = [...this.pendingCellMutations.values()],
        o = Su(n, r),
        i = Ch(n, r),
        s = mr({ xml: o, usedBounds: i });
      (this.workbook.writeEntryText(this.path, s),
        Co(this.workbook, this.path, s, n, r),
        (this.sheetIndex = void 0),
        this.pendingCellMutations.clear(),
        (this.hasPendingCellMutations = !1),
        (this.hasPendingBatchWrite = !1),
        (this.revision += 1));
      return;
    }
    if (!this.hasPendingBatchWrite || !this.sheetIndex) return;
    let t = mr(this.sheetIndex);
    (this.workbook.writeEntryText(this.path, t),
      Co(this.workbook, this.path, t, this.sheetIndex),
      (this.sheetIndex = t === this.sheetIndex.xml ? this.sheetIndex : void 0),
      (this.hasPendingBatchWrite = !1),
      (this.revision += 1));
  }
};
function Er(e, t) {
  let n = [],
    r = 0;
  for (let o of [...e.rows.values()].sort((i, s) => i.start - s.start))
    (n.push(e.xml.slice(r, o.start), t(o)), (r = o.end));
  return (n.push(e.xml.slice(r)), n.join(""));
}
function Ch(e, t) {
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
  return Po(n, [...n.keys()]);
}
function wi(e) {
  return e.formula !== null || e.value !== null;
}
function kh(e, t) {
  if (t.conditions.length === 0)
    throw new p("sortRange requires at least one sort condition");
  let n = X(e),
    { startRow: r, endRow: o, startColumn: i, endColumn: s } = W(n),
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
function vh(e, t, n) {
  let r = new Map();
  for (let o = t.startColumn; o <= t.endColumn; o += 1) {
    let i = n(D(e, o));
    r.set(o, { cellXml: i.cellXml, snapshot: i.snapshot });
  }
  return {
    cells: r,
    keySnapshots: t.conditions.map(
      (o) => r.get(o.columnNumber)?.snapshot ?? Xr(),
    ),
    originalIndex: e - t.dataStartRow,
    rowNumber: e,
  };
}
function Rh(e, t, n) {
  for (let r = 0; r < n.length; r += 1) {
    let o = n[r],
      i = Th(e.keySnapshots[r], t.keySnapshots[r]);
    if (i !== 0) return o.descending ? -i : i;
  }
  return e.originalIndex - t.originalIndex;
}
function Th(e, t) {
  let n = mu(e),
    r = mu(t);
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
function mu(e) {
  return (
    e.type === "missing" ||
    e.type === "blank" ||
    e.value === null ||
    e.value === ""
  );
}
function Ih(e, t, n) {
  return e.formula === null
    ? { ...e }
    : ki(Ct(e.formula, 0, n - t), e.error ? null : e.value, e.styleId, e.error);
}
function Ah(e, t, n, r) {
  let o = w(e, "c");
  if (!o) return e;
  let i = n - t,
    s = R(o.attributesSource).map(([f, d]) =>
      f === "r" ? [f, D(n, r)] : [f, d],
    ),
    l = `<c ${k(s)}`;
  if (!e.includes("</c>")) return `${l}/>`;
  let a = e.indexOf(">") + 1,
    u = e.lastIndexOf("</c>"),
    c = e.slice(a, u);
  return (
    (c = ke(c, "f", (f) => {
      let d = R(f.attributesSource).map(([h, g]) =>
          h !== "ref" ? [h, g] : [h, Nh(g, 0, i)],
        ),
        m = Ct(N(f.innerXml ?? ""), 0, i);
      return H("f", d, A(m));
    })),
    `${l}>${c}</c>`
  );
}
function Nh(e, t, n) {
  let r = X(e),
    { startRow: o, endRow: i, startColumn: s, endColumn: l } = W(r);
  return ae(o + n, s + t, i + n, l + t);
}
function Fh(e, t, n) {
  return ke(e, "hyperlink", (r) => {
    let o = R(r.attributesSource),
      i = o.findIndex(([u]) => u === "ref");
    if (i === -1) return r.source;
    let s = o[i]?.[1] ?? "",
      l = vi(s, t, n),
      a = [...o];
    return (
      (a[i] = ["ref", l]),
      r.innerXml === null
        ? `<hyperlink ${k(a)}/>`
        : H("hyperlink", a, r.innerXml)
    );
  });
}
function Mh(e, t, n) {
  return ke(e, "dataValidation", (r) => {
    let o = R(r.attributesSource),
      i = o.findIndex(([u]) => u === "sqref");
    if (i === -1) return r.source;
    let s = o[i]?.[1] ?? "",
      l = Eh(s, t, n),
      a = [...o];
    return (
      (a[i] = ["sqref", l]),
      r.innerXml === null
        ? `<dataValidation ${k(a)}/>`
        : H("dataValidation", a, r.innerXml)
    );
  });
}
function Eh(e, t, n) {
  return be(e)
    .split(/\s+/)
    .filter((r) => r.length > 0)
    .map((r) => vi(r, t, n))
    .join(" ");
}
function vi(e, t, n) {
  let r = X(e),
    o = W(r);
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
  return ae(s, o.startColumn, l, o.endColumn);
}
function Xh(e, t) {
  let { rowNumber: n, columnNumber: r } = j(e);
  return (
    n >= t.dataStartRow &&
    n <= t.endRow &&
    r >= t.startColumn &&
    r <= t.endColumn
  );
}
function Xr() {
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
function Ph(e, t) {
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
function $h(e, t) {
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
function yi(e) {
  let t = [],
    n = new Set();
  for (let r of e)
    for (let o of Object.keys(r))
      o.length === 0 || n.has(o) || (n.add(o), t.push(o));
  return t;
}
function Wh(e) {
  return e.length === 0 || e.every((t) => t === null || t === "");
}
function Ci(e, t) {
  let { startRow: n, endRow: r, startColumn: o, endColumn: i } = W(e);
  for (let s = n; s <= r; s += 1) for (let l = o; l <= i; l += 1) t(D(s, l));
}
function hu(e, t) {
  if (e !== null && (!Number.isFinite(e) || e <= 0))
    throw new p(`Invalid ${t}: ${e}`);
}
function En(e) {
  let t = e.length;
  for (; t > 0 && e[t - 1] === "";) t -= 1;
  return e.slice(0, t);
}
function Dh(e) {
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
function pu(e) {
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
function zh(e, t) {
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
function Lh(e) {
  return e === null
    ? ""
    : typeof e == "boolean"
      ? e
        ? "TRUE"
        : "FALSE"
      : String(e);
}
function Vh(e) {
  if (e.length === 0) return null;
  if (e === "TRUE") return !0;
  if (e === "FALSE") return !1;
  let t = Number(e);
  return e.trim() !== "" && Number.isFinite(t) ? t : e;
}
function Oh(e) {
  return /[",\n\r]/.test(e) ? `"${e.replaceAll('"', '""')}"` : e;
}
function Bh(e) {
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
function Uh(e) {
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
function Hh(e) {
  return /^\$?\d+:\$?\d+$/.test(e);
}
function _h(e) {
  return /^\$?[A-Z]+:\$?[A-Z]+$/i.test(e);
}
function gu(e) {
  let t = e.match(/^\$?(\d+):\$?(\d+)$/);
  if (!t) throw new p(`Invalid print title row reference: ${e}`);
  return `$${t[1]}:$${t[2]}`;
}
function bu(e) {
  let t = e.toUpperCase().match(/^\$?([A-Z]+):\$?([A-Z]+)$/);
  if (!t) throw new p(`Invalid print title column reference: ${e}`);
  return `$${t[1]}:$${t[2]}`;
}
function ki(e, t, n, r = null) {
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
function Xn(e) {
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
function Su(e, t) {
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
      let u = xu(i, `r="${i}"`, s);
      if (!u) continue;
      let c = Jt(e, i);
      r = r.slice(0, c) + u + r.slice(c);
      continue;
    }
    let a = jh(e.xml, l, s);
    r = r.slice(0, l.start) + a + r.slice(l.end);
  }
  return r;
}
function jh(e, t, n) {
  if (t.selfClosing)
    return xu(t.rowNumber, t.attributesSource, n) ?? e.slice(t.start, t.end);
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
    let l = qh(t, i.columnNumber) - t.start;
    r = r.slice(0, l) + i.xml + r.slice(l);
  }
  return _o(r);
}
function xu(e, t, n) {
  let r = [...n]
    .filter((i) => i.kind === "set")
    .sort((i, s) => i.columnNumber - s.columnNumber)
    .map((i) => i.xml);
  return r.length === 0
    ? null
    : `<row ${t.length > 0 ? t : `r="${e}"`}>${r.join("")}</row>`;
}
function qh(e, t) {
  for (let n of e.cells) if (n.columnNumber > t) return n.start;
  return e.innerEnd;
}
function Gh(e) {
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
function wu(e, t) {
  return v(e, "definedName")
    .filter((n) => n.innerXml !== null)
    .map((n) => {
      let r = b(n, "localSheetId"),
        o = r === void 0 ? null : Number(r);
      return {
        hidden: b(n, "hidden") === "1",
        name: b(n, "name") ?? "",
        scope: o === null ? null : (t[o]?.name ?? null),
        value: N(n.innerXml ?? ""),
      };
    })
    .filter((n) => n.name.length > 0);
}
function Pr(e, t) {
  return `<definedName${e ? ` ${e}` : ""}>${A(t)}</definedName>`;
}
function Ri(e, t) {
  let n = k(e);
  return `<definedName${n ? ` ${n}` : ""}>${A(t)}</definedName>`;
}
function mt(e, t) {
  let n = w(e, "definedNames");
  if (!n || n.innerXml === null) return { changed: !1, workbookXml: e };
  let r = [],
    o = !1;
  for (let i of v(n.innerXml, "definedName")) {
    let s = t(i);
    (s !== i.source && (o = !0), s.length > 0 && r.push(s));
  }
  return o
    ? r.length === 0
      ? { changed: !0, workbookXml: e.slice(0, n.start) + e.slice(n.end) }
      : {
          changed: !0,
          workbookXml: Zh(e, n, `<definedNames>${r.join("")}</definedNames>`),
        }
    : { changed: !1, workbookXml: e };
}
function yu(e, t, n) {
  let r = [["name", e]];
  return (
    n !== null && r.push(["localSheetId", String(n)]),
    `<definedName ${k(r)}>${A(t)}</definedName>`
  );
}
function Cu(e, t) {
  let n = w(e, "definedNames");
  if (n) {
    let r = n.end - 15;
    return e.slice(0, r) + t + e.slice(r);
  }
  return Kh(e, "workbook", `<definedNames>${t}</definedNames>`);
}
function ku(e, t, n) {
  return mt(e, (r) => {
    let o = b(r, "name"),
      i = b(r, "localSheetId"),
      s = i === void 0 ? null : Number(i);
    return o === t && s === n ? "" : r.source;
  }).workbookXml;
}
function Zh(e, t, n) {
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function Kh(e, t, n) {
  let r = `</${t}>`,
    o = e.indexOf(r);
  if (o === -1) throw new p(`Missing closing tag: ${r}`);
  return e.slice(0, o) + n + e.slice(o);
}
function vu(e) {
  let t = 1;
  for (let n of v(e, "sheet")) {
    let r = b(n, "sheetId");
    r !== void 0 && (t = Math.max(t, Number(r) + 1));
  }
  return t;
}
function Ru(e) {
  let t = 1;
  for (let n of v(e, "Relationship")) {
    let r = b(n, "Id");
    r?.startsWith("rId") && (t = Math.max(t, Number(r.slice(3)) + 1));
  }
  return `rId${t}`;
}
function Tu(e, t) {
  let n = 1,
    r = e ? `${e}/worksheets/` : "worksheets/";
  for (let o of t) {
    let i = o.match(new RegExp(`^${J(r)}sheet(\\d+)\\.xml$`));
    i && (n = Math.max(n, Number(i[1]) + 1));
  }
  return `${r}sheet${n}.xml`;
}
function Iu(e, t) {
  return e && t.startsWith(`${e}/`) ? t.slice(e.length + 1) : t;
}
function $r(e, t, n) {
  let r = `</${t}>`,
    o = e.indexOf(r);
  if (o === -1) throw new p(`Missing closing tag: ${r}`);
  return e.slice(0, o) + n + e.slice(o);
}
function Au(e, t, n, r) {
  let o = Ai(e, (i) => {
    let s = R(i.attributesSource),
      l = s.findIndex(([u]) => u === "r:id");
    if (l === -1 || s[l]?.[1] !== t) return i.source;
    let a = s.map(([u, c]) => (u === "name" ? [u, r] : [u, c]));
    return Xu(a);
  }).workbookXml;
  return mt(o, (i) => {
    let s = N(i.innerXml ?? ""),
      l = or(s, n, r);
    return l === s ? i.source : Pr(i.attributesSource, l);
  }).workbookXml;
}
function Nu(e, t, n) {
  let r = w(e, "sheets");
  if (!r || r.innerXml === null) throw new p("Workbook is missing <sheets>");
  let o = new Map();
  for (let c of v(r.innerXml, "sheet")) {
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
    s = Yh(t, n),
    l = Ii(e, r, `<sheets>${i}</sheets>`),
    a = s.get(Ti(e, t.length)),
    u = mt(l, (c) => {
      let f = R(c.attributesSource),
        d = f.findIndex(([g]) => g === "localSheetId");
      if (d === -1) return c.source;
      let m = f[d]?.[1];
      if (m === void 0) return c.source;
      let h = s.get(Number(m));
      return h === void 0
        ? c.source
        : ((f[d] = ["localSheetId", String(h)]), Ri(f, N(c.innerXml ?? "")));
    }).workbookXml;
  return a !== void 0 ? Pu(u, a) : u;
}
function Wr(e, t) {
  for (let n of v(e, "sheet")) {
    if (b(n, "r:id") !== t) continue;
    let r = b(n, "state");
    return r === "hidden" || r === "veryHidden" ? r : "visible";
  }
  throw new p(`Sheet relationship not found: ${t}`);
}
function Fu(e, t, n) {
  let r = Ai(e, (o) => {
    let i = R(o.attributesSource),
      s = i.findIndex(([u]) => u === "r:id");
    if (s === -1 || i[s]?.[1] !== t) return o.source;
    let l = i.filter(([u]) => u !== "state"),
      a = n === "visible" ? l : [...l, ["state", n]];
    return Xu(a);
  });
  if (!r.changed) throw new p(`Sheet relationship not found: ${t}`);
  return r.workbookXml;
}
function Ti(e, t) {
  let n = w(e, "workbookView"),
    r = n ? b(n, "activeTab") : void 0,
    o = r === void 0 ? 0 : Number(r);
  return !Number.isInteger(o) || o < 0 || o >= t ? 0 : o;
}
function Mu(e, t) {
  return Pu(e, t);
}
function Eu(e, t, n, r) {
  let o = Ai(e, (i) => (b(i, "r:id") === t ? "" : i.source)).workbookXml;
  return mt(o, (i) => {
    let s = R(i.attributesSource),
      l = s.findIndex(([f]) => f === "localSheetId"),
      a = l === -1 ? void 0 : s[l]?.[1];
    if (a !== void 0) {
      let f = Number(a);
      if (f === r) return "";
      f > r && (s[l] = ["localSheetId", String(f - 1)]);
    }
    let u = N(i.innerXml ?? ""),
      c = rr(u, n);
    return c === u && a === void 0 ? i.source : Ri(s, c);
  }).workbookXml;
}
function Yh(e, t) {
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
function Qh(e) {
  return e.innerXml === null
    ? e.end
    : e.end - e.innerXml.length - `</${e.tagName}>`.length;
}
function Ii(e, t, n) {
  return e.slice(0, t.start) + n + e.slice(t.end);
}
function Jh(e, t, n, r) {
  let o = Qh(t);
  return e.slice(0, o + n.start) + r + e.slice(o + n.end);
}
function Xu(e) {
  return `<sheet ${k(e)}/>`;
}
function Ai(e, t) {
  let n = w(e, "sheets");
  if (!n || n.innerXml === null) return { changed: !1, workbookXml: e };
  let r = [],
    o = !1;
  for (let i of v(n.innerXml, "sheet")) {
    let s = t(i);
    (s !== i.source && (o = !0), s.length > 0 && r.push(s));
  }
  return o
    ? { changed: !0, workbookXml: Ii(e, n, `<sheets>${r.join("")}</sheets>`) }
    : { changed: !1, workbookXml: e };
}
function Pu(e, t) {
  let n = `<workbookView activeTab="${t}"/>`,
    r = w(e, "bookViews");
  if (!r) {
    let a = w(e, "sheets");
    return a
      ? e.slice(0, a.start) + `<bookViews>${n}</bookViews>` + e.slice(a.start)
      : e;
  }
  let o = r.innerXml === null ? null : w(r.innerXml, "workbookView");
  if (!o) return Ii(e, r, `<bookViews>${n}</bookViews>`);
  let i = R(o.attributesSource),
    s = i.findIndex(([a]) => a === "activeTab");
  s === -1
    ? i.push(["activeTab", String(t)])
    : (i[s] = ["activeTab", String(t)]);
  let l = k(i);
  return Jh(e, r, o, `<workbookView${l ? ` ${l}` : ""}/>`);
}
function $n(e) {
  if (e.length === 0 || e.length > 31 || /[\\/*?:[\]]/.test(e))
    throw new p(`Invalid sheet name: ${e}`);
}
function fe(e) {
  if (!Number.isInteger(e) || e < 0) throw new p(`Invalid style id: ${e}`);
}
function Ni(e) {
  (Dr(e.numFmtId, "numFmtId"),
    Dr(e.fontId, "fontId"),
    Dr(e.fillId, "fillId"),
    Dr(e.borderId, "borderId"),
    Te(e.xfId, "xfId"),
    q(e.quotePrefix, "quotePrefix"),
    q(e.pivotButton, "pivotButton"),
    q(e.applyNumberFormat, "applyNumberFormat"),
    q(e.applyFont, "applyFont"),
    q(e.applyFill, "applyFill"),
    q(e.applyBorder, "applyBorder"),
    q(e.applyAlignment, "applyAlignment"),
    q(e.applyProtection, "applyProtection"),
    e.alignment !== void 0 && e.alignment !== null && np(e.alignment));
}
function Fi(e) {
  (q(e.bold, "bold"),
    q(e.italic, "italic"),
    Ee(e.underline, "underline"),
    q(e.strike, "strike"),
    q(e.outline, "outline"),
    q(e.shadow, "shadow"),
    q(e.condense, "condense"),
    q(e.extend, "extend"),
    Lr(e.size, "size"),
    Ee(e.name, "name"),
    Te(e.family, "family"),
    Te(e.charset, "charset"),
    Ee(e.scheme, "scheme"),
    Ee(e.vertAlign, "vertAlign"),
    e.color !== void 0 && e.color !== null && ep(e.color));
}
function Mi(e) {
  (Ee(e.patternType, "patternType"),
    e.fgColor !== void 0 && e.fgColor !== null && $u(e.fgColor, "fgColor"),
    e.bgColor !== void 0 && e.bgColor !== null && $u(e.bgColor, "bgColor"));
}
function Ei(e) {
  (q(e.diagonalUp, "diagonalUp"),
    q(e.diagonalDown, "diagonalDown"),
    q(e.outline, "outline"),
    Ft(e.left, "left"),
    Ft(e.right, "right"),
    Ft(e.top, "top"),
    Ft(e.bottom, "bottom"),
    Ft(e.diagonal, "diagonal"),
    Ft(e.vertical, "vertical"),
    Ft(e.horizontal, "horizontal"));
}
function zr(e) {
  if (e.length === 0) throw new p("Invalid format code: empty");
}
function Wu(e) {
  if (!/^[A-Za-z_\\][A-Za-z0-9_.\\]*$/.test(e))
    throw new p(`Invalid defined name: ${e}`);
}
function Xi(e) {
  if (e !== "visible" && e !== "hidden" && e !== "veryHidden")
    throw new p(`Invalid sheet visibility: ${e}`);
}
function Du(e, t) {
  if (!Number.isInteger(e) || e < 0 || e >= t)
    throw new p(`Invalid sheet index: ${e}`);
}
function ep(e) {
  (Ee(e.rgb, "color.rgb"),
    Te(e.theme, "color.theme"),
    Te(e.indexed, "color.indexed"),
    q(e.auto, "color.auto"),
    Lr(e.tint, "color.tint"));
}
function $u(e, t) {
  (Ee(e.rgb, `${t}.rgb`),
    Te(e.theme, `${t}.theme`),
    Te(e.indexed, `${t}.indexed`),
    q(e.auto, `${t}.auto`),
    Lr(e.tint, `${t}.tint`));
}
function Ft(e, t) {
  e != null &&
    (Ee(e.style, `${t}.style`),
    e.color !== void 0 && e.color !== null && tp(e.color, `${t}.color`));
}
function tp(e, t) {
  (Ee(e.rgb, `${t}.rgb`),
    Te(e.theme, `${t}.theme`),
    Te(e.indexed, `${t}.indexed`),
    q(e.auto, `${t}.auto`),
    Lr(e.tint, `${t}.tint`));
}
function np(e) {
  (Ee(e.horizontal, "alignment.horizontal"),
    Ee(e.vertical, "alignment.vertical"),
    Te(e.textRotation, "alignment.textRotation"),
    q(e.wrapText, "alignment.wrapText"),
    q(e.shrinkToFit, "alignment.shrinkToFit"),
    Te(e.indent, "alignment.indent"),
    Te(e.relativeIndent, "alignment.relativeIndent"),
    q(e.justifyLastLine, "alignment.justifyLastLine"),
    Te(e.readingOrder, "alignment.readingOrder"));
}
function Dr(e, t) {
  if (e !== void 0 && (!Number.isInteger(e) || e < 0))
    throw new p(`Invalid ${t}: ${e}`);
}
function Te(e, t) {
  if (e != null && (!Number.isInteger(e) || e < 0))
    throw new p(`Invalid ${t}: ${e}`);
}
function Lr(e, t) {
  if (e != null && !Number.isFinite(e)) throw new p(`Invalid ${t}: ${e}`);
}
function q(e, t) {
  if (e != null && typeof e != "boolean")
    throw new p(`Invalid ${t}: ${String(e)}`);
}
function Ee(e, t) {
  if (e != null && typeof e != "string")
    throw new p(`Invalid ${t}: ${String(e)}`);
}
function Mt(e, t, n) {
  let r = w(e, t);
  if (!r || r.innerXml === null) throw new p(`${n} is missing <${t}>`);
  return r;
}
function zu(e, t) {
  return Wn(e, "fonts", t);
}
function Lu(e, t) {
  return Wn(e, "fills", t);
}
function Vu(e, t) {
  return Wn(e, "borders", t);
}
function Ou(e, t, n) {
  return Or(e, "fonts", t, n, `Font not found: ${t}`);
}
function Bu(e, t, n) {
  return Or(e, "fills", t, n, `Fill not found: ${t}`);
}
function Uu(e, t, n) {
  return Or(e, "borders", t, n, `Border not found: ${t}`);
}
function Vr(e, t, n) {
  let r = `<numFmt numFmtId="${t}" formatCode="${A(n)}"/>`,
    o = w(e, "numFmts");
  if (!o || o.innerXml === null) {
    let l = w(e, "fonts");
    if (!l) throw new p("styles.xml is missing <fonts>");
    return (
      e.slice(0, l.start) +
      `<numFmts count="1">${r}</numFmts>` +
      e.slice(l.start)
    );
  }
  let s = v(o.innerXml, "numFmt").find((l) => Number(b(l, "numFmtId")) === t);
  if (s) {
    let l = o.innerXml.slice(0, s.start) + r + o.innerXml.slice(s.end);
    return cr(e, o, Pi("numFmts", o.attributesSource, l));
  }
  return Wn(e, "numFmts", r);
}
function Hu(e, t) {
  return Wn(e, "cellXfs", t);
}
function _u(e, t, n) {
  return Or(e, "cellXfs", t, n, `Style not found: ${t}`);
}
function Pi(e, t, n) {
  let r = R(t),
    o = v(n, ju(e)).length,
    i = rp(r, "count", String(o)),
    s = k(i);
  return `<${e}${s ? ` ${s}` : ""}>${n}</${e}>`;
}
function ju(e) {
  if (e === "borders") return "border";
  if (e === "fonts") return "font";
  if (e === "fills") return "fill";
  if (e === "cellXfs") return "xf";
  if (e === "numFmts") return "numFmt";
  throw new p(`Unsupported styles container: <${e}>`);
}
function Wn(e, t, n) {
  let r = Mt(e, t, "styles.xml"),
    o = r.innerXml,
    i = o.match(/\s*$/)?.[0] ?? "",
    s = o.slice(0, o.length - i.length),
    l = i.match(/\n([ \t]*)$/),
    a = l
      ? `
${l[1]}  `
      : "",
    u = `${s}${a}${n}${i}`,
    c = Pi(t, r.attributesSource, u);
  return cr(e, r, c);
}
function Or(e, t, n, r, o) {
  let i = Mt(e, t, "styles.xml"),
    l = v(i.innerXml, ju(t))[n];
  if (!l) throw new p(o);
  let a = i.innerXml.slice(0, l.start) + r + i.innerXml.slice(l.end),
    u = Pi(t, i.attributesSource, a);
  return cr(e, i, u);
}
function rp(e, t, n) {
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
function $i(e, t) {
  let n = op(e.attributes, t),
    r = ip(e.alignmentAttributes, t.alignment),
    i = (r ? we("alignment", r) : "") + e.extraChildrenXml,
    s = k(n);
  return i.length === 0
    ? `<xf${s ? ` ${s}` : ""}/>`
    : `<xf${s ? ` ${s}` : ""}>${i}</xf>`;
}
function Wi(e, t) {
  let n = cp(e.definition, t),
    r = sp(n) + e.extraChildrenXml;
  return r.length === 0 ? "<font/>" : `<font>${r}</font>`;
}
function Di(e, t) {
  let n = fp(e.definition, t),
    r = lp(n) + e.extraChildrenXml;
  return r.length === 0 ? "<fill/>" : `<fill>${r}</fill>`;
}
function zi(e, t) {
  let n = dp(e.definition, t),
    r = up(n),
    o = k(r),
    i = ap(n) + e.extraChildrenXml;
  return i.length === 0
    ? `<border${o ? ` ${o}` : ""}/>`
    : `<border${o ? ` ${o}` : ""}>${i}</border>`;
}
function Ku(e) {
  return e
    ? { ...e, alignment: e.alignment ? { ...e.alignment } : null }
    : null;
}
function Yu(e) {
  return e ? { ...e, color: e.color ? { ...e.color } : null } : null;
}
function Qu(e) {
  return e
    ? {
        ...e,
        fgColor: e.fgColor ? { ...e.fgColor } : null,
        bgColor: e.bgColor ? { ...e.bgColor } : null,
      }
    : null;
}
function Ju(e) {
  return e
    ? {
        left: ht(e.left),
        right: ht(e.right),
        top: ht(e.top),
        bottom: ht(e.bottom),
        diagonal: ht(e.diagonal),
        vertical: ht(e.vertical),
        horizontal: ht(e.horizontal),
        diagonalUp: e.diagonalUp,
        diagonalDown: e.diagonalDown,
        outline: e.outline,
      }
    : null;
}
function Li(e) {
  let t = 164;
  for (let n of e.keys()) t = Math.max(t, n + 1);
  return t;
}
function op(e, t) {
  let n = [...e];
  return (
    (n = Br(n, "numFmtId", t.numFmtId)),
    (n = Br(n, "fontId", t.fontId)),
    (n = Br(n, "fillId", t.fillId)),
    (n = Br(n, "borderId", t.borderId)),
    (n = Dn(n, "xfId", t.xfId)),
    (n = Xe(n, "quotePrefix", t.quotePrefix)),
    (n = Xe(n, "pivotButton", t.pivotButton)),
    (n = Xe(n, "applyNumberFormat", t.applyNumberFormat)),
    (n = Xe(n, "applyFont", t.applyFont)),
    (n = Xe(n, "applyFill", t.applyFill)),
    (n = Xe(n, "applyBorder", t.applyBorder)),
    (n = Xe(n, "applyAlignment", t.applyAlignment)),
    (n = Xe(n, "applyProtection", t.applyProtection)),
    n
  );
}
function ip(e, t) {
  if (t === void 0) return e ? [...e] : null;
  if (t === null) return null;
  let n = e ? [...e] : [];
  return (
    (n = Zu(n, "horizontal", t.horizontal)),
    (n = Zu(n, "vertical", t.vertical)),
    (n = Dn(n, "textRotation", t.textRotation)),
    (n = Xe(n, "wrapText", t.wrapText)),
    (n = Xe(n, "shrinkToFit", t.shrinkToFit)),
    (n = Dn(n, "indent", t.indent)),
    (n = Dn(n, "relativeIndent", t.relativeIndent)),
    (n = Xe(n, "justifyLastLine", t.justifyLastLine)),
    (n = Dn(n, "readingOrder", t.readingOrder)),
    n.length === 0 ? null : n
  );
}
function we(e, t) {
  let n = k(t);
  return `<${e}${n ? ` ${n}` : ""}/>`;
}
function sp(e) {
  let t = [];
  return (
    e.bold && t.push("<b/>"),
    e.italic && t.push("<i/>"),
    e.underline !== null &&
      t.push(
        e.underline === "single" ? "<u/>" : we("u", [["val", e.underline]]),
      ),
    e.strike && t.push("<strike/>"),
    e.outline && t.push("<outline/>"),
    e.shadow && t.push("<shadow/>"),
    e.condense && t.push("<condense/>"),
    e.extend && t.push("<extend/>"),
    e.color && t.push(we("color", hp(e.color))),
    e.size !== null && t.push(we("sz", [["val", String(e.size)]])),
    e.name !== null && t.push(we("name", [["val", e.name]])),
    e.family !== null && t.push(we("family", [["val", String(e.family)]])),
    e.charset !== null && t.push(we("charset", [["val", String(e.charset)]])),
    e.scheme !== null && t.push(we("scheme", [["val", e.scheme]])),
    e.vertAlign !== null && t.push(we("vertAlign", [["val", e.vertAlign]])),
    t.join("")
  );
}
function lp(e) {
  if (e.patternType === null && e.fgColor === null && e.bgColor === null)
    return "";
  let t = e.patternType === null ? [] : [["patternType", e.patternType]],
    n =
      (e.fgColor ? we("fgColor", Gu(e.fgColor)) : "") +
      (e.bgColor ? we("bgColor", Gu(e.bgColor)) : "");
  if (n.length === 0) return we("patternFill", t);
  let r = k(t);
  return `<patternFill${r ? ` ${r}` : ""}>${n}</patternFill>`;
}
function ap(e) {
  return [
    Et("left", e.left),
    Et("right", e.right),
    Et("top", e.top),
    Et("bottom", e.bottom),
    Et("diagonal", e.diagonal),
    Et("vertical", e.vertical),
    Et("horizontal", e.horizontal),
  ].join("");
}
function up(e) {
  let t = [];
  return (
    e.diagonalUp !== null && t.push(["diagonalUp", e.diagonalUp ? "1" : "0"]),
    e.diagonalDown !== null &&
      t.push(["diagonalDown", e.diagonalDown ? "1" : "0"]),
    e.outline !== null && t.push(["outline", e.outline ? "1" : "0"]),
    t
  );
}
function Et(e, t) {
  if (t === null) return "";
  let n = [];
  t.style !== null && n.push(["style", t.style]);
  let r = t.color ? we("color", gp(t.color)) : "";
  if (r.length === 0) return we(e, n);
  let o = k(n);
  return `<${e}${o ? ` ${o}` : ""}>${r}</${e}>`;
}
function cp(e, t) {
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
    color: mp(e.color, t.color),
  };
}
function fp(e, t) {
  return {
    patternType: t.patternType === void 0 ? e.patternType : t.patternType,
    fgColor: qu(e.fgColor, t.fgColor),
    bgColor: qu(e.bgColor, t.bgColor),
  };
}
function dp(e, t) {
  return {
    left: Xt(e.left, t.left),
    right: Xt(e.right, t.right),
    top: Xt(e.top, t.top),
    bottom: Xt(e.bottom, t.bottom),
    diagonal: Xt(e.diagonal, t.diagonal),
    vertical: Xt(e.vertical, t.vertical),
    horizontal: Xt(e.horizontal, t.horizontal),
    diagonalUp: t.diagonalUp === void 0 ? e.diagonalUp : t.diagonalUp,
    diagonalDown: t.diagonalDown === void 0 ? e.diagonalDown : t.diagonalDown,
    outline: t.outline === void 0 ? e.outline : t.outline,
  };
}
function mp(e, t) {
  if (t === void 0) return e ? { ...e } : null;
  if (t === null) return null;
  let n = e ? { ...e } : {};
  return (
    Se(n, "rgb", t.rgb),
    Se(n, "theme", t.theme),
    Se(n, "indexed", t.indexed),
    Se(n, "auto", t.auto),
    Se(n, "tint", t.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function hp(e) {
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
function qu(e, t) {
  if (t === void 0) return e ? { ...e } : null;
  if (t === null) return null;
  let n = e ? { ...e } : {};
  return (
    Se(n, "rgb", t.rgb),
    Se(n, "theme", t.theme),
    Se(n, "indexed", t.indexed),
    Se(n, "auto", t.auto),
    Se(n, "tint", t.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function Xt(e, t) {
  return t === void 0
    ? ht(e)
    : t === null
      ? null
      : {
          style: t.style === void 0 ? (e?.style ?? null) : t.style,
          color: pp(e?.color ?? null, t.color),
        };
}
function pp(e, t) {
  if (t === void 0) return e ? { ...e } : null;
  if (t === null) return null;
  let n = e ? { ...e } : {};
  return (
    Se(n, "rgb", t.rgb),
    Se(n, "theme", t.theme),
    Se(n, "indexed", t.indexed),
    Se(n, "auto", t.auto),
    Se(n, "tint", t.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function Gu(e) {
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
function gp(e) {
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
function Se(e, t, n) {
  if (n !== void 0) {
    if (n === null) {
      delete e[t];
      return;
    }
    e[t] = n;
  }
}
function ht(e) {
  return e ? { style: e.style, color: e.color ? { ...e.color } : null } : null;
}
function Ur(e, t, n) {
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
function Br(e, t, n) {
  return n === void 0 ? e : Ur(e, t, String(n));
}
function Dn(e, t, n) {
  return n === void 0 ? e : Ur(e, t, n === null ? null : String(n));
}
function Xe(e, t, n) {
  return n === void 0 ? e : Ur(e, t, n === null ? null : n ? "1" : "0");
}
function Zu(e, t, n) {
  return n === void 0 ? e : Ur(e, t, n);
}
function nc(e, t) {
  let n = Mt(t, "borders", "styles.xml"),
    r = Mt(t, "fonts", "styles.xml"),
    o = Mt(t, "fills", "styles.xml"),
    i = Mt(t, "cellXfs", "styles.xml");
  return {
    path: e,
    xml: t,
    borders: v(n.innerXml, "border").map((s) => Sp(s.source)),
    fills: v(o.innerXml, "fill").map((s) => xp(s.source)),
    fonts: v(r.innerXml, "font").map((s) => wp(s.source)),
    numberFormats: bp(t),
    cellXfs: v(i.innerXml, "xf").map((s) =>
      yp(s.attributesSource, s.innerXml ?? ""),
    ),
  };
}
function bp(e) {
  let t = new Map(),
    n = w(e, "numFmts");
  if (!n || n.innerXml === null) return t;
  for (let r of v(n.innerXml, "numFmt")) {
    let o = b(r, "numFmtId"),
      i = b(r, "formatCode");
    o === void 0 || i === void 0 || t.set(Number(o), N(i));
  }
  return t;
}
function Sp(e) {
  let t = w(e, "border"),
    n = R(t?.attributesSource ?? ""),
    r = t?.innerXml ?? "",
    [o, i] = G(r, "left");
  r = i;
  let [s, l] = G(r, "right");
  r = l;
  let [a, u] = G(r, "top");
  r = u;
  let [c, f] = G(r, "bottom");
  r = f;
  let [d, m] = G(r, "diagonal");
  r = m;
  let [h, g] = G(r, "vertical");
  r = g;
  let [S, x] = G(r, "horizontal");
  return (
    (r = x),
    {
      definition: {
        left: Pt(o?.source ?? null),
        right: Pt(s?.source ?? null),
        top: Pt(a?.source ?? null),
        bottom: Pt(c?.source ?? null),
        diagonal: Pt(d?.source ?? null),
        vertical: Pt(h?.source ?? null),
        horizontal: Pt(S?.source ?? null),
        diagonalUp: Pe(n, "diagonalUp"),
        diagonalDown: Pe(n, "diagonalDown"),
        outline: Pe(n, "outline"),
      },
      extraChildrenXml: /\S/.test(r) ? r : "",
    }
  );
}
function xp(e) {
  let n = w(e, "fill")?.innerXml ?? "",
    [r, o] = G(n, "patternFill");
  if (!r) return { definition: kp(), extraChildrenXml: /\S/.test(n) ? n : "" };
  let i = R(r.attributesSource),
    s = r.innerXml ?? "",
    l = w(s, "fgColor"),
    a = w(s, "bgColor");
  return {
    definition: {
      patternType: Ie(i, "patternType") ?? null,
      fgColor: ec(l?.source ?? null),
      bgColor: ec(a?.source ?? null),
    },
    extraChildrenXml: /\S/.test(o) ? o : "",
  };
}
function wp(e) {
  let r = w(e, "font")?.innerXml ?? "",
    [o, i] = G(r, "b");
  r = i;
  let [s, l] = G(r, "i");
  r = l;
  let [a, u] = G(r, "u");
  r = u;
  let [c, f] = G(r, "strike");
  r = f;
  let [d, m] = G(r, "outline");
  r = m;
  let [h, g] = G(r, "shadow");
  r = g;
  let [S, x] = G(r, "condense");
  r = x;
  let [y, C] = G(r, "extend");
  r = C;
  let [I, P] = G(r, "color");
  r = P;
  let [B, L] = G(r, "sz");
  r = L;
  let [T, F] = G(r, "name");
  r = F;
  let [ie, $] = G(r, "family");
  r = $;
  let [Z, te] = G(r, "charset");
  r = te;
  let [se, de] = G(r, "scheme");
  r = de;
  let [le, me] = G(r, "vertAlign");
  return (
    (r = me),
    {
      definition: {
        bold: o ? !0 : null,
        italic: s ? !0 : null,
        underline: vp(a?.source ?? null),
        strike: c ? !0 : null,
        outline: d ? !0 : null,
        shadow: h ? !0 : null,
        condense: S ? !0 : null,
        extend: y ? !0 : null,
        size: Vi(B?.source ?? null),
        name: Oi(T?.source ?? null),
        family: Vi(ie?.source ?? null),
        charset: Vi(Z?.source ?? null),
        scheme: Oi(se?.source ?? null),
        vertAlign: Oi(le?.source ?? null),
        color: Rp(I?.source ?? null),
      },
      extraChildrenXml: /\S/.test(r) ? r : "",
    }
  );
}
function yp(e, t) {
  let n = R(e),
    [r, o] = G(t, "alignment"),
    i = r ? R(r.attributesSource) : null;
  return {
    alignmentAttributes: i,
    attributes: n,
    definition: {
      numFmtId: Hr(n, "numFmtId", 0),
      fontId: Hr(n, "fontId", 0),
      fillId: Hr(n, "fillId", 0),
      borderId: Hr(n, "borderId", 0),
      xfId: Ip(n, "xfId"),
      quotePrefix: Pe(n, "quotePrefix"),
      pivotButton: Pe(n, "pivotButton"),
      applyNumberFormat: Pe(n, "applyNumberFormat"),
      applyFont: Pe(n, "applyFont"),
      applyFill: Pe(n, "applyFill"),
      applyBorder: Pe(n, "applyBorder"),
      applyAlignment: Pe(n, "applyAlignment"),
      applyProtection: Pe(n, "applyProtection"),
      alignment: i ? Cp(i) : null,
    },
    extraChildrenXml: o,
  };
}
function Cp(e) {
  let t = {};
  return (
    tc(t, "horizontal", Ie(e, "horizontal")),
    tc(t, "vertical", Ie(e, "vertical")),
    _r(t, "textRotation", Ie(e, "textRotation")),
    Bi(t, "wrapText", Ie(e, "wrapText")),
    Bi(t, "shrinkToFit", Ie(e, "shrinkToFit")),
    _r(t, "indent", Ie(e, "indent")),
    _r(t, "relativeIndent", Ie(e, "relativeIndent")),
    Bi(t, "justifyLastLine", Ie(e, "justifyLastLine")),
    _r(t, "readingOrder", Ie(e, "readingOrder")),
    t
  );
}
function kp() {
  return { patternType: null, fgColor: null, bgColor: null };
}
function Ie(e, t) {
  return e.find(([n]) => n === t)?.[1];
}
function G(e, t) {
  let n = w(e, t);
  return n ? [n, e.slice(0, n.start) + e.slice(n.end)] : [null, e];
}
function Vi(e) {
  if (!e) return null;
  let t = U(e, "val");
  return t === void 0 ? null : Number(t);
}
function Oi(e) {
  return e ? (U(e, "val") ?? null) : null;
}
function vp(e) {
  return e ? (U(e, "val") ?? "single") : null;
}
function Rp(e) {
  if (!e) return null;
  let t = {},
    n = U(e, "rgb"),
    r = U(e, "theme"),
    o = U(e, "indexed"),
    i = U(e, "auto"),
    s = U(e, "tint");
  return (
    n !== void 0 && (t.rgb = n),
    r !== void 0 && (t.theme = Number(r)),
    o !== void 0 && (t.indexed = Number(o)),
    i !== void 0 && (t.auto = i === "1" || i === "true"),
    s !== void 0 && (t.tint = Number(s)),
    Object.keys(t).length === 0 ? null : t
  );
}
function ec(e) {
  if (!e) return null;
  let t = {},
    n = U(e, "rgb"),
    r = U(e, "theme"),
    o = U(e, "indexed"),
    i = U(e, "auto"),
    s = U(e, "tint");
  return (
    n !== void 0 && (t.rgb = n),
    r !== void 0 && (t.theme = Number(r)),
    o !== void 0 && (t.indexed = Number(o)),
    i !== void 0 && (t.auto = i === "1" || i === "true"),
    s !== void 0 && (t.tint = Number(s)),
    Object.keys(t).length === 0 ? null : t
  );
}
function Pt(e) {
  if (!e) return null;
  let t = U(e, "style") ?? null,
    n = w(e, "color"),
    r = Tp(n?.source ?? null);
  return { style: t, color: r };
}
function Tp(e) {
  if (!e) return null;
  let t = {},
    n = U(e, "rgb"),
    r = U(e, "theme"),
    o = U(e, "indexed"),
    i = U(e, "auto"),
    s = U(e, "tint");
  return (
    n !== void 0 && (t.rgb = n),
    r !== void 0 && (t.theme = Number(r)),
    o !== void 0 && (t.indexed = Number(o)),
    i !== void 0 && (t.auto = i === "1" || i === "true"),
    s !== void 0 && (t.tint = Number(s)),
    Object.keys(t).length === 0 ? null : t
  );
}
function Hr(e, t, n) {
  let r = Ie(e, t);
  return r === void 0 ? n : Number(r);
}
function Ip(e, t) {
  let n = Ie(e, t);
  return n === void 0 ? null : Number(n);
}
function Pe(e, t) {
  let n = Ie(e, t);
  return n === void 0 ? null : n === "1" || n === "true";
}
function tc(e, t, n) {
  n !== void 0 && (e[t] = n);
}
function _r(e, t, n) {
  n !== void 0 && (e[t] = Number(n));
}
function Bi(e, t, n) {
  n !== void 0 && (e[t] = n === "1" || n === "true");
}
function rc(e, t, n, r) {
  if (e) return e;
  let o = t.sharedStringsPath;
  return !o || !n(o) ? [] : Ps(r(o));
}
function oc(e, t, n, r) {
  if (e !== void 0) return e;
  let o = t.stylesPath;
  return !o || !n(o) ? null : nc(o, r(o));
}
function ic(e, t) {
  let n = e.indexOf(t);
  n !== -1 && e.splice(n, 1);
}
function Ui(e, t) {
  return !!(e && (e.workbookPath === t || e.workbookRelsPath === t));
}
function Hi(e, t) {
  return !!(
    e &&
    (e.stylesPath === t || e.workbookPath === t || e.workbookRelsPath === t)
  );
}
function jr(e, t) {
  return !!(e && e.sharedStringsPath === t);
}
var Ap = new TextEncoder();
function _i(e) {
  let t = Wp(e.createdAt ?? new Date()),
    n = e.creator ?? "fastxlsx",
    r = e.lastModifiedBy ?? n;
  return [
    pt("_rels/.rels", Np()),
    pt("[Content_Types].xml", Fp()),
    pt("docProps/app.xml", Mp(e.sheetName)),
    pt("docProps/core.xml", Ep(t, n, r)),
    pt("xl/_rels/workbook.xml.rels", Xp()),
    pt("xl/styles.xml", Pp()),
    pt("xl/workbook.xml", $p(e.sheetName)),
    pt("xl/worksheets/sheet1.xml", ar()),
  ];
}
function pt(e, t) {
  return { path: e, data: Ap.encode(t) };
}
function Np() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
}
function Fp() {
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
function Mp(e) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>fastxlsx</Application>
  <HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>1</vt:i4></vt:variant></vt:vector></HeadingPairs>
  <TitlesOfParts><vt:vector size="1" baseType="lpstr"><vt:lpstr>${A(e)}</vt:lpstr></vt:vector></TitlesOfParts>
</Properties>`;
}
function Ep(e, t, n) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:creator>${A(t)}</dc:creator>
  <cp:lastModifiedBy>${A(n)}</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${e}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${e}</dcterms:modified>
</cp:coreProperties>`;
}
function Xp() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
}
function Pp() {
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
function $p(e) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${A(e)}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;
}
function Wp(e) {
  return e.toISOString().replace(/\.\d{3}Z$/, "Z");
}
var $t = require("node:fs/promises"),
  Vn = require("node:path"),
  wc = require("node:zlib");
var uc = require("module"),
  Dp = (0, uc.createRequire)("/"),
  zp;
try {
  zp = Dp("worker_threads").Worker;
} catch {}
var oe = Uint8Array,
  nn = Uint16Array,
  Lp = Int32Array,
  cc = new oe([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0, 0, 0, 0,
  ]),
  fc = new oe([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 0, 0,
  ]),
  Vp = new oe([
    16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
  ]),
  dc = function (e, t) {
    for (var n = new nn(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
    for (var o = new Lp(n[30]), r = 1; r < 30; ++r)
      for (var i = n[r]; i < n[r + 1]; ++i) o[i] = ((i - n[r]) << 5) | r;
    return { b: n, r: o };
  },
  mc = dc(cc, 2),
  hc = mc.b,
  Op = mc.r;
((hc[28] = 258), (Op[258] = 28));
var pc = dc(fc, 0),
  Bp = pc.b,
  Py = pc.r,
  Zi = new nn(32768);
for (V = 0; V < 32768; ++V)
  ((Ze = ((V & 43690) >> 1) | ((V & 21845) << 1)),
    (Ze = ((Ze & 52428) >> 2) | ((Ze & 13107) << 2)),
    (Ze = ((Ze & 61680) >> 4) | ((Ze & 3855) << 4)),
    (Zi[V] = (((Ze & 65280) >> 8) | ((Ze & 255) << 8)) >> 1));
var Ze,
  V,
  zn = function (e, t, n) {
    for (var r = e.length, o = 0, i = new nn(t); o < r; ++o)
      e[o] && ++i[e[o] - 1];
    var s = new nn(t);
    for (o = 1; o < t; ++o) s[o] = (s[o - 1] + i[o - 1]) << 1;
    var l;
    if (n) {
      l = new nn(1 << t);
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
            l[Zi[f] >> a] = u;
    } else
      for (l = new nn(r), o = 0; o < r; ++o)
        e[o] && (l[o] = Zi[s[e[o] - 1]++] >> (15 - e[o]));
    return l;
  },
  Ln = new oe(288);
for (V = 0; V < 144; ++V) Ln[V] = 8;
var V;
for (V = 144; V < 256; ++V) Ln[V] = 9;
var V;
for (V = 256; V < 280; ++V) Ln[V] = 7;
var V;
for (V = 280; V < 288; ++V) Ln[V] = 8;
var V,
  gc = new oe(32);
for (V = 0; V < 32; ++V) gc[V] = 5;
var V;
var Up = zn(Ln, 9, 1);
var Hp = zn(gc, 5, 1),
  ji = function (e) {
    for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
    return t;
  },
  $e = function (e, t, n) {
    var r = (t / 8) | 0;
    return ((e[r] | (e[r + 1] << 8)) >> (t & 7)) & n;
  },
  qi = function (e, t) {
    var n = (t / 8) | 0;
    return (e[n] | (e[n + 1] << 8) | (e[n + 2] << 16)) >> (t & 7);
  },
  _p = function (e) {
    return ((e + 7) / 8) | 0;
  },
  Gr = function (e, t, n) {
    return (
      (t == null || t < 0) && (t = 0),
      (n == null || n > e.length) && (n = e.length),
      new oe(e.subarray(t, n))
    );
  };
var jp = [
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
  re = function (e, t, n) {
    var r = new Error(t || jp[e]);
    if (
      ((r.code = e),
      Error.captureStackTrace && Error.captureStackTrace(r, re),
      !n)
    )
      throw r;
    return r;
  },
  qp = function (e, t, n, r) {
    var o = e.length,
      i = r ? r.length : 0;
    if (!o || (t.f && !t.l)) return n || new oe(0);
    var s = !n,
      l = s || t.i != 2,
      a = t.i;
    s && (n = new oe(o * 3));
    var u = function (ms) {
        var hs = n.length;
        if (ms > hs) {
          var ps = new oe(Math.max(hs * 2, ms));
          (ps.set(n), (n = ps));
        }
      },
      c = t.f || 0,
      f = t.p || 0,
      d = t.b || 0,
      m = t.l,
      h = t.d,
      g = t.m,
      S = t.n,
      x = o * 8;
    do {
      if (!m) {
        c = $e(e, f, 1);
        var y = $e(e, f + 1, 3);
        if (((f += 3), y))
          if (y == 1) ((m = Up), (h = Hp), (g = 9), (S = 5));
          else if (y == 2) {
            var B = $e(e, f, 31) + 257,
              L = $e(e, f + 10, 15) + 4,
              T = B + $e(e, f + 5, 31) + 1;
            f += 14;
            for (var F = new oe(T), ie = new oe(19), $ = 0; $ < L; ++$)
              ie[Vp[$]] = $e(e, f + $ * 3, 7);
            f += L * 3;
            for (
              var Z = ji(ie), te = (1 << Z) - 1, se = zn(ie, Z, 1), $ = 0;
              $ < T;
            ) {
              var de = se[$e(e, f, te)];
              f += de & 15;
              var C = de >> 4;
              if (C < 16) F[$++] = C;
              else {
                var le = 0,
                  me = 0;
                for (
                  C == 16
                    ? ((me = 3 + $e(e, f, 3)), (f += 2), (le = F[$ - 1]))
                    : C == 17
                      ? ((me = 3 + $e(e, f, 7)), (f += 3))
                      : C == 18 && ((me = 11 + $e(e, f, 127)), (f += 7));
                  me--;
                )
                  F[$++] = le;
              }
            }
            var _ = F.subarray(0, B),
              ne = F.subarray(B);
            ((g = ji(_)), (S = ji(ne)), (m = zn(_, g, 1)), (h = zn(ne, S, 1)));
          } else re(1);
        else {
          var C = _p(f) + 4,
            I = e[C - 4] | (e[C - 3] << 8),
            P = C + I;
          if (P > o) {
            a && re(0);
            break;
          }
          (l && u(d + I),
            n.set(e.subarray(C, P), d),
            (t.b = d += I),
            (t.p = f = P * 8),
            (t.f = c));
          continue;
        }
        if (f > x) {
          a && re(0);
          break;
        }
      }
      l && u(d + 131072);
      for (var he = (1 << g) - 1, Qe = (1 << S) - 1, Be = f; ; Be = f) {
        var le = m[qi(e, f) & he],
          Ce = le >> 4;
        if (((f += le & 15), f > x)) {
          a && re(0);
          break;
        }
        if ((le || re(2), Ce < 256)) n[d++] = Ce;
        else if (Ce == 256) {
          ((Be = f), (m = null));
          break;
        } else {
          var gt = Ce - 254;
          if (Ce > 264) {
            var $ = Ce - 257,
              Je = cc[$];
            ((gt = $e(e, f, (1 << Je) - 1) + hc[$]), (f += Je));
          }
          var bt = h[qi(e, f) & Qe],
            po = bt >> 4;
          (bt || re(3), (f += bt & 15));
          var ne = Bp[po];
          if (po > 3) {
            var Je = fc[po];
            ((ne += qi(e, f) & ((1 << Je) - 1)), (f += Je));
          }
          if (f > x) {
            a && re(0);
            break;
          }
          l && u(d + 131072);
          var fs = d + gt;
          if (d < ne) {
            var ds = i - ne,
              yf = Math.min(ne, fs);
            for (ds + d < 0 && re(3); d < yf; ++d) n[d] = r[ds + d];
          }
          for (; d < fs; ++d) n[d] = n[d - ne];
        }
      }
      ((t.l = m),
        (t.p = Be),
        (t.b = d),
        (t.f = c),
        m && ((c = 1), (t.m = g), (t.d = h), (t.n = S)));
    } while (!c);
    return d != n.length && s ? Gr(n, 0, d) : n.subarray(0, d);
  };
var Gp = new oe(0);
var Zp = (function () {
    for (var e = new Int32Array(256), t = 0; t < 256; ++t) {
      for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ (n >>> 1);
      e[t] = n;
    }
    return e;
  })(),
  Kp = function () {
    var e = -1;
    return {
      p: function (t) {
        for (var n = e, r = 0; r < t.length; ++r)
          n = Zp[(n & 255) ^ t[r]] ^ (n >>> 8);
        e = n;
      },
      d: function () {
        return ~e;
      },
    };
  };
var Yp = function (e, t) {
  var n = {};
  for (var r in e) n[r] = e[r];
  for (var r in t) n[r] = t[r];
  return n;
};
var Ve = function (e, t) {
    return e[t] | (e[t + 1] << 8);
  },
  We = function (e, t) {
    return (e[t] | (e[t + 1] << 8) | (e[t + 2] << 16) | (e[t + 3] << 24)) >>> 0;
  },
  Gi = function (e, t) {
    return We(e, t) + We(e, t + 4) * 4294967296;
  },
  Q = function (e, t, n) {
    for (; n; ++t) ((e[t] = n), (n >>>= 8));
  };
function Qp(e, t) {
  return qp(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var sc = typeof TextEncoder < "u" && new TextEncoder(),
  Ki = typeof TextDecoder < "u" && new TextDecoder(),
  Jp = 0;
try {
  (Ki.decode(Gp, { stream: !0 }), (Jp = 1));
} catch {}
var eg = function (e) {
  for (var t = "", n = 0; ;) {
    var r = e[n++],
      o = (r > 127) + (r > 223) + (r > 239);
    if (n + o > e.length) return { s: t, r: Gr(e, n - 1) };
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
function lc(e, t) {
  if (t) {
    for (var n = new oe(e.length), r = 0; r < e.length; ++r)
      n[r] = e.charCodeAt(r);
    return n;
  }
  if (sc) return sc.encode(e);
  for (
    var o = e.length,
      i = new oe(e.length + (e.length >> 1)),
      s = 0,
      l = function (c) {
        i[s++] = c;
      },
      r = 0;
    r < o;
    ++r
  ) {
    if (s + 5 > i.length) {
      var a = new oe(s + 8 + ((o - r) << 1));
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
  return Gr(i, 0, s);
}
function tg(e, t) {
  if (t) {
    for (var n = "", r = 0; r < e.length; r += 16384)
      n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
    return n;
  } else {
    if (Ki) return Ki.decode(e);
    var o = eg(e),
      i = o.s,
      n = o.r;
    return (n.length && re(8), i);
  }
}
var ng = function (e, t) {
    return t + 30 + Ve(e, t + 26) + Ve(e, t + 28);
  },
  rg = function (e, t, n) {
    var r = Ve(e, t + 28),
      o = tg(e.subarray(t + 46, t + 46 + r), !(Ve(e, t + 8) & 2048)),
      i = t + 46 + r,
      s = We(e, t + 20),
      l = n && s == 4294967295 ? og(e, i) : [s, We(e, t + 24), We(e, t + 42)],
      a = l[0],
      u = l[1],
      c = l[2];
    return [Ve(e, t + 10), a, u, o, i + Ve(e, t + 30) + Ve(e, t + 32), c];
  },
  og = function (e, t) {
    for (; Ve(e, t) != 1; t += 4 + Ve(e, t + 2));
    return [Gi(e, t + 12), Gi(e, t + 4), Gi(e, t + 20)];
  },
  qr = function (e) {
    var t = 0;
    if (e)
      for (var n in e) {
        var r = e[n].length;
        (r > 65535 && re(9), (t += r + 4));
      }
    return t;
  },
  ac = function (e, t, n, r, o, i, s, l) {
    var a = r.length,
      u = n.extra,
      c = l && l.length,
      f = qr(u);
    (Q(e, t, s != null ? 33639248 : 67324752),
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
      ((m < 0 || m > 119) && re(10),
      Q(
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
        (Q(e, t, n.crc), Q(e, t + 4, i < 0 ? -i - 2 : i), Q(e, t + 8, n.size)),
      Q(e, t + 12, a),
      Q(e, t + 14, f),
      (t += 16),
      s != null &&
        (Q(e, t, c), Q(e, t + 6, n.attrs), Q(e, t + 10, s), (t += 14)),
      e.set(r, t),
      (t += a),
      f)
    )
      for (var h in u) {
        var g = u[h],
          S = g.length;
        (Q(e, t, +h), Q(e, t + 2, S), e.set(g, t + 4), (t += 4 + S));
      }
    return (c && (e.set(l, t), (t += c)), t);
  },
  ig = function (e, t, n, r, o) {
    (Q(e, t, 101010256),
      Q(e, t + 8, n),
      Q(e, t + 10, n),
      Q(e, t + 12, r),
      Q(e, t + 16, o));
  },
  bc = (function () {
    function e(t) {
      ((this.filename = t),
        (this.c = Kp()),
        (this.size = 0),
        (this.compression = 0));
    }
    return (
      (e.prototype.process = function (t, n) {
        this.ondata(null, t, n);
      }),
      (e.prototype.push = function (t, n) {
        (this.ondata || re(5),
          this.c.p(t),
          (this.size += t.length),
          n && (this.crc = this.c.d()),
          this.process(t, n || !1));
      }),
      e
    );
  })();
var Sc = (function () {
  function e(t) {
    ((this.ondata = t), (this.u = []), (this.d = 1));
  }
  return (
    (e.prototype.add = function (t) {
      var n = this;
      if ((this.ondata || re(5), this.d & 2))
        this.ondata(re(4 + (this.d & 1) * 8, 0, 1), null, !1);
      else {
        var r = lc(t.filename),
          o = r.length,
          i = t.comment,
          s = i && lc(i),
          l = o != t.filename.length || (s && i.length != s.length),
          a = o + qr(t.extra) + 30;
        o > 65535 && this.ondata(re(11, 0, 1), null, !1);
        var u = new oe(a);
        ac(u, 0, t, r, l, -1);
        var c = [u],
          f = function () {
            for (var S = 0, x = c; S < x.length; S++) {
              var y = x[S];
              n.ondata(null, y, !1);
            }
            c = [];
          },
          d = this.d;
        this.d = 0;
        var m = this.u.length,
          h = Yp(t, {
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
        ((t.ondata = function (S, x, y) {
          if (S) (n.ondata(S, x, y), n.terminate());
          else if (((g += x.length), c.push(x), y)) {
            var C = new oe(16);
            (Q(C, 0, 134695760),
              Q(C, 4, t.crc),
              Q(C, 8, g),
              Q(C, 12, t.size),
              c.push(C),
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
        this.ondata(re(4 + (this.d & 1) * 8, 0, 1), null, !0);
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
        r += 46 + s.f.length + qr(s.extra) + (s.o ? s.o.length : 0);
      }
      for (var l = new oe(r + 22), a = 0, u = this.u; a < u.length; a++) {
        var s = u[a];
        (ac(l, t, s, s.f, s.u, -s.c - 2, n, s.o),
          (t += 46 + s.f.length + qr(s.extra) + (s.o ? s.o.length : 0)),
          (n += s.b));
      }
      (ig(l, t, this.u.length, r, n), this.ondata(null, l, !0), (this.d = 2));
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
function xc(e, t) {
  for (var n = {}, r = e.length - 22; We(e, r) != 101010256; --r)
    (!r || e.length - r > 65558) && re(13);
  var o = Ve(e, r + 8);
  if (!o) return {};
  var i = We(e, r + 16),
    s = i == 4294967295 || o == 65535;
  if (s) {
    var l = We(e, r - 12);
    ((s = We(e, l) == 101075792),
      s && ((o = We(e, l + 32)), (i = We(e, l + 48))));
  }
  for (var a = t && t.filter, u = 0; u < o; ++u) {
    var c = rg(e, i, s),
      f = c[0],
      d = c[1],
      m = c[2],
      h = c[3],
      g = c[4],
      S = c[5],
      x = ng(e, S);
    ((i = g),
      (!a || a({ name: h, size: d, originalSize: m, compression: f })) &&
        (f
          ? f == 8
            ? (n[h] = Qp(e.subarray(x, x + d), { out: new oe(m) }))
            : re(14, "unknown compression type " + f)
          : (n[h] = Gr(e, x, x + d))));
  }
  return n;
}
var Yi = class extends bc {
    compression = 8;
    process(t, n) {
      this.ondata(null, (0, wc.deflateRawSync)(t, { level: 6 }), n);
    }
  },
  rn = class {
    async readArchive(t) {
      let n = await (0, $t.readFile)(t);
      return this.readArchiveData(new Uint8Array(n));
    }
    async writeArchive(t, n) {
      let r = (0, Vn.dirname)(t);
      (r !== "." && (await (0, $t.mkdir)(r, { recursive: !0 })),
        await (0, $t.writeFile)(t, this.writeArchiveData(n)));
    }
    readArchiveData(t) {
      let n = xc(t instanceof Uint8Array ? t : new Uint8Array(t));
      return Object.keys(n)
        .sort((r, o) => r.localeCompare(o))
        .map((r) => ({ path: r, data: n[r] }));
    }
    writeArchiveData(t) {
      let n = new Map();
      for (let a of t) n.set(a.path, a.data);
      let r = [],
        o = 0,
        i = new Sc((a, u) => {
          if (a) throw a;
          (r.push(u), (o += u.length));
        });
      for (let [a, u] of n) {
        let c = new Yi(a);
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
        let s = await sg(i);
        for (let l of s) {
          let a = (0, Vn.join)(i, l.name);
          if (l.isDirectory) {
            o.push(a);
            continue;
          }
          let u = a.slice(n.length + 1).replaceAll("\\", "/");
          r.push({ path: u, data: await (0, $t.readFile)(a) });
        }
      }
      return (r.sort((i, s) => i.path.localeCompare(s.path)), r);
    }
  };
async function sg(e) {
  let t = await (await import("node:fs/promises")).readdir(e),
    n = [];
  for (let r of t) {
    let o = (0, Vn.join)(e, r),
      i = await (await import("node:fs/promises")).stat(o);
    n.push({ name: r, isDirectory: i.isDirectory() });
  }
  return (n.sort((r, o) => r.name.localeCompare(o.name)), n);
}
function yc(e, t) {
  let n = t("_rels/.rels"),
    o = (Qi(n, /\/officeDocument$/) ?? "xl/workbook.xml").replace(/^\/+/, ""),
    i = Ge(o),
    s = `${i}/_rels/${Qt(o)}.rels`,
    l = t(o),
    a = t(s),
    u = lg(a, i),
    c = ag(e, l, u),
    f = Qi(a, /\/sharedStrings$/, i),
    d = Qi(a, /\/styles$/, i);
  return {
    workbookDir: i,
    workbookPath: o,
    workbookRelsPath: s,
    sharedStringsPath: f,
    stylesPath: d,
    sheets: c,
  };
}
function lg(e, t) {
  let n = new Map();
  for (let r of v(e, "Relationship")) {
    if (!r.selfClosing) continue;
    let o = b(r, "Id"),
      i = b(r, "Target");
    !o || !i || n.set(o, dt(t, i));
  }
  return n;
}
function ag(e, t, n) {
  let r = [];
  for (let o of v(t, "sheet")) {
    let i = b(o, "name"),
      s = b(o, "r:id");
    if (!i || !s) continue;
    let l = n.get(s);
    l && r.push(new Pn(e, { name: i, path: l, relationshipId: s }));
  }
  return r;
}
function Qi(e, t, n = "") {
  for (let r of v(e, "Relationship")) {
    if (!r.selfClosing) continue;
    let o = b(r, "Type"),
      i = b(r, "Target");
    if (!(!o || !i || !t.test(o))) return n ? dt(n, i) : i.replace(/^\/+/, "");
  }
}
var ug = new TextDecoder(),
  cg = new TextEncoder(),
  fg =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",
  dg =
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
  ye = class e {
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
    constructor(t, n = new rn(), r = {}) {
      ((this.adapter = n), (this.entries = new Map()), (this.entryOrder = []));
      let o = r.cloneEntryData ?? !0;
      for (let i of t)
        (this.entryOrder.push(i.path),
          this.entries.set(i.path, o ? new Uint8Array(i.data) : i.data));
    }
    static async open(t) {
      let n = new rn(),
        r = await n.readArchive(t);
      return new e(r, n, { cloneEntryData: !1 });
    }
    static fromUint8Array(t) {
      let n = new rn();
      return new e(n.readArchiveData(t), n, { cloneEntryData: !1 });
    }
    static fromArrayBuffer(t) {
      return e.fromUint8Array(new Uint8Array(t));
    }
    static fromEntries(t) {
      return new e(t);
    }
    static create(t = "Sheet1") {
      if (typeof t == "string") return ($n(t), new e(_i({ sheetName: t })));
      let n = t,
        r = mg(n.sheets);
      if (r.length === 0)
        throw new p("Workbook.create requires at least one sheet");
      if (r.every((s) => s.visibility !== "visible"))
        throw new p("Workbook.create requires at least one visible sheet");
      let o = n.author ?? "fastxlsx",
        i = new e(
          _i({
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
                  u.setRangeStyle(`A1:${pg(a.headers.length)}`, a.headerStyle)),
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
      return $l(this);
    }
    getSheetNames() {
      return this.getWorkbookContext().sheets.map((t) => t.name);
    }
    getSheet(t) {
      return Tt(this.getWorkbookContext().sheets, t);
    }
    hasSheet(t) {
      return this.tryGetSheet(t) !== null;
    }
    tryGetSheet(t) {
      return Zt(this.getWorkbookContext().sheets, t);
    }
    getActiveSheet() {
      let t = this.getWorkbookContext(),
        n = Ti(this.readEntryText(t.workbookPath), t.sheets.length);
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
      return ru(this);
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
      return (fe(t), Ku(this.getStylesCache()?.cellXfs[t]?.definition ?? null));
    }
    getNumberFormat(t) {
      fe(t);
      let r = this.getStylesCache()?.numberFormats.get(t);
      if (r !== void 0) return { builtin: !1, code: r, numFmtId: t };
      let o = Zr.get(t);
      return o !== void 0 ? { builtin: !0, code: o, numFmtId: t } : null;
    }
    getFont(t) {
      return (fe(t), Yu(this.getStylesCache()?.fonts[t]?.definition ?? null));
    }
    getFill(t) {
      return (fe(t), Qu(this.getStylesCache()?.fills[t]?.definition ?? null));
    }
    getBorder(t) {
      return (fe(t), Ju(this.getStylesCache()?.borders[t]?.definition ?? null));
    }
    updateNumberFormat(t, n) {
      (fe(t), zr(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      if (!r.numberFormats.has(t))
        throw Zr.has(t)
          ? new p(`Cannot update builtin number format: ${t}`)
          : new p(`Number format not found: ${t}`);
      this.writeEntryText(r.path, Vr(r.xml, t, n));
    }
    cloneNumberFormat(t, n) {
      (fe(t), n !== void 0 && zr(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = n ?? r.numberFormats.get(t) ?? Zr.get(t);
      if (o === void 0) throw new p(`Number format not found: ${t}`);
      let i = Li(r.numberFormats);
      return (this.writeEntryText(r.path, Vr(r.xml, i, o)), i);
    }
    ensureNumberFormat(t) {
      zr(t);
      for (let [o, i] of Zr) if (i === t) return o;
      let n = this.getStylesCache();
      if (!n) throw new p("Workbook styles.xml not found");
      for (let [o, i] of n.numberFormats) if (i === t) return o;
      let r = Li(n.numberFormats);
      return (this.writeEntryText(n.path, Vr(n.xml, r, t)), r);
    }
    updateFont(t, n) {
      (fe(t), Fi(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fonts[t];
      if (!o) throw new p(`Font not found: ${t}`);
      this.writeEntryText(r.path, Ou(r.xml, t, Wi(o, n)));
    }
    cloneFont(t, n = {}) {
      (fe(t), Fi(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fonts[t];
      if (!o) throw new p(`Font not found: ${t}`);
      let i = r.fonts.length;
      return (this.writeEntryText(r.path, zu(r.xml, Wi(o, n))), i);
    }
    updateFill(t, n) {
      (fe(t), Mi(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fills[t];
      if (!o) throw new p(`Fill not found: ${t}`);
      this.writeEntryText(r.path, Bu(r.xml, t, Di(o, n)));
    }
    cloneFill(t, n = {}) {
      (fe(t), Mi(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.fills[t];
      if (!o) throw new p(`Fill not found: ${t}`);
      let i = r.fills.length;
      return (this.writeEntryText(r.path, Lu(r.xml, Di(o, n))), i);
    }
    updateBorder(t, n) {
      (fe(t), Ei(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.borders[t];
      if (!o) throw new p(`Border not found: ${t}`);
      this.writeEntryText(r.path, Uu(r.xml, t, zi(o, n)));
    }
    cloneBorder(t, n = {}) {
      (fe(t), Ei(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.borders[t];
      if (!o) throw new p(`Border not found: ${t}`);
      let i = r.borders.length;
      return (this.writeEntryText(r.path, Vu(r.xml, zi(o, n))), i);
    }
    updateStyle(t, n) {
      (fe(t), Ni(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.cellXfs[t];
      if (!o) throw new p(`Style not found: ${t}`);
      this.writeEntryText(r.path, _u(r.xml, t, $i(o, n)));
    }
    cloneStyle(t, n = {}) {
      (fe(t), Ni(n));
      let r = this.getStylesCache();
      if (!r) throw new p("Workbook styles.xml not found");
      let o = r.cellXfs[t];
      if (!o) throw new p(`Style not found: ${t}`);
      let i = r.cellXfs.length;
      return (this.writeEntryText(r.path, Hu(r.xml, $i(o, n))), i);
    }
    setActiveSheet(t) {
      let n = this.getWorkbookContext(),
        r = Rt(n.sheets, t);
      if (r === -1) throw new p(`Sheet not found: ${t}`);
      if (this.getSheetVisibility(t) !== "visible")
        throw new p(`Cannot activate hidden sheet: ${t}`);
      let o = n.workbookPath;
      return (
        this.writeEntryText(o, Mu(this.readEntryText(o), r)),
        this.getSheet(t)
      );
    }
    getSheetVisibility(t) {
      let n = this.getWorkbookContext(),
        r = Tt(n.sheets, t);
      return Wr(this.readEntryText(n.workbookPath), r.relationshipId);
    }
    setSheetVisibility(t, n) {
      Xi(n);
      let r = this.getWorkbookContext(),
        o = Tt(r.sheets, t),
        i = r.workbookPath,
        s = this.readEntryText(i),
        l = Wr(s, o.relationshipId);
      if (l === n) return;
      let a = kl(s, r.sheets, Wr);
      if (l === "visible" && n !== "visible" && a === 1)
        throw new p("Workbook must contain at least one visible sheet");
      this.writeEntryText(i, Fu(s, o.relationshipId, n));
    }
    getDefinedNames() {
      let t = this.getWorkbookContext();
      return wu(this.readEntryText(t.workbookPath), t.sheets);
    }
    getDefinedName(t, n) {
      let r =
        n === void 0
          ? null
          : (Zt(this.getWorkbookContext().sheets, n)?.name ?? n);
      return (
        this.getDefinedNames().find((i) => i.name === t && i.scope === r)
          ?.value ?? null
      );
    }
    setDefinedName(t, n, r = {}) {
      Wu(t);
      let o = this.getWorkbookContext(),
        i = Vo(o.sheets, r.scope ?? null),
        s = o.workbookPath,
        l = this.readEntryText(s),
        a = yu(t, n, i),
        u = mt(l, (c) => {
          let f = b(c, "name"),
            d = b(c, "localSheetId"),
            m = d === void 0 ? null : Number(d);
          return f === t && m === i ? a : c.source;
        });
      if (u.changed) {
        this.writeEntryText(s, u.workbookXml);
        return;
      }
      this.writeEntryText(s, Cu(l, a));
    }
    deleteDefinedName(t, n) {
      let r = this.getWorkbookContext(),
        o = Vo(r.sheets, n ?? null),
        i = r.workbookPath,
        s = this.readEntryText(i),
        l = ku(s, t, o);
      l !== s && this.writeEntryText(i, l);
    }
    renameSheet(t, n) {
      $n(n);
      let r = this.getWorkbookContext(),
        o = Tt(r.sheets, t),
        i = o.name;
      if (t === n) return o;
      let s = Zt(r.sheets, n);
      if (s && s.relationshipId !== o.relationshipId)
        throw new p(`Sheet already exists: ${n}`);
      for (let a of r.sheets)
        (this.rewriteSheetFormulaTexts(a.path, (u) => or(u, i, n)),
          this.rewriteSheetHyperlinkLocations(a.path, i, n));
      let l = this.readEntryText(r.workbookPath);
      return (
        this.writeEntryText(r.workbookPath, Au(l, o.relationshipId, i, n)),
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
        o = Rt(r.sheets, t);
      if ((Tt(r.sheets, t), Du(n, r.sheets.length), o === n))
        return r.sheets[o];
      let i = [...r.sheets],
        [s] = i.splice(o, 1);
      i.splice(n, 0, s);
      let l = r.workbookPath,
        a = this.readEntryText(l);
      return (
        this.writeEntryText(l, Nu(a, r.sheets, i)),
        this.rewriteAppSheetNames(i.map((u) => u.name)),
        this.getSheet(t)
      );
    }
    addSheet(t) {
      $n(t);
      let n = this.getWorkbookContext();
      if (Zt(n.sheets, t)) throw new p(`Sheet already exists: ${t}`);
      let r = this.readEntryText(n.workbookPath),
        o = this.readEntryText(n.workbookRelsPath),
        i = vu(r),
        s = Ru(o),
        l = Tu(n.workbookDir, this.entryOrder),
        a = Iu(n.workbookDir, l),
        u = this.readEntryText("[Content_Types].xml");
      return (
        this.writeEntryText(l, ar()),
        this.writeEntryText(
          n.workbookPath,
          $r(r, "sheets", `<sheet name="${A(t)}" sheetId="${i}" r:id="${s}"/>`),
        ),
        this.writeEntryText(
          n.workbookRelsPath,
          $r(
            o,
            "Relationships",
            `<Relationship Id="${s}" Type="${dg}" Target="${A(a)}"/>`,
          ),
        ),
        this.writeEntryText(
          "[Content_Types].xml",
          $r(u, "Types", `<Override PartName="/${A(l)}" ContentType="${fg}"/>`),
        ),
        this.rewriteAppSheetNames([...n.sheets.map((c) => c.name), t]),
        this.getSheet(t)
      );
    }
    deleteSheet(t) {
      let n = this.getWorkbookContext();
      if (n.sheets.length === 1) throw new p("Cannot delete the last sheet");
      let r = Rt(n.sheets, t),
        o = Tt(n.sheets, t);
      if (r === -1) throw new p(`Sheet not found: ${t}`);
      let i = this.readEntryText(n.workbookPath),
        s = this.readEntryText(n.workbookRelsPath),
        l = this.readEntryText("[Content_Types].xml");
      for (let u of n.sheets)
        u.path !== o.path &&
          this.rewriteSheetFormulaTexts(u.path, (c) => rr(c, o.name));
      (this.writeEntryText(n.workbookPath, Eu(i, o.relationshipId, o.name, r)),
        this.writeEntryText(n.workbookRelsPath, xl(s, o.relationshipId)),
        this.writeEntryText("[Content_Types].xml", wl(l, o.path)),
        this.rewriteAppSheetNames(
          n.sheets
            .filter((u) => u.relationshipId !== o.relationshipId)
            .map((u) => u.name),
        ),
        this.removeEntry(o.path));
      let a = `${Ge(o.path)}/_rels/${Qt(o.path)}.rels`;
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
        : ((this.workbookContext = yc(this, (t) => this.readEntryText(t))),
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
        (this.sharedStringsCache = rc(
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
        (this.stylesCache = oc(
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
        a = Rt(l.sheets, t);
      if (a === -1) return;
      let u = this.readEntryText(l.workbookPath),
        c = mt(u, (f) => {
          let d = b(f, "localSheetId"),
            m = d !== void 0 && Number(d) === a,
            h = N(f.innerXml ?? ""),
            g =
              s === "shift" ? qt(h, t, n, r, o, i, m) : Gt(h, t, n, r, o, i, m);
          return g === h ? f.source : Pr(f.attributesSource, g);
        });
      c.changed && this.writeEntryText(l.workbookPath, c.workbookXml);
    }
    rewriteSheetFormulaTexts(t, n) {
      let r = vl(this.readEntryText(t), n);
      r.changed && this.writeEntryText(t, r.sheetXml);
    }
    rewriteSheetHyperlinkLocations(t, n, r) {
      let o = Rl(this.readEntryText(t), n, r);
      o.changed && this.writeEntryText(t, o.sheetXml);
    }
    rewriteAppSheetNames(t) {
      let n = "docProps/app.xml";
      if (!this.entries.has(n)) return;
      let r = this.readEntryText(n),
        o = yl(r, t);
      o !== r && this.writeEntryText(n, o);
    }
    readEntryText(t) {
      let n = this.entries.get(t);
      if (!n) throw new p(`Entry not found: ${t}`);
      const xml = ug.decode(n);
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
        Ms(this, t, !n || jr(n, t) || t.endsWith(".rels")));
    }
    writeEntryText(t, n) {
      (this.invalidateEntryReadState(t),
        this.entries.has(t) || this.entryOrder.push(t),
        jr(this.workbookContext, t) && (this.sharedStringsCache = void 0),
        Hi(this.workbookContext, t) && (this.stylesCache = void 0),
        Ui(this.workbookContext, t) && (this.workbookContext = void 0),
        this.entries.set(t, cg.encode(n)),
        gi(this));
    }
    removeEntry(t) {
      this.entries.delete(t) &&
        (this.invalidateEntryReadState(t),
        ic(this.entryOrder, t),
        jr(this.workbookContext, t) && (this.sharedStringsCache = void 0),
        Hi(this.workbookContext, t) && (this.stylesCache = void 0),
        (Ui(this.workbookContext, t) ||
          this.workbookContext?.sharedStringsPath === t) &&
          (this.workbookContext = void 0),
        gi(this));
    }
    isBatching() {
      return this.batchDepth > 0;
    }
    markSheetDirty(t) {
      this.batchedSheets.add(t);
    }
  };
function mg(e) {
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
    $n(o.name);
    let i = o.visibility ?? "visible";
    if ((Xi(i), r > 0 && t.some((s, l) => l < r && Cl(hg(s), o.name))))
      throw new p(`Sheet already exists: ${o.name}`);
    return { ...o, visibility: i };
  });
}
function hg(e) {
  return typeof e == "string" ? e : e.name;
}
function pg(e) {
  if (e < 1) return "A1";
  let t = e,
    n = "";
  for (; t > 0;) {
    let r = (t - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (t = Math.floor((t - 1) / 26)));
  }
  return `${n}1`;
}
function Cc(e) {
  if (Object.is(e, -0)) return "0";
  let t = Number(e.toPrecision(15));
  return Object.is(t, -0) ? "0" : String(t);
}
function gg(e) {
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
function bg(e) {
  let t = e.match(/^\[\$([^\]-]+)(?:-[^\]]+)?\]$/);
  return t ? (t[1] ?? null) : null;
}
function Sg(e) {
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
        l = bg(s);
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
function xg(e, t) {
  if (!t) return null;
  let n = t.trim();
  if (!n || /^general$/i.test(n)) return null;
  let r = gg(n);
  return r.length === 0
    ? null
    : e > 0
      ? { section: r[0] ?? "", implicitNegative: !1 }
      : e < 0
        ? { section: r[1] ?? r[0] ?? "", implicitNegative: r[1] === void 0 }
        : { section: r[2] ?? r[0] ?? "", implicitNegative: !1 };
}
function wg(e) {
  let t = e.replace(/E[+-]0+/gi, "");
  return /@/.test(t) || /[ymdhsa]/i.test(t) || /[#0?]+\/[#0?]+/.test(t);
}
function yg(e, t) {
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
    let [y, C = ""] = h.split("."),
      I = C;
    for (; I.length > u && I.endsWith("0");) I = I.slice(0, -1);
    h = I ? `${y}.${I}` : y;
  }
  let g = Number(m),
    S = String(Math.abs(g)).padStart(s.length, "0"),
    x = g < 0 ? "-" : i === "+" ? "+" : "";
  return `${r}${h.toUpperCase()}E${x}${S}${l}`;
}
function Cg(e, t) {
  let { sanitizedSection: n, unsupported: r } = Sg(t);
  if (r || !n.trim() || wg(n)) return null;
  let o = n.search(/[0#?]/);
  if (o === -1) return n;
  let i = Math.max(n.lastIndexOf("0"), n.lastIndexOf("#"), n.lastIndexOf("?"));
  if (i < o) return null;
  let s = n.slice(0, o),
    l = n.slice(o, i + 1),
    a = n.slice(i + 1);
  if (/E[+-][0#?]+/i.test(l)) return yg(e, `${s}${l}${a}`);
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
    x = Math.max(1, S.match(/0/g)?.length ?? 0),
    y = Math.min(m.replaceAll("#", "").replaceAll("?", "").length, 15),
    C = Math.min(m.length, 15),
    I = (Number(e.toPrecision(15)) * c) / 1e3 ** g,
    P = new Intl.NumberFormat("en-US", {
      minimumIntegerDigits: x,
      minimumFractionDigits: y,
      maximumFractionDigits: C,
      useGrouping: d.includes(","),
    });
  return `${s}${P.format(I)}${a}`;
}
function Kr({ rawValue: e, displayValue: t, numberFormatCode: n }) {
  if (e === null) return t;
  if (typeof e != "number" || !Number.isFinite(e)) return t ?? String(e);
  let r = xg(e, n);
  if (!r) return Cc(e);
  let o = Cg(Math.abs(e), r.section);
  return o === null
    ? (t ?? Cc(e))
    : e < 0 && r.implicitNegative
      ? o.startsWith("-") || o.startsWith("(")
        ? o
        : `-${o}`
      : o;
}
Lt();
so();
function ef(e) {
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
async function tf(e) {
  if (typeof e == "string") {
    let [a, u] = await Promise.all([ye.open(e), (0, lo.stat)(e)]);
    return {
      workbook: a,
      metadata: {
        filePath: e,
        fileName: af.basename(e),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: !1,
      },
    };
  }
  if (e.scheme === "file") {
    let [a, u] = await Promise.all([ye.open(e.fsPath), (0, lo.stat)(e.fsPath)]);
    return {
      workbook: a,
      metadata: {
        filePath: sn(e),
        fileName: on(e),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: Ke(e),
      },
    };
  }
  let t = on(e),
    n = sn(e),
    r = await ro(e),
    o = e.scheme === "git" ? decodeURIComponent(e.path) : void 0,
    i = o ? await (0, lo.stat)(o).catch(() => {}) : void 0,
    s = i ? void 0 : (no(e) ?? `${e.scheme.toUpperCase()} resource`);
  if (oo(e))
    return {
      workbook: ye.create("Sheet1"),
      metadata: {
        filePath: n,
        fileName: t,
        fileSize: 0,
        modifiedTime: new Date(0).toISOString(),
        modifiedTimeLabel: s,
        detailLabel: r?.label,
        detailValue: r?.value,
        detailFacts: ef(r),
        titleDetail: r?.titleValue,
        isReadonly: Ke(e),
      },
    };
  let l = (await io(e)) ?? (await nt.fs.readFile(e));
  return {
    workbook: ye.fromUint8Array(l),
    metadata: {
      filePath: n,
      fileName: t,
      fileSize: l.byteLength,
      modifiedTime: i?.mtime.toISOString() ?? new Date().toISOString(),
      modifiedTimeLabel: s,
      detailLabel: r?.label,
      detailValue: r?.value,
      detailFacts: ef(r),
      titleDetail: r?.titleValue,
      isReadonly: Ke(e),
    },
  };
}
function ss(e) {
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
function Jg(e, t) {
  let n = ss(e),
    r = ss(t);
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
function nf(e, t, n) {
  return { ...e.metadata, definedNames: ss(t), sheets: n };
}
function uf(e, t) {
  return e.length !== t.length ? !1 : e.every((n, r) => n === t[r]);
}
function rf(e) {
  return e ? [e.columnCount, e.rowCount, e.activePane ?? ""].join(":") : null;
}
function eb(e) {
  let t = Hn(e);
  return t ? gs(t) : e.trim().toUpperCase().replaceAll("$", "");
}
function of(e) {
  return e.map((t) => eb(t));
}
function tb(e) {
  return (
    Kr({ rawValue: e.value, displayValue: null, numberFormatCode: null }) ?? ""
  );
}
function nb(e, t, n) {
  return {
    key: Me(e, t),
    rowNumber: e,
    columnNumber: t,
    address: Fe(e, t),
    displayValue: n,
    formula: null,
    styleId: null,
  };
}
function ao(e, t, n, r, o, i, s) {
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
function rb(e) {
  return Array.from({ length: e }, (t, n) => {
    let r = n + 1;
    return { rowNumber: r, leftRowNumber: r, rightRowNumber: r };
  });
}
function ob(e) {
  return Array.from({ length: e }, (t, n) => {
    let r = n + 1;
    return { columnNumber: r, leftColumnNumber: r, rightColumnNumber: r };
  });
}
function Bn(e, t) {
  return tt(e ?? "") === tt(t ?? "");
}
function sf(e) {
  let t = [],
    n = {};
  for (let r of e) {
    let o = Me(r.rowNumber, r.columnNumber),
      i = tb(r);
    i !== "" &&
      (t.push({
        key: o,
        rowNumber: r.rowNumber,
        columnNumber: r.columnNumber,
        address: r.address,
        displayValue: i,
      }),
      (n[o] = nb(r.rowNumber, r.columnNumber, i)));
  }
  return { displayCells: t, cells: n };
}
function ib(e, t) {
  let n = e.rowNumber - t.rowNumber;
  return n !== 0 ? n : e.columnNumber - t.columnNumber;
}
function Un(e, t) {
  return {
    key: e.key,
    rowNumber: e.rowNumber,
    columnNumber: e.columnNumber,
    address: e.address,
    diffIndex: t,
  };
}
function sb(e, t) {
  let n = new Set(),
    r = [],
    o = 0,
    i = 0,
    s = 0;
  for (; i < e.length || s < t.length;) {
    let l = e[i],
      a = t[s];
    if (l && a) {
      let u = ib(l, a);
      if (u === 0) {
        (Bn(l.displayValue, a.displayValue) ||
          (n.add(l.rowNumber), (o += 1), r.push(Un(l, o))),
          (i += 1),
          (s += 1));
        continue;
      }
      if (u < 0) {
        (Bn(l.displayValue, void 0) ||
          (n.add(l.rowNumber), (o += 1), r.push(Un(l, o))),
          (i += 1));
        continue;
      }
      (Bn(void 0, a.displayValue) ||
        (n.add(a.rowNumber), (o += 1), r.push(Un(a, o))),
        (s += 1));
      continue;
    }
    if (l) {
      (Bn(l.displayValue, void 0) ||
        (n.add(l.rowNumber), (o += 1), r.push(Un(l, o))),
        (i += 1));
      continue;
    }
    (a &&
      !Bn(void 0, a.displayValue) &&
      (n.add(a.rowNumber), (o += 1), r.push(Un(a, o))),
      (s += 1));
  }
  return {
    diffRows: [...n].sort((l, a) => l - a),
    diffCells: r,
    diffCellCount: r.length,
  };
}
function lf() {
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
function lb(e, t) {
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
function ab(e) {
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
function ub(e, t, n, r, o, i, s, l, a, u) {
  let c = performance.now(),
    f = sb(l.displayCells, a.displayCells);
  u.compareMs += performance.now() - c;
  let d = performance.now(),
    m = ao(e, t, r, o, [...i], s ? { ...s } : null, l.cells),
    h = ao(e, n, r, o, [...i], s ? { ...s } : null, a.cells),
    g = performance.now(),
    S = rb(r),
    x = ob(o),
    y = performance.now(),
    I = {
      key: `matched:${e}:${e}`,
      kind: "matched",
      leftSheet: m,
      rightSheet: h,
      leftSheetName: e,
      rightSheetName: e,
      rowCount: r,
      columnCount: o,
      alignedRows: S,
      alignedColumns: x,
      diffRows: f.diffRows,
      diffCells: f.diffCells,
      diffCellCount: f.diffCellCount,
      mergedRangesChanged: !1,
      freezePaneChanged: !1,
      visibilityChanged: !1,
      sheetOrderChanged: !1,
    },
    P = performance.now();
  return (
    (u.buildAlignmentMs += y - g),
    (u.buildSheetModelMs += P - d - (y - g)),
    {
      sheetDiff: I,
      leftCellCount: Object.keys(l.cells).length,
      rightCellCount: Object.keys(a.cells).length,
    }
  );
}
function cb(e, t, n, r, o, i, s, l, a, u, c, f) {
  let d = ao(e, t, r, o, [...l], a ? { ...a } : null, u.cells),
    m = ao(e, n, i, s, [...l], a ? { ...a } : null, c.cells),
    h = { buildAlignmentMs: 0, buildSheetModelMs: 0 },
    g = performance.now(),
    S = yo(d, m, { compareFormula: !1 }, { buildTimings: h }),
    x = performance.now();
  return (
    (f.compareMs += Math.max(
      0,
      x - g - h.buildAlignmentMs - h.buildSheetModelMs,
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
function fb(e, t, n, r, o, i) {
  let s = performance.now(),
    l = t.rowCount,
    a = t.columnCount,
    u = n.rowCount,
    c = n.columnCount,
    f = l === u && a === c,
    d = performance.now();
  if (r !== o) {
    let T = performance.now();
    return (
      (i.visibilityCheckMs += T - d),
      (i.structuralCheckMs += T - s),
      { fallbackReason: `visibility changed in sheet ${e}` }
    );
  }
  i.visibilityCheckMs += performance.now() - d;
  let m = performance.now(),
    h = of(t.getMergedRanges());
  if (!uf(h, of(n.getMergedRanges()))) {
    let T = performance.now();
    return (
      (i.mergedRangeCheckMs += T - m),
      (i.structuralCheckMs += T - s),
      { fallbackReason: `merged ranges changed in sheet ${e}` }
    );
  }
  i.mergedRangeCheckMs += performance.now() - m;
  let g = performance.now(),
    S = t.getFreezePane(),
    x = n.getFreezePane();
  if (rf(S) !== rf(x)) {
    let T = performance.now();
    return (
      (i.freezePaneCheckMs += T - g),
      (i.structuralCheckMs += T - s),
      { fallbackReason: `freeze pane changed in sheet ${e}` }
    );
  }
  let y = performance.now();
  ((i.freezePaneCheckMs += y - g), (i.structuralCheckMs += y - s));
  let C = performance.now(),
    I = sf(t.iterCellEntries()),
    P = performance.now(),
    B = sf(n.iterCellEntries()),
    L = performance.now();
  return (
    (i.leftValueWindowMs += P - C),
    (i.rightValueWindowMs += L - P),
    (i.valueWindowMs += L - C),
    (i.buildLeftSnapshotMs += P - C),
    (i.buildRightSnapshotMs += L - P),
    f
      ? ub(e, r, o, l, a, h, S, I, B, i)
      : cb(e, r, o, l, a, u, c, h, S, I, B, i)
  );
}
function db(e) {
  return e.filter((n) => n.diffRows.length > 0 || n.diffCellCount > 0).length;
}
async function cf(e, t, n, r) {
  if (n.compareFormula)
    return { kind: "fallback", reason: "formula comparison enabled" };
  let o = performance.now(),
    [i, s] = r ?? (await Promise.all([tf(e), tf(t)])),
    l = performance.now(),
    a = i.workbook.getManifest(),
    u = s.workbook.getManifest(),
    c = a.sheets,
    f = u.sheets,
    d = (T) => {
      let F = performance.now();
      return {
        kind: "fallback",
        reason: T,
        timings: {
          openMs: Math.round(l - o),
          eligibilityMs: Math.round(F - l),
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
          totalMs: Math.round(F - o),
        },
      };
    };
  if (
    !uf(
      c.map((T) => T.name),
      f.map((T) => T.name),
    )
  )
    return d("sheet names or order changed");
  if (!Jg(a.definedNames, u.definedNames)) return d("defined names changed");
  let m = performance.now(),
    h = [],
    g = [],
    S = [],
    x = lf(),
    y = [];
  for (let [T, F] of c.entries()) {
    let ie = performance.now(),
      $ = lf(),
      Z = performance.now(),
      te = F.name,
      se = i.workbook.getSheet(te),
      de = s.workbook.getSheet(te),
      le = F.visibility,
      me = f[T].visibility;
    $.sheetSetupMs += performance.now() - Z;
    let _ = fb(te, se, de, le, me, $),
      ne = performance.now();
    if ((lb(x, $), "fallbackReason" in _)) {
      let he = performance.now();
      return {
        kind: "fallback",
        reason: _.fallbackReason,
        timings: {
          openMs: Math.round(l - o),
          eligibilityMs: Math.round(m - l),
          scanMs: Math.round(he - m),
          sheetSetupMs: Math.round(x.sheetSetupMs),
          structuralCheckMs: Math.round(x.structuralCheckMs),
          valueWindowMs: Math.round(x.valueWindowMs),
          leftValueWindowMs: Math.round(x.leftValueWindowMs),
          rightValueWindowMs: Math.round(x.rightValueWindowMs),
          visibilityCheckMs: Math.round(x.visibilityCheckMs),
          mergedRangeCheckMs: Math.round(x.mergedRangeCheckMs),
          freezePaneCheckMs: Math.round(x.freezePaneCheckMs),
          buildLeftSnapshotMs: Math.round(x.buildLeftSnapshotMs),
          buildRightSnapshotMs: Math.round(x.buildRightSnapshotMs),
          compareMs: Math.round(x.compareMs),
          buildAlignmentMs: Math.round(x.buildAlignmentMs),
          buildSheetModelMs: Math.round(x.buildSheetModelMs),
          buildWorkbookShellMs: 0,
          totalMs: Math.round(he - o),
        },
      };
    }
    (h.push(_.sheetDiff),
      g.push(_.sheetDiff.leftSheet),
      S.push(_.sheetDiff.rightSheet),
      y.push({
        key: _.sheetDiff.key,
        label: te,
        totalMs: Math.round(ne - ie),
        rowCount: _.sheetDiff.rowCount,
        columnCount: _.sheetDiff.columnCount,
        leftCellCount: _.leftCellCount,
        rightCellCount: _.rightCellCount,
        diffRowCount: _.sheetDiff.diffRows.length,
        diffCellCount: _.sheetDiff.diffCellCount,
        timings: ab($),
      }));
  }
  let C = performance.now(),
    I = !1,
    P = performance.now(),
    B = {
      left: nf(i, a.definedNames, g),
      right: nf(s, u.definedNames, S),
      sheets: h,
      definedNamesChanged: I,
      totalDiffSheets: db(h),
      totalDiffRows: h.reduce((T, F) => T + F.diffRows.length, 0),
      totalDiffCells: h.reduce((T, F) => T + F.diffCellCount, 0),
    },
    L = performance.now();
  return {
    kind: "fast",
    timings: {
      openMs: Math.round(l - o),
      eligibilityMs: Math.round(m - l),
      scanMs: Math.round(C - m),
      sheetSetupMs: Math.round(x.sheetSetupMs),
      structuralCheckMs: Math.round(x.structuralCheckMs),
      valueWindowMs: Math.round(x.valueWindowMs),
      leftValueWindowMs: Math.round(x.leftValueWindowMs),
      rightValueWindowMs: Math.round(x.rightValueWindowMs),
      visibilityCheckMs: Math.round(x.visibilityCheckMs),
      mergedRangeCheckMs: Math.round(x.mergedRangeCheckMs),
      freezePaneCheckMs: Math.round(x.freezePaneCheckMs),
      buildLeftSnapshotMs: Math.round(x.buildLeftSnapshotMs),
      buildRightSnapshotMs: Math.round(x.buildRightSnapshotMs),
      compareMs: Math.round(x.compareMs),
      buildAlignmentMs: Math.round(x.buildAlignmentMs),
      buildSheetModelMs: Math.round(x.buildSheetModelMs),
      buildWorkbookShellMs: Math.round(L - P),
      totalMs: Math.round(L - o),
    },
    model: B,
    sheetProfiles: y,
  };
}
var uo = require("node:fs/promises"),
  ff = et(require("node:path"), 1);
Ot();
so();
function mb(e) {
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
async function df(e) {
  if (typeof e == "string") {
    let u = await (0, uo.stat)(e);
    return {
      kind: "file-path",
      filePath: e,
      metadata: {
        filePath: e,
        fileName: ff.basename(e),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: !1,
      },
    };
  }
  if (e.scheme === "file") {
    let u = await (0, uo.stat)(e.fsPath);
    return {
      kind: "file-path",
      filePath: e.fsPath,
      metadata: {
        filePath: sn(e),
        fileName: on(e),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: Ke(e),
      },
    };
  }
  let t = on(e),
    n = sn(e),
    r = await ro(e),
    o = e.scheme === "git" ? decodeURIComponent(e.path) : void 0,
    i = o ? await (0, uo.stat)(o).catch(() => {}) : void 0,
    s = i ? void 0 : (no(e) ?? `${e.scheme.toUpperCase()} resource`),
    l = {
      filePath: n,
      fileName: t,
      fileSize: 0,
      modifiedTime: i?.mtime.toISOString() ?? new Date().toISOString(),
      modifiedTimeLabel: s,
      detailLabel: r?.label,
      detailValue: r?.value,
      detailFacts: mb(r),
      titleDetail: r?.titleValue,
      isReadonly: Ke(e),
    };
  if (oo(e))
    return {
      kind: "empty",
      metadata: {
        ...l,
        fileSize: 0,
        modifiedTime: new Date(0).toISOString(),
        syntheticEmptyWorkbook: !0,
      },
    };
  let a = (await io(e)) ?? (await nt.fs.readFile(e));
  return {
    kind: "archive",
    data: a,
    metadata: { ...l, fileSize: a.byteLength },
  };
}
var pf = require("node:crypto");
Lt();
Lt();
function hb(e) {
  return { author: e.author ?? null, text: e.text };
}
function pb(e) {
  let t = new Map();
  for (let n of e) {
    let r = ln(n.address);
    r && t.set(Me(r.rowNumber, r.columnNumber), hb(n));
  }
  return t;
}
function gb(e) {
  if (!e) return null;
  let t = Hn(e.range);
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
function bb(e) {
  let t = [];
  for (let [n, r] of Object.entries(e).sort(
    ([o], [i]) => (zt(o) ?? 0) - (zt(i) ?? 0),
  )) {
    let o = zt(n);
    if (o) {
      for (; t.length < o - 1;) t.push(null);
      t.push(r);
    }
  }
  return t;
}
function Sb(e) {
  let t = Object.fromEntries(
    Object.entries(e).sort(([n], [r]) => Number(n) - Number(r)),
  );
  return Object.keys(t).length > 0 ? t : void 0;
}
function xb(e) {
  let t = {};
  for (let n of Object.keys(e).sort((r, o) => r.localeCompare(o))) t[n] = e[n];
  return t;
}
function wb(e) {
  return Object.fromEntries(
    Object.entries(e).sort(([t], [n]) => Number(t) - Number(n)),
  );
}
function yb(e) {
  return Object.fromEntries(
    Object.entries(e).sort(([t], [n]) => Number(t) - Number(n)),
  );
}
function mf(e, t, n, r) {
  let o = {},
    i = pb(t.comments),
    s = {},
    l = {},
    a = {},
    u = new Map();
  for (let c of Object.keys(t.cellAlignments)) {
    let f = ln(c);
    if (!f) continue;
    let d = Me(f.rowNumber, f.columnNumber);
    s[d] = { ...t.cellAlignments[c] };
  }
  for (let [c, f] of Object.entries(t.rowAlignments)) l[c] = { ...f };
  for (let [c, f] of Object.entries(t.columnAlignments)) {
    let d = zt(c);
    d && (a[String(d)] = { ...f });
  }
  for (let c of t.cells) {
    let f = Me(c.rowNumber, c.columnNumber);
    c.styleId !== null && !u.has(c.styleId) && u.set(c.styleId, r(c.styleId));
    let d = c.styleId === null ? null : u.get(c.styleId),
      m = Kr({
        rawValue: c.value,
        displayValue: c.displayValue,
        numberFormatCode: d,
      });
    o[f] = {
      key: f,
      rowNumber: c.rowNumber,
      columnNumber: c.columnNumber,
      address: c.address ?? Fe(c.rowNumber, c.columnNumber),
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
        address: Fe(h, g),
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
    columnWidths: bb(t.columnWidths),
    rowHeights: Sb(t.rowHeights),
    cellAlignments: xb(s),
    rowAlignments: wb(l),
    columnAlignments: yb(a),
    freezePane: t.freezePane ? { ...t.freezePane } : null,
    autoFilter: gb(t.autoFilter),
    cells: o,
    signature: "",
  };
}
async function hf(e) {
  switch (e.kind) {
    case "file-path":
      return { workbook: await ye.open(e.filePath), metadata: e.metadata };
    case "archive":
      return { workbook: ye.fromUint8Array(e.data), metadata: e.metadata };
    case "empty":
      return {
        workbook: ye.create(e.sheetName ?? "Sheet1"),
        metadata: e.metadata,
      };
    default:
      return e;
  }
}
function Cb(e) {
  return e ? [e.columnCount, e.rowCount, e.activePane ?? ""].join(":") : null;
}
function kb(e) {
  let t = (0, pf.createHash)("sha1"),
    n = Object.values(e.cells)
      .filter((s) => bs(s.displayValue, s.formula))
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
  let i = Cb(e.freezePane);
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
    t.update(`${s.address}\0${tt(s.displayValue)}\0${tt(s.formula ?? "")}
`);
  return t.digest("hex");
}
var vb = 1048576,
  Rb = 16384;
function Tb(e, t) {
  let n = e.readSheetWindow(t, {
      startRow: 1,
      endRow: vb,
      startColumn: 1,
      endColumn: Rb,
    }),
    r = mf(t, n, e.getSheetVisibility(t), (o) => {
      let i = e.getStyle(o);
      return i === null ? null : (e.getNumberFormat(i.numFmtId)?.code ?? null);
    });
  return ((r.signature = kb(r)), r);
}
function Ib(e, t) {
  let n = e.getSheetNames().map((r) => Tb(e, r));
  return Ab(e, t, n);
}
function Ab(e, t, n) {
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
function Nb(e) {
  return { ...e, definedNames: [], sheets: [] };
}
async function gf(e) {
  if (e.kind === "empty") return Nb(e.metadata);
  let t = await hf(e);
  return Ib(t.workbook, t.metadata);
}
as();
async function us(e) {
  if (co(typeof e == "string" ? e : e.path)) {
    let { loadCsvWorkbook: t } = await Promise.resolve().then(() => (wf(), xf));
    return t(e);
  }
  return gf(await df(e));
}
async function Eb(e) {
  let t = performance.now(),
    n = await cf(e.leftWorkbookPath, e.rightWorkbookPath, {
      compareFormula: e.compareFormula,
    });
  if (n.kind === "fast")
    return {
      kind: "fast",
      diffModel: n.model,
      timings: n.timings,
      sheetProfiles: n.sheetProfiles,
    };
  let r = performance.now(),
    [o, i] = await Promise.all([
      us(e.leftWorkbookPath),
      us(e.rightWorkbookPath),
    ]),
    s = performance.now(),
    l = Ns(o, i, { compareFormula: e.compareFormula }),
    a = performance.now();
  return {
    kind: "full-snapshot",
    diffModel: l,
    fallbackReason: n.reason,
    valuesOnlyTimings: n.timings,
    valuesOnlyTryMs: Math.round(r - t),
    snapshotLoadMs: Math.round(s - r),
    buildDiffMs: Math.round(a - s),
  };
}
async function Xb() {
  if (!cs.parentPort)
    throw new Error("Diff load worker requires a parent port");
  let e = cs.parentPort;
  e.once("message", async (t) => {
    let n;
    try {
      n = { kind: "success", result: await Eb(t) };
    } catch (r) {
      let o = r instanceof Error ? r : new Error(String(r));
      n = { kind: "error", message: o.message, stack: o.stack };
    }
    e.postMessage(n);
  });
}
Xb();
