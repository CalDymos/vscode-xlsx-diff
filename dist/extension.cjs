"use strict";
var HN = Object.create;
var Sa = Object.defineProperty;
var jN = Object.getOwnPropertyDescriptor;
var YN = Object.getOwnPropertyNames;
var GN = Object.getPrototypeOf,
  JN = Object.prototype.hasOwnProperty;
var C = (t, e) => () => (t && (e = t((t = 0))), e);
var I = (t, e) => () => (e || t((e = { exports: {} }).exports, e), e.exports),
  Le = (t, e) => {
    for (var n in e) Sa(t, n, { get: e[n], enumerable: !0 });
  },
  Zg = (t, e, n, r) => {
    if ((e && typeof e == "object") || typeof e == "function")
      for (let i of YN(e))
        !JN.call(t, i) &&
          i !== n &&
          Sa(t, i, {
            get: () => e[i],
            enumerable: !(r = jN(e, i)) || r.enumerable,
          });
    return t;
  };
var M = (t, e, n) => (
    (n = t != null ? HN(GN(t)) : {}),
    Zg(
      e || !t || !t.__esModule
        ? Sa(n, "default", { value: t, enumerable: !0 })
        : n,
      t,
    )
  ),
  ZN = (t) => Zg(Sa({}, "__esModule", { value: !0 }), t);
function nb() {
  return Qg.workspace.getConfiguration(eb).get(tb, !1);
}
function rb(t) {
  return t.affectsConfiguration(QN);
}
var Qg,
  eb,
  tb,
  QN,
  Sd = C(() => {
    "use strict";
    ((Qg = M(require("vscode"), 1)),
      (eb = "xlsx-diff"),
      (tb = "compareFormula"),
      (QN = `${eb}.${tb}`));
  });
function tD(t, e) {
  switch (t) {
    case "en":
      return "en";
    case "zh-CN":
      return "zh-CN";
    default:
      return e.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
}
function ho() {
  let t = ya.workspace.getConfiguration(ib).get(ob, "auto");
  return tD(t, ya.env.language);
}
function ii() {
  return ho() === "zh-CN" ? "zh-CN" : "en";
}
function sb(t) {
  return t.affectsConfiguration(eD);
}
var ya,
  ib,
  ob,
  eD,
  mr = C(() => {
    "use strict";
    ((ya = M(require("vscode"), 1)),
      (ib = "xlsx-diff"),
      (ob = "displayLanguage"),
      (eD = `${ib}.${ob}`));
  });
var ab,
  lb,
  ub,
  cb,
  va,
  Nn,
  sn,
  ka,
  gt = C(() => {
    "use strict";
    ((ab = "xlsx-diff.compareTwoFiles"),
      (lb = "xlsx-diff.compareActiveWith"),
      (ub = "xlsx-diff.openEditor"),
      (cb = "xlsx-diff.openMerge"),
      (va = "xlsx-diff.diffPanel"),
      (Nn = "xlsx-diff.diffEditorPanel"),
      (sn = "xlsx-diff.editorPanel"),
      (ka = "xlsx-diff.mergePanel"));
  });
function oi(t, e) {
  e instanceof Pe.Uri &&
    (t.some((n) => n.toString() === e.toString()) || t.push(e));
}
function Dn(t) {
  return t instanceof Pe.TabInputText
    ? "text"
    : t instanceof Pe.TabInputTextDiff
      ? "textDiff"
      : t instanceof Pe.TabInputCustom
        ? `custom:${t.viewType}`
        : t instanceof Pe.TabInputWebview
          ? `webview:${t.viewType}`
          : t instanceof Pe.TabInputNotebook
            ? `notebook:${t.notebookType}`
            : t instanceof Pe.TabInputNotebookDiff
              ? `notebookDiff:${t.notebookType}`
              : t instanceof Pe.TabInputTerminal
                ? "terminal"
                : `unknown:${t?.constructor?.name ?? typeof t}`;
}
function si(t) {
  return Dn(t).startsWith("unknown:");
}
function bt(t) {
  let e = [];
  if (t instanceof Pe.TabInputText) return (oi(e, t.uri), e);
  if (t instanceof Pe.TabInputTextDiff)
    return (oi(e, t.original), oi(e, t.modified), e);
  if (t instanceof Pe.TabInputCustom || t instanceof Pe.TabInputNotebook)
    return (oi(e, t.uri), e);
  if (typeof t != "object" || t === null) return e;
  let n = t;
  for (let r of ["uri", "resource", "resourceUri", "original", "modified"])
    oi(e, n[r]);
  return e;
}
function Ca(t) {
  return bt(t)[0];
}
var Pe,
  Tn = C(() => {
    "use strict";
    Pe = M(require("vscode"), 1);
  });
function Ra(t) {
  return db.test(t) || fb.test(t);
}
function hr(t) {
  let e = db.exec(t);
  if (e)
    return {
      resourcePath: e[1],
      basename: xa.posix.basename(e[1].replace(/\\/g, "/")).toLowerCase(),
      qualifier: e[2],
    };
}
function mb(t) {
  let e = fb.exec(t);
  if (e)
    return {
      leftResourcePath: e[1],
      leftBasename: xa.posix.basename(e[1].replace(/\\/g, "/")).toLowerCase(),
      leftQualifier: e[2],
      rightResourcePath: e[3],
      rightBasename: xa.posix.basename(e[3].replace(/\\/g, "/")).toLowerCase(),
      rightQualifier: e[4],
    };
}
var xa,
  db,
  fb,
  ai = C(() => {
    "use strict";
    ((xa = M(require("node:path"), 1)),
      (db = /^(.+\.(?:xlsx|xltx)) \(([^()]+)\)$/i),
      (fb =
        /^(.+\.(?:xlsx|xltx)) \(([^()]+)\)\s+(?:↔|⟷)\s+(.+\.(?:xlsx|xltx)) \(([^()]+)\)$/i));
  });
function Kt(t) {
  return t instanceof Error ? t.message : String(t);
}
var po = C(() => {
  "use strict";
});
function In(t, e) {
  return t.localeCompare(e);
}
function Lt(t, e) {
  return t - e;
}
function Mn(t, e) {
  return Lt(t ?? -1, e ?? -1);
}
function go(t, e) {
  return t === e ? 0 : t === "left" ? -1 : 1;
}
function nD(t, e) {
  return t.sheetKey !== e.sheetKey
    ? In(t.sheetKey, e.sheetKey)
    : t.side !== e.side
      ? go(t.side, e.side)
      : t.rowNumber !== e.rowNumber
        ? Lt(t.rowNumber, e.rowNumber)
        : t.columnNumber !== e.columnNumber
          ? Lt(t.columnNumber, e.columnNumber)
          : t.sourceRowNumber !== e.sourceRowNumber
            ? Mn(t.sourceRowNumber, e.sourceRowNumber)
            : t.sourceColumnNumber !== e.sourceColumnNumber
              ? Mn(t.sourceColumnNumber, e.sourceColumnNumber)
              : In(t.value, e.value);
}
function rD(t, e) {
  return t.sheetKey !== e.sheetKey
    ? In(t.sheetKey, e.sheetKey)
    : t.side !== e.side
      ? go(t.side, e.side)
      : t.rowNumber !== e.rowNumber
        ? Lt(t.rowNumber, e.rowNumber)
        : Mn(t.sourceRowNumber, e.sourceRowNumber);
}
function Ea(t, e) {
  return t.columnNumber !== e.columnNumber
    ? Lt(t.columnNumber, e.columnNumber)
    : t.sourceColumnNumber !== e.sourceColumnNumber
      ? Mn(t.sourceColumnNumber, e.sourceColumnNumber)
      : In(t.value, e.value);
}
function iD(t, e) {
  if (t.sheetKey !== e.sheetKey) return In(t.sheetKey, e.sheetKey);
  if (t.side !== e.side) return go(t.side, e.side);
  if (t.rowNumber !== e.rowNumber) return Lt(t.rowNumber, e.rowNumber);
  if (t.sourceRowNumber !== e.sourceRowNumber)
    return Mn(t.sourceRowNumber, e.sourceRowNumber);
  let n = [...t.cells].sort(Ea),
    r = [...e.cells].sort(Ea);
  if (n.length !== r.length) return Lt(n.length, r.length);
  for (let i = 0; i < n.length; i += 1) {
    let o = n[i],
      s = r[i],
      a = Ea(o, s);
    if (a !== 0) return a;
  }
  return 0;
}
function oD(t, e) {
  return t.sheetKey !== e.sheetKey
    ? In(t.sheetKey, e.sheetKey)
    : t.side !== e.side
      ? go(t.side, e.side)
      : t.columnNumber !== e.columnNumber
        ? Lt(t.columnNumber, e.columnNumber)
        : Mn(t.sourceColumnNumber, e.sourceColumnNumber);
}
function Pa(t, e) {
  return t.rowNumber !== e.rowNumber
    ? Lt(t.rowNumber, e.rowNumber)
    : t.sourceRowNumber !== e.sourceRowNumber
      ? Mn(t.sourceRowNumber, e.sourceRowNumber)
      : In(t.value, e.value);
}
function sD(t, e) {
  if (t.sheetKey !== e.sheetKey) return In(t.sheetKey, e.sheetKey);
  if (t.side !== e.side) return go(t.side, e.side);
  if (t.columnNumber !== e.columnNumber)
    return Lt(t.columnNumber, e.columnNumber);
  if (t.sourceColumnNumber !== e.sourceColumnNumber)
    return Mn(t.sourceColumnNumber, e.sourceColumnNumber);
  let n = [...t.cells].sort(Pa),
    r = [...e.cells].sort(Pa);
  if (n.length !== r.length) return Lt(n.length, r.length);
  for (let i = 0; i < n.length; i += 1) {
    let o = n[i],
      s = r[i],
      a = Pa(o, s);
    if (a !== 0) return a;
  }
  return 0;
}
function aD(t) {
  return { ...t, cells: t.cells.map((e) => ({ ...e })).sort(Ea) };
}
function lD(t) {
  return { ...t, cells: t.cells.map((e) => ({ ...e })).sort(Pa) };
}
function pr() {
  return {
    edits: [],
    rowDeletes: [],
    rowInserts: [],
    columnDeletes: [],
    columnInserts: [],
  };
}
function wt(t) {
  return {
    edits: [...(t?.edits ?? [])].map((e) => ({ ...e })).sort(nD),
    rowDeletes: [...(t?.rowDeletes ?? [])].map((e) => ({ ...e })).sort(rD),
    rowInserts: [...(t?.rowInserts ?? [])].map(aD).sort(iD),
    columnDeletes: [...(t?.columnDeletes ?? [])]
      .map((e) => ({ ...e }))
      .sort(oD),
    columnInserts: [...(t?.columnInserts ?? [])].map(lD).sort(sD),
  };
}
function pb(t) {
  return wt(t);
}
function li(t) {
  return (
    t.edits.length > 0 ||
    t.rowDeletes.length > 0 ||
    t.rowInserts.length > 0 ||
    t.columnDeletes.length > 0 ||
    t.columnInserts.length > 0
  );
}
function yd(t, e) {
  return hb(t) === hb(e);
}
function hb(t) {
  return JSON.stringify(wt(t));
}
var bo = C(() => {
  "use strict";
});
function gb(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
async function Sb(t, e) {
  let n = { type: bb, version: wb, pendingState: wt(e) },
    r = new TextEncoder();
  await vd.workspace.fs.writeFile(t, r.encode(JSON.stringify(n)));
}
async function yb(t) {
  let n = new TextDecoder().decode(await vd.workspace.fs.readFile(t)),
    r;
  try {
    r = JSON.parse(n);
  } catch {
    return null;
  }
  return !gb(r) || r.type !== bb || r.version !== wb
    ? null
    : wt(gb(r.pendingState) ? r.pendingState : void 0);
}
var vd,
  bb,
  wb,
  vb = C(() => {
    "use strict";
    vd = M(require("vscode"), 1);
    bo();
    ((bb = "xlsx-diff-diff-backup"), (wb = 1));
  });
function at(t, e = void 0) {
  return e
    ? t.replace(/\{(\w+)\}/g, (n, r) =>
        Object.prototype.hasOwnProperty.call(e, r) ? String(e[r]) : n,
      )
    : t;
}
function kd(t) {
  return kb[t];
}
var kb,
  Cd = C(() => {
    "use strict";
    kb = {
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
function j(t = ho()) {
  return kd(t);
}
var Be = C(() => {
  "use strict";
  mr();
  Cd();
  Cd();
});
function br(t) {
  if (!(t.scheme !== "git" || !t.query))
    try {
      let e = JSON.parse(t.query);
      return typeof e == "object" && e !== null ? e : void 0;
    } catch {
      return;
    }
}
function Eb(t, e) {
  let n = br(t) ?? {};
  return t.with({ query: JSON.stringify({ ...n, ...e }) });
}
async function Rd(t, e) {
  try {
    let { stdout: n } = await xd("git", ["-C", t, ...e]),
      r = n.trim();
    return r.length > 0 ? r : void 0;
  } catch {
    return;
  }
}
async function Pb(t) {
  return Rd(gr.dirname(t), ["rev-parse", "--show-toplevel"]);
}
function Ab(t, e) {
  return gr.relative(t, e).split(gr.sep).join("/");
}
function Nb(t, e) {
  if (e === "") return `:${t}`;
  let n = /^~(\d)$/.exec(e);
  return n ? `:${n[1]}:${t}` : `${e === "~" ? "HEAD" : e}:${t}`;
}
async function uD(t, e, n) {
  let [r, i] = await Promise.all([
      (0, wo.realpath)(t).catch(() => t),
      (0, wo.realpath)(e).catch(() => e),
    ]),
    o = Ab(r, i),
    s = Nb(o, n);
  try {
    let { stdout: a } = await xd("git", ["-C", t, "show", s], {
        encoding: "buffer",
        maxBuffer: 67108864,
      }),
      l = a instanceof Buffer ? a : Buffer.from(a ?? "");
    return new Uint8Array(l);
  } catch {
    return;
  }
}
async function Db(t, e, n) {
  let [r, i] = await Promise.all([
      (0, wo.realpath)(t).catch(() => t),
      (0, wo.realpath)(e).catch(() => e),
    ]),
    o = Ab(r, i),
    s = Nb(o, n);
  try {
    return (await xd("git", ["-C", t, "cat-file", "-e", s]), !0);
  } catch {
    return !1;
  }
}
async function cD(t, e) {
  let n = gr.relative(t, e);
  return !!(await Rd(t, ["diff", "--cached", "--name-only", "--", n]));
}
function dD(t, e) {
  let n = t?.trim(),
    r = e?.trim();
  if (!(!n && !r)) return n ? (r ? `${n} <${r}>` : n) : r;
}
async function Cb(t, e) {
  let n = await Rd(t, ["show", "-s", "--format=%h%x00%cn%x00%ce", e]);
  if (!n) return;
  let [r, i, o] = n.split("\0"),
    s = { shortCommit: r?.trim() || void 0, committer: dD(i, o) };
  return s.shortCommit || s.committer ? s : void 0;
}
function fD(t) {
  if (t) return [{ label: j().scm.committerLabel, value: t }];
}
function Aa(t, e = {}) {
  let { scm: n } = j(),
    r = fD(e.committer);
  return t === ""
    ? { label: n.sourceLabel, value: n.indexLabel }
    : /^~\d$/.test(t)
      ? { label: n.sourceLabel, value: at(n.stageLabel, { stage: t[1] }) }
      : t === "~"
        ? e.hasStagedChanges
          ? {
              label: n.sourceLabel,
              value: e.resolvedCommit
                ? at(n.indexBaseLabel, { commit: e.resolvedCommit })
                : n.indexLabel,
              titleValue: e.resolvedCommit,
              extraFacts: r,
            }
          : {
              label: n.commitLabel,
              value: e.resolvedCommit ?? "HEAD",
              titleValue: e.resolvedCommit,
              extraFacts: r,
            }
        : e.resolvedCommit
          ? {
              label: n.commitLabel,
              value: e.resolvedCommit,
              titleValue: e.resolvedCommit,
              extraFacts: r,
            }
          : {
              label: n.sourceLabel,
              value: at(n.gitRefLabel, { ref: t }),
              extraFacts: r,
            };
}
function Tb(t, e = {}) {
  let { label: n, value: r } = Aa(t, e);
  return { label: n, value: r };
}
function mD(t) {
  if (t.scheme !== "git") return;
  let e = br(t);
  return {
    provider: "git",
    uri: t,
    resourcePath: e?.path ?? decodeURIComponent(t.path),
    ref: e?.ref,
  };
}
function hD(t) {
  if (!(t.provider !== "git" || t.ref === void 0))
    return at(j().scm.gitRefLabel, { ref: t.ref });
}
async function pD(t) {
  if (t.provider !== "git" || t.ref === void 0) return;
  let e = await Pb(t.resourcePath);
  if (!e) return Tb(t.ref);
  if (t.ref === "~") {
    let [r, i] = await Promise.all([Cb(e, "HEAD"), cD(e, t.resourcePath)]);
    return Aa(t.ref, {
      resolvedCommit: r?.shortCommit,
      hasStagedChanges: i,
      committer: r?.committer,
    });
  }
  if (t.ref === "" || /^~\d$/.test(t.ref)) return Aa(t.ref);
  let n = await Cb(e, t.ref);
  return Aa(t.ref, { resolvedCommit: n?.shortCommit, committer: n?.committer });
}
var xb,
  wo,
  gr,
  Rb,
  xd,
  Ib,
  So = C(() => {
    "use strict";
    ((xb = require("node:child_process")),
      (wo = require("node:fs/promises")),
      (gr = M(require("node:path"), 1)),
      (Rb = require("node:util")));
    Be();
    xd = (0, Rb.promisify)(xb.execFile);
    Ib = {
      scheme: "git",
      getResourceInfo: mD,
      getResourceTimeLabel: hD,
      getResourceDetail: pD,
      readWorkbookArchive: async (t) => {
        if (t.provider !== "git" || t.ref === void 0) return;
        let e = await Pb(t.resourcePath);
        if (e) return uD(e, t.resourcePath, t.ref);
      },
      isEmptyWorkbook: (t) =>
        t.provider !== "git" ? !1 : br(t.uri)?.missing === !0,
    };
  });
function Fb(t) {
  if (!(t.scheme !== "svn" || !t.query))
    try {
      let e = JSON.parse(t.query);
      return typeof e == "object" && e !== null ? e : void 0;
    } catch {
      return;
    }
}
function bD(t) {
  let e = t.extra?.ref;
  if (typeof e == "string") return e;
  if (typeof e == "number") return String(e);
}
function wD(t) {
  return t === "svn-tree";
}
function yo(t) {
  if (!wD(t.scheme)) return;
  let e = new URLSearchParams(t.query);
  return {
    label: e.get("label") ?? void 0,
    source: e.get("source") ?? "svn",
    target: e.get("target") ?? void 0,
    revision: e.get("revision") ?? void 0,
  };
}
function Ed() {
  return j().scm.sourceLabel;
}
function Na(t) {
  return at(j().scm.svnRefLabel, { ref: t });
}
function Lb() {
  return j().scm.emptyWorkbookLabel;
}
function SD() {
  return j().scm.authorLabel;
}
function yD(t) {
  return /^\d+$/.test(t) ? `r${t}` : t;
}
function vD(t) {
  return t
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}
function kD(t) {
  let n = /<author>([\s\S]*?)<\/author>/.exec(t)?.[1]?.trim();
  return n ? vD(n) : void 0;
}
function Mb(t) {
  let e = St.normalize(t);
  return process.platform === "win32" ? e.toLowerCase() : e;
}
function CD(t, e) {
  let n = t.label ?? decodeURIComponent(e.path);
  return n.startsWith("/") ? n.slice(1) : n;
}
function xD(t) {
  return /^(.+\.(?:xlsx|xltx))(?: \([^()]+\))$/i.exec(t)?.[1] ?? t;
}
function RD(t) {
  if (t) {
    if (St.isAbsolute(t)) return t;
    try {
      return decodeURIComponent(new URL(t).pathname);
    } catch {
      return t;
    }
  }
}
function ED(t, e, n) {
  let r = [e, n]
    .filter((i) => typeof i == "string" && i.length > 0)
    .filter((i) => i !== t);
  if (r.length !== 0) return [...new Set(r)];
}
async function PD(t, e) {
  try {
    let { stdout: n } = await gD("svn", t, { cwd: e, maxBuffer: 16777216 }),
      r = n.trim();
    return r.length > 0 ? r : void 0;
  } catch {
    return;
  }
}
function AD(t) {
  return St.isAbsolute(t) ? St.dirname(t) : void 0;
}
async function $b(t, e) {
  if (!t || !e) return;
  let n = await PD(["info", "--xml", "-r", e, t], AD(t));
  return n ? kD(n) : void 0;
}
function Ub(t) {
  if (t) return [{ label: SD(), value: t }];
}
function Ob(t, e) {
  return new Promise((n, r) => {
    (0, Pd.execFile)(
      "svn",
      ["cat", "-r", e, t],
      {
        cwd: St.isAbsolute(t) ? St.dirname(t) : void 0,
        encoding: "buffer",
        maxBuffer: 64 * 1024 * 1024,
      },
      (i, o, s) => {
        if (i) {
          let l = s instanceof Buffer ? s.toString("utf8").trim() : "";
          r(new Error(l || i.message));
          return;
        }
        let a = o instanceof Buffer ? o : Buffer.from(o ?? "");
        n(new Uint8Array(a));
      },
    );
  });
}
function ND(t, e) {
  let n = Fb(t);
  return n
    ? t.with({ query: JSON.stringify({ ...n, extra: { ...n.extra, ref: e } }) })
    : t;
}
function Bb(t) {
  let e = Fb(t);
  if (!(e?.action !== "SHOW" || typeof e.fsPath != "string"))
    return { provider: "svn", uri: t, resourcePath: e.fsPath, ref: bD(e) };
}
function DD(t) {
  let e = yo(t);
  if (!e) return;
  let n = xD(CD(e, t)),
    r = RD(e.target),
    i = r && isExcelWorkbookPath(r) ? r : n;
  if (!(!isExcelWorkbookPath(n) && !isExcelWorkbookPath(i)))
    return {
      provider: "svn-tree",
      uri: t,
      resourcePath: i,
      displayPath: n,
      comparisonPaths: ED(i, n, r),
      ref: e.source === "svn" && e.revision ? yD(e.revision) : void 0,
    };
}
function TD(t) {
  if (!(t.provider !== "svn" || t.ref === void 0)) return Na(t.ref);
}
function ID(t) {
  if (t.provider !== "svn" || t.ref === void 0) return Promise.resolve(void 0);
  let e = t.ref;
  return $b(t.resourcePath, e).then((n) => ({
    label: Ed(),
    value: Na(e),
    titleValue: e,
    extraFacts: Ub(n),
  }));
}
function MD(t) {
  if (t.provider !== "svn-tree") return;
  if (yo(t.uri)?.source === "empty") return Lb();
  if (t.ref !== void 0) return Na(t.ref);
}
function WD(t) {
  if (t.provider !== "svn-tree") return Promise.resolve(void 0);
  let e = yo(t.uri);
  if (e?.source === "empty")
    return Promise.resolve({ label: Ed(), value: Lb() });
  if (t.ref === void 0) return Promise.resolve(void 0);
  let n = t.ref;
  return $b(e?.target, e?.revision).then((r) => ({
    label: Ed(),
    value: Na(n),
    titleValue: n,
    extraFacts: Ub(r),
  }));
}
function FD(t) {
  let e = Bb(t.original);
  return !e ||
    e.ref?.toUpperCase() !== "HEAD" ||
    t.modified.scheme !== "file" ||
    Mb(e.resourcePath) !== Mb(t.modified.fsPath)
    ? t
    : { original: ND(t.original, "BASE"), modified: t.modified };
}
var Pd,
  St,
  Wb,
  gD,
  Vb,
  Xb,
  qb = C(() => {
    "use strict";
    ((Pd = require("node:child_process")),
      (St = M(require("node:path"), 1)),
      (Wb = require("node:util")));
    Be();
    gD = (0, Wb.promisify)(Pd.execFile);
    ((Vb = {
      scheme: "svn",
      getResourceInfo: Bb,
      getResourceTimeLabel: TD,
      getResourceDetail: ID,
      readWorkbookArchive: async (t) => {
        if (!(t.provider !== "svn" || t.ref === void 0))
          return Ob(t.resourcePath, t.ref).catch(() => {});
      },
      normalizeDiffUris: FD,
    }),
      (Xb = {
        scheme: "svn-tree",
        getResourceInfo: DD,
        getResourceTimeLabel: MD,
        getResourceDetail: WD,
        readWorkbookArchive: async (t) => {
          if (t.provider !== "svn-tree") return;
          let e = yo(t.uri);
          if (!(e?.source !== "svn" || !e.target || !e.revision))
            return Ob(e.target, e.revision);
        },
        isEmptyWorkbook: (t) =>
          t.provider !== "svn-tree" ? !1 : yo(t.uri)?.source === "empty",
      }));
  });
function Ta(t) {
  return Da.find((e) => e.scheme === t);
}
function _b(t) {
  return Da.some((e) => e.scheme === t);
}
function Ht(t) {
  for (let e of Da) {
    if (t.scheme !== e.scheme) continue;
    let n = e.getResourceInfo(t);
    if (n) return n;
  }
}
function zb(t) {
  return Ta(t.provider)?.getResourceTimeLabel?.(t);
}
async function Kb(t) {
  return Ta(t.provider)?.getResourceDetail?.(t);
}
async function Hb(t) {
  return Ta(t.provider)?.readWorkbookArchive?.(t);
}
function jb(t) {
  return Ta(t.provider)?.isEmptyWorkbook?.(t) ?? !1;
}
function wr(t) {
  let e = t;
  for (let n of Da) e = n.normalizeDiffUris?.(e) ?? e;
  return e;
}
var Da,
  Yb = C(() => {
    "use strict";
    So();
    qb();
    Da = [Ib, Vb, Xb];
  });
function Ad(t) {
  let e = Ht(t);
  return e
    ? (e.displayPath ?? e.resourcePath)
    : t.scheme === "file"
      ? t.fsPath
      : decodeURIComponent(t.path);
}
function LD(t) {
  let e = Ht(t);
  return e
    ? [e.resourcePath, ...(e.comparisonPaths ?? [])]
    : [t.scheme === "file" ? t.fsPath : decodeURIComponent(t.path)];
}
function isExcelWorkbookPath(filePath) {
  return /\.(xlsx|xltx)$/i.test(filePath);
}
function assertSameExcelExtension(sourcePath, destinationPath) {
  const source = /\.(xlsx|xltx)$/i.exec(sourcePath)?.[1]?.toLowerCase();
  const destination = /\.(xlsx|xltx)$/i
    .exec(destinationPath)?.[1]
    ?.toLowerCase();
  if (!source || source !== destination) {
    throw new Error(
      "Save Excel workbooks with their original .xlsx or .xltx extension. Format conversion is not supported.",
    );
  }
}
function jt(t) {
  if (!t) return !1;
  let e = Ht(t);
  if (!e && _b(t.scheme)) return !1;
  let n = e?.displayPath ?? e?.resourcePath ?? Ad(t),
    r = n.toLowerCase().endsWith(".git") ? n.slice(0, -4) : n;
  return isExcelWorkbookPath(r);
}
function Te(t) {
  return ui.basename(Ad(t));
}
function Wn(t) {
  let e = Ad(t),
    n = Ht(t);
  return n?.ref ? `${e} (${n.ref})` : e;
}
function Ia(t) {
  let e = Ht(t);
  if (e) {
    let n = zb(e);
    if (n) return n;
  }
  return t.scheme === "file"
    ? void 0
    : at(j().workbook.schemeResource, { scheme: t.scheme.toUpperCase() });
}
async function Ma(t) {
  let e = Ht(t);
  if (e) return Kb(e);
}
function Wa(t) {
  let e = Ht(t);
  return e ? jb(e) : !1;
}
async function Fa(t) {
  let e = Ht(t);
  if (e) return Hb(e);
}
function Ge(t) {
  let e = Sr.workspace.fs.isWritableFileSystem(t.scheme);
  return e === !1 || (e === void 0 && t.scheme !== "file");
}
function yr(t) {
  let e, n;
  if (t instanceof Sr.TabInputTextDiff) ((e = t.original), (n = t.modified));
  else if (typeof t == "object" && t !== null) {
    let r = t;
    ((e = r.original instanceof Sr.Uri ? r.original : void 0),
      (n = r.modified instanceof Sr.Uri ? r.modified : void 0));
  }
  if (!(!e || !n || e.toString() === n.toString()) && !(!jt(e) || !jt(n)))
    return { original: e, modified: n };
}
function Zb(t) {
  let e = yr(t);
  if (e && !(e.original.scheme === "file" && e.modified.scheme === "file"))
    return wr(e);
}
function $D(t) {
  let e = ui.normalize(t);
  return process.platform === "win32" ? e.toLowerCase() : e;
}
function Gb(t) {
  if (jt(t)) return new Set(LD(t).map((e) => $D(e)));
}
function Jb(t) {
  return Ht(t)?.ref;
}
function La(t, e) {
  if (t.toString() === e.toString()) return;
  let n = Gb(t),
    r = Gb(e);
  if (
    !n ||
    !r ||
    ![...n].some((a) => r.has(a)) ||
    (t.scheme === "file" && e.scheme === "file")
  )
    return;
  if (t.scheme === "file") return wr({ original: e, modified: t });
  if (e.scheme === "file") return wr({ original: t, modified: e });
  let o = Jb(t),
    s = Jb(e);
  return o === "" && s !== ""
    ? wr({ original: e, modified: t })
    : s === "" && o !== ""
      ? wr({ original: t, modified: e })
      : wr({ original: t, modified: e });
}
var ui,
  Sr,
  lt = C(() => {
    "use strict";
    ((ui = M(require("node:path"), 1)), (Sr = M(require("vscode"), 1)));
    Be();
    Yb();
    So();
  });
function Dd(t) {
  return t.with({ query: "", fragment: "" });
}
function tw(t, e) {
  let n = !Ge(t) && t.scheme === "file",
    r = !Ge(e) && e.scheme === "file";
  return n === r ? null : n ? "left" : "right";
}
function nw(t, e, n) {
  let r = n === "left" ? t : e,
    i = {
      version: ew,
      leftUri: t.toString(),
      rightUri: e.toString(),
      editableSide: n,
    },
    o = new URLSearchParams([[Qb, JSON.stringify(i)]]).toString();
  return Dd(r).with({ query: o });
}
function rw(t) {
  let n = new URLSearchParams(t.query).get(Qb);
  if (!n) return;
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    return;
  }
  if (!r || typeof r != "object") return;
  let i = r;
  if (
    i.version !== ew ||
    (i.editableSide !== "left" && i.editableSide !== "right") ||
    typeof i.leftUri != "string" ||
    typeof i.rightUri != "string"
  )
    return;
  let o = Nd.Uri.parse(i.leftUri),
    s = Nd.Uri.parse(i.rightUri),
    a = Dd(i.editableSide === "left" ? o : s);
  if (a.fsPath === Dd(t).fsPath)
    return {
      sessionUri: t,
      leftUri: o,
      rightUri: s,
      editableSide: i.editableSide,
      writableUri: a,
    };
}
var Nd,
  Qb,
  ew,
  Td = C(() => {
    "use strict";
    Nd = M(require("vscode"), 1);
    lt();
    ((Qb = "xlsxDiffSession"), (ew = 1));
  });
var vr,
  Id = C(() => {
    "use strict";
    Td();
    bo();
    vr = class {
      constructor(e, n) {
        this.uri = e;
        ((this.pendingState = wt(n?.backupState)),
          (this.shouldMarkDirtyFromBackup = li(this.pendingState)));
      }
      uri;
      pendingState;
      shouldMarkDirtyFromBackup;
      dispose() {}
      getSessionContext() {
        let e = rw(this.uri);
        if (!e)
          throw new Error(
            `Invalid diff editor session URI: ${this.uri.toString()}`,
          );
        return e;
      }
      getWritableUri() {
        return this.getSessionContext().writableUri;
      }
      getLeftUri() {
        return this.getSessionContext().leftUri;
      }
      getRightUri() {
        return this.getSessionContext().rightUri;
      }
      getEditableSide() {
        return this.getSessionContext().editableSide;
      }
      hasPendingEdits() {
        return li(this.pendingState);
      }
      consumeInitialDirtyState() {
        return this.shouldMarkDirtyFromBackup
          ? ((this.shouldMarkDirtyFromBackup = !1), !0)
          : !1;
      }
      getPendingState() {
        return pb(this.pendingState);
      }
      replacePendingState(e) {
        let n = wt(e);
        return yd(this.pendingState, n) ? !1 : ((this.pendingState = n), !0);
      }
      markSaved(e = this.getPendingState()) {
        yd(this.pendingState, e) &&
          ((this.pendingState = pr()), (this.shouldMarkDirtyFromBackup = !1));
      }
      markReverted() {
        this.markSaved();
      }
    };
  });
function $a(t) {
  return t.sheets.reduce((e, n) => e + Object.keys(n.cells).length, 0);
}
function iw(t) {
  return t.sheets.reduce((e, n) => e + n.rowCount, 0);
}
function ow(t) {
  return t.sheets.reduce((e, n) => e + n.columnCount, 0);
}
function vo(t) {
  return t.filter((e) => e.durationMs > 0);
}
function UD(t) {
  return Math.max(
    0,
    t.structuralCheckMs -
      t.visibilityCheckMs -
      t.mergedRangeCheckMs -
      t.freezePaneCheckMs,
  );
}
function aw(t, { labelPrefix: e = "", baseIndent: n = 0 } = {}) {
  return vo([
    {
      label: `${e}Structural checks`,
      durationMs: t.structuralCheckMs,
      indent: n,
    },
    { label: `${e}Sheet bounds`, durationMs: UD(t), indent: n + 1 },
    { label: `${e}Visibility`, durationMs: t.visibilityCheckMs, indent: n + 1 },
    {
      label: `${e}Merged ranges`,
      durationMs: t.mergedRangeCheckMs,
      indent: n + 1,
    },
    {
      label: `${e}Freeze panes`,
      durationMs: t.freezePaneCheckMs,
      indent: n + 1,
    },
  ]);
}
function lw(t, { labelPrefix: e = "", baseIndent: n = 0 } = {}) {
  return vo([
    { label: `${e}Scan logical cells`, durationMs: t.valueWindowMs, indent: n },
    {
      label: `${e}Left cell scan`,
      durationMs: t.leftValueWindowMs,
      indent: n + 1,
    },
    {
      label: `${e}Right cell scan`,
      durationMs: t.rightValueWindowMs,
      indent: n + 1,
    },
  ]);
}
function sw(t, { labelPrefix: e = "", baseIndent: n = 0 } = {}) {
  return vo([
    { label: `${e}Open workbooks`, durationMs: t.openMs, indent: n + 1 },
    { label: `${e}Eligibility`, durationMs: t.eligibilityMs, indent: n + 1 },
    { label: `${e}Scan sparse values`, durationMs: t.scanMs, indent: n + 1 },
    { label: `${e}Sheet setup`, durationMs: t.sheetSetupMs, indent: n + 2 },
    ...aw(t, { labelPrefix: e, baseIndent: n + 2 }),
    ...lw(t, { labelPrefix: e, baseIndent: n + 2 }),
    {
      label: `${e}Compare sparse cells`,
      durationMs: t.compareMs,
      indent: n + 2,
    },
    {
      label: `${e}Build alignment`,
      durationMs: t.buildAlignmentMs,
      indent: n + 2,
    },
    {
      label: `${e}Build sheet models`,
      durationMs: t.buildSheetModelMs,
      indent: n + 2,
    },
    {
      label: `${e}Build workbook model`,
      durationMs: t.buildWorkbookShellMs,
      indent: n + 1,
    },
  ]);
}
function OD(t) {
  return vo([
    { label: "Sheet setup", durationMs: t.sheetSetupMs, indent: 1 },
    ...aw(t, { baseIndent: 1 }),
    ...lw(t, { baseIndent: 1 }),
    { label: "Compare sparse cells", durationMs: t.compareMs, indent: 1 },
    { label: "Build alignment", durationMs: t.buildAlignmentMs, indent: 1 },
    { label: "Build sheet model", durationMs: t.buildSheetModelMs, indent: 1 },
  ]);
}
function BD(t) {
  return Object.fromEntries(
    t.map((e) => [
      e.key,
      {
        key: e.key,
        label: e.label,
        loadDurationMs: e.totalMs,
        timings: OD(e.timings),
        leftCellCount: e.leftCellCount,
        rightCellCount: e.rightCellCount,
        diffRowCount: e.diffRowCount,
        diffCellCount: e.diffCellCount,
        rowCount: e.rowCount,
        columnCount: e.columnCount,
      },
    ]),
  );
}
function uw(t, e) {
  return t.kind === "fast"
    ? {
        diffPath: "values-only",
        loadDurationMs: e,
        timings: sw(t.timings),
        sheetStatsByKey: BD(t.sheetProfiles),
        leftCellCount: $a(t.diffModel.left),
        rightCellCount: $a(t.diffModel.right),
        sheetCount: t.diffModel.sheets.length,
        totalRowCount: iw(t.diffModel.left),
        totalColumnCount: ow(t.diffModel.left),
      }
    : {
        diffPath: "full-snapshot",
        loadDurationMs: e,
        sheetStatsByKey: null,
        timings: vo([
          {
            label: "Values-only try",
            durationMs: t.valuesOnlyTryMs,
            indent: 1,
          },
          ...(t.valuesOnlyTimings
            ? sw(t.valuesOnlyTimings, { labelPrefix: "Fast ", baseIndent: 1 })
            : []),
          { label: "Snapshot load", durationMs: t.snapshotLoadMs, indent: 1 },
          { label: "Build diff", durationMs: t.buildDiffMs, indent: 1 },
        ]),
        fallbackReason: t.fallbackReason,
        leftCellCount: $a(t.diffModel.left),
        rightCellCount: $a(t.diffModel.right),
        sheetCount: t.diffModel.sheets.length,
        totalRowCount: iw(t.diffModel.left),
        totalColumnCount: ow(t.diffModel.left),
      };
}
var cw = C(() => {
  "use strict";
});
function Ua(t, e) {
  let n = (c) => t.sheets.find((d) => d.key === c),
    r = (c, d, f) => {
      let m = c.alignedRows[f - 1];
      return m ? (d === "left" ? m.leftRowNumber : m.rightRowNumber) : null;
    },
    i = (c, d, f) =>
      c.alignedRows.find((h) =>
        d === "left" ? h.leftRowNumber === f : h.rightRowNumber === f,
      )?.rowNumber ?? null,
    o = (c, d, f) => {
      let m = c.alignedColumns[f - 1];
      return m
        ? d === "left"
          ? m.leftColumnNumber
          : m.rightColumnNumber
        : null;
    },
    s = (c, d, f) =>
      c.alignedColumns.find((h) =>
        d === "left" ? h.leftColumnNumber === f : h.rightColumnNumber === f,
      )?.columnNumber ?? null,
    a = (c) => {
      let d = new Map(),
        f = (w, v) => {
          let x = d.get(w) ?? [];
          (x.push(v), d.set(w, x));
        },
        m = new Map(),
        h = (w, v) => {
          let x = m.get(w) ?? [];
          (x.push(v), m.set(w, x));
        };
      for (let w of e.rowDeletes ?? []) {
        if (w.side !== c) continue;
        let v = n(w.sheetKey),
          x = c === "left" ? v?.leftSheet?.name : v?.rightSheet?.name,
          P = v && x ? i(v, c, w.rowNumber) : null;
        !x ||
          P === null ||
          f(w.sheetKey, {
            kind: "delete",
            sheetKey: w.sheetKey,
            sheetName: x,
            alignedRowNumber: P,
            sourceRowNumber: w.rowNumber,
          });
      }
      for (let w of e.rowInserts ?? []) {
        if (w.side !== c) continue;
        let v = n(w.sheetKey),
          x = c === "left" ? v?.leftSheet?.name : v?.rightSheet?.name;
        !x ||
          w.cells.length === 0 ||
          f(w.sheetKey, {
            kind: "insert",
            id: `${w.sheetKey}:${c}:${w.alignedRowNumber}`,
            sheetKey: w.sheetKey,
            sheetName: x,
            alignedRowNumber: w.alignedRowNumber,
            sourceRowNumber: w.sourceRowNumber,
            cells: w.cells.map((P) => ({ ...P })),
          });
      }
      for (let w of e.columnDeletes ?? []) {
        if (w.side !== c) continue;
        let v = n(w.sheetKey),
          x = c === "left" ? v?.leftSheet?.name : v?.rightSheet?.name,
          P = v && x ? s(v, c, w.columnNumber) : null;
        !x ||
          P === null ||
          h(w.sheetKey, {
            kind: "delete",
            sheetKey: w.sheetKey,
            sheetName: x,
            alignedColumnNumber: P,
            sourceColumnNumber: w.columnNumber,
          });
      }
      for (let w of e.columnInserts ?? []) {
        if (w.side !== c) continue;
        let v = n(w.sheetKey),
          x = c === "left" ? v?.leftSheet?.name : v?.rightSheet?.name;
        !x ||
          w.cells.length === 0 ||
          h(w.sheetKey, {
            kind: "insert",
            id: `${w.sheetKey}:${c}:column:${w.alignedColumnNumber}`,
            sheetKey: w.sheetKey,
            sheetName: x,
            alignedColumnNumber: w.alignedColumnNumber,
            sourceColumnNumber: w.sourceColumnNumber,
            cells: w.cells.map((P) => ({ ...P })),
          });
      }
      let p = [],
        g = [],
        S = new Map();
      for (let w of e.edits) {
        if (w.side !== c) continue;
        let v = S.get(w.sheetKey) ?? [];
        (v.push(w), S.set(w.sheetKey, v));
      }
      let b = new Set([...d.keys(), ...m.keys(), ...S.keys()]);
      for (let w of b) {
        let v = n(w),
          x = c === "left" ? v?.leftSheet?.name : v?.rightSheet?.name,
          P = c === "left" ? v?.leftSheet : v?.rightSheet;
        if (!v || !x || !P) continue;
        let N = Array.from({ length: P.rowCount }, (F, B) => ({
            kind: "original",
            rowNumber: B + 1,
          })),
          E = [...(d.get(w) ?? [])].sort((F, B) =>
            F.alignedRowNumber !== B.alignedRowNumber
              ? F.alignedRowNumber - B.alignedRowNumber
              : F.kind === B.kind
                ? 0
                : F.kind === "delete"
                  ? -1
                  : 1,
          );
        for (let F of E) {
          if (F.kind === "delete") {
            let V = N.findIndex(
              (se) =>
                se.kind === "original" && se.rowNumber === F.sourceRowNumber,
            );
            if (V < 0) continue;
            (g.push({
              type: "deleteRow",
              sheetKey: w,
              sheetName: x,
              rowNumber: V + 1,
              count: 1,
            }),
              N.splice(V, 1));
            continue;
          }
          let B = -1;
          for (let V = F.alignedRowNumber; V <= v.alignedRows.length; V += 1) {
            let se = r(v, c, V);
            if (
              se !== null &&
              ((B = N.findIndex(
                (Ee) => Ee.kind === "original" && Ee.rowNumber === se,
              )),
              B >= 0)
            )
              break;
          }
          if (B < 0)
            for (let V = F.alignedRowNumber - 1; V >= 1; V -= 1) {
              let se = r(v, c, V);
              if (se === null) continue;
              let Ee = N.findIndex(
                (Ye) => Ye.kind === "original" && Ye.rowNumber === se,
              );
              if (Ee >= 0) {
                B = Ee + 1;
                break;
              }
            }
          (B < 0 && (B = N.length),
            g.push({
              type: "insertRow",
              sheetKey: w,
              sheetName: x,
              rowNumber: B + 1,
              count: 1,
            }),
            N.splice(B, 0, { kind: "insert", id: F.id }));
        }
        let D = new Map(),
          _ = new Map();
        N.forEach((F, B) => {
          let V = B + 1;
          if (F.kind === "original") {
            D.set(F.rowNumber, V);
            return;
          }
          _.set(F.id, V);
        });
        let q = Array.from({ length: P.columnCount }, (F, B) => ({
            kind: "original",
            columnNumber: B + 1,
          })),
          R = [...(m.get(w) ?? [])].sort((F, B) =>
            F.alignedColumnNumber !== B.alignedColumnNumber
              ? F.alignedColumnNumber - B.alignedColumnNumber
              : F.kind === B.kind
                ? 0
                : F.kind === "delete"
                  ? -1
                  : 1,
          );
        for (let F of R) {
          if (F.kind === "delete") {
            let V = q.findIndex(
              (se) =>
                se.kind === "original" &&
                se.columnNumber === F.sourceColumnNumber,
            );
            if (V < 0) continue;
            (g.push({
              type: "deleteColumn",
              sheetKey: w,
              sheetName: x,
              columnNumber: V + 1,
              count: 1,
            }),
              q.splice(V, 1));
            continue;
          }
          let B = -1;
          for (
            let V = F.alignedColumnNumber;
            V <= v.alignedColumns.length;
            V += 1
          ) {
            let se = o(v, c, V);
            if (
              se !== null &&
              ((B = q.findIndex(
                (Ee) => Ee.kind === "original" && Ee.columnNumber === se,
              )),
              B >= 0)
            )
              break;
          }
          if (B < 0)
            for (let V = F.alignedColumnNumber - 1; V >= 1; V -= 1) {
              let se = o(v, c, V);
              if (se === null) continue;
              let Ee = q.findIndex(
                (Ye) => Ye.kind === "original" && Ye.columnNumber === se,
              );
              if (Ee >= 0) {
                B = Ee + 1;
                break;
              }
            }
          (B < 0 && (B = q.length),
            g.push({
              type: "insertColumn",
              sheetKey: w,
              sheetName: x,
              columnNumber: B + 1,
              count: 1,
            }),
            q.splice(B, 0, { kind: "insert", id: F.id }));
        }
        let T = new Map(),
          U = new Map();
        q.forEach((F, B) => {
          let V = B + 1;
          if (F.kind === "original") {
            T.set(F.columnNumber, V);
            return;
          }
          U.set(F.id, V);
        });
        let X = new Map(),
          O = (F, B, V) => {
            !F ||
              !B ||
              X.set(`${F}:${B}`, {
                sheetName: x,
                rowNumber: F,
                columnNumber: B,
                value: V,
              });
          };
        for (let F of S.get(w) ?? [])
          O(D.get(F.rowNumber), T.get(F.columnNumber), F.value);
        for (let F of E) {
          if (F.kind !== "insert") continue;
          let B = _.get(F.id);
          if (B) for (let V of F.cells) O(B, T.get(V.columnNumber), V.value);
        }
        for (let F of R) {
          if (F.kind !== "insert") continue;
          let B = U.get(F.id);
          if (B) for (let V of F.cells) O(D.get(V.rowNumber), B, V.value);
        }
        p.push(...X.values());
      }
      return { sheetEdits: g, adjustedCellEdits: p };
    },
    l = a("left"),
    u = a("right");
  return { leftPlan: l, rightPlan: u };
}
var Md = C(() => {
  "use strict";
});
var ko,
  Wd = C(() => {
    ko = class {
      address;
      cachedRevision = -1;
      cachedSnapshot;
      sheet;
      constructor(e, n) {
        ((this.sheet = e), (this.address = n));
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
      setFormula(e, n = {}) {
        this.sheet.setFormula(this.address, e, n);
      }
      setValue(e) {
        this.sheet.setCell(this.address, e);
      }
      setStyleId(e) {
        this.sheet.setStyleId(this.address, e);
      }
      setStyle(e) {
        return this.sheet.setStyle(this.address, e);
      }
      setAlignment(e) {
        return this.sheet.setAlignment(this.address, e);
      }
      setFont(e) {
        return this.sheet.setFont(this.address, e);
      }
      setFill(e) {
        return this.sheet.setFill(this.address, e);
      }
      setBackgroundColor(e) {
        return this.sheet.setBackgroundColor(this.address, e);
      }
      setBorder(e) {
        return this.sheet.setBorder(this.address, e);
      }
      setNumberFormat(e) {
        return this.sheet.setNumberFormat(this.address, e);
      }
      cloneStyle(e = {}) {
        return this.sheet.cloneStyle(this.address, e);
      }
      getSnapshot() {
        let e = this.sheet.getRevision();
        return this.cachedSnapshot && this.cachedRevision === e
          ? this.cachedSnapshot
          : ((this.cachedSnapshot = this.sheet.readCellSnapshot(this.address)),
            (this.cachedRevision = e),
            this.cachedSnapshot);
      }
    };
  });
function z(t) {
  return !t.includes("&") &&
    !t.includes("<") &&
    !t.includes(">") &&
    !t.includes('"')
    ? t
    : t
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}
function K(t) {
  return t.includes("&")
    ? t.replace(XD, (e, n) => {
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
            return qD(e, n);
        }
      })
    : t;
}
function de(t, e) {
  let n = new RegExp(`${Ae(e)}\\s*=\\s*(["'])([\\s\\S]*?)\\1`),
    r = t.match(n);
  return r ? K(r[2]) : void 0;
}
function $(t) {
  let e = [];
  for (let n of t.matchAll(VD)) e.push([n[1], K(n[3])]);
  return e;
}
function W(t) {
  return t.map(([e, n]) => `${e}="${z(n)}"`).join(" ");
}
function Ae(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function qD(t, e) {
  let n = e.startsWith("#x"),
    r = e.slice(n ? 2 : 1),
    i = Number.parseInt(r, n ? 16 : 10);
  if (!Number.isInteger(i) || i < 0 || i > 1114111) return t;
  try {
    return String.fromCodePoint(i);
  } catch {
    return t;
  }
}
var VD,
  XD,
  fe = C(() => {
    ((VD = /([A-Za-z_][\w:.-]*)\s*=\s*(["'])([\s\S]*?)\2/g),
      (XD = /&(#x[0-9a-fA-F]+|#\d+|lt|gt|quot|apos|amp);/g));
  });
function dw(t, e, n) {
  n ? Co.delete(t) : Co.get(t)?.delete(e);
}
function fw(t, e) {
  return Co.get(t)?.get(e);
}
function Fd(t, e, n, r, i = []) {
  if (
    i.some((u) => {
      let c = r.rows.get(u.rowNumber)?.cellsByColumn[u.columnNumber];
      return c && de(c.formulaAttributesSource, "t") === "shared";
    })
  )
    return;
  let o = new Map();
  for (let u of i) {
    let c = o.get(u.rowNumber);
    (c || ((c = new Map()), o.set(u.rowNumber, c)), c.set(u.columnNumber, u));
  }
  let s = [...new Set([...r.rowNumbers, ...o.keys()])].sort((u, c) => u - c),
    a = [];
  for (let u of s) {
    let c = r.rows.get(u),
      d = o.get(u),
      f = [];
    for (let m of c?.cells ?? []) {
      let h = d?.get(m.columnNumber);
      (h?.kind !== "delete" &&
        f.push({
          columnNumber: m.columnNumber,
          snapshot: h?.snapshot ?? m.snapshot,
        }),
        d?.delete(m.columnNumber));
    }
    for (let m of d?.values() ?? [])
      m.kind === "set" &&
        f.push({ columnNumber: m.columnNumber, snapshot: m.snapshot });
    (d?.size && f.sort((m, h) => m.columnNumber - h.columnNumber),
      (c || f.length) &&
        a.push({
          rowNumber: u,
          attributesSource: c?.attributesSource ?? 'r="' + u + '"',
          cells: f,
        }));
  }
  let l = Co.get(t);
  (l || ((l = new Map()), Co.set(t, l)), l.set(e, { sheetXml: n, rows: a }));
}
var Co,
  Oa = C(() => {
    fe();
    Co = new WeakMap();
  });
var y,
  ue = C(() => {
    y = class extends Error {
      constructor(e, n) {
        (super(e),
          (this.name = "XlsxError"),
          n && "cause" in n && (this.cause = n.cause));
      }
    };
  });
function L(t, e) {
  let n = [],
    r = `<${e}`,
    i = 0;
  for (; i < t.length;) {
    let o = t.indexOf(r, i);
    if (o === -1) break;
    if (!zD(t, o + r.length)) {
      i = o + r.length;
      continue;
    }
    let s = _D(t, o + 1);
    if (s === -1) break;
    let a = t.slice(o + 1 + e.length, s);
    if (KD(a)) {
      (n.push({
        attributesSource: mw(a),
        end: s + 1,
        innerXml: null,
        selfClosing: !0,
        source: t.slice(o, s + 1),
        start: o,
        tagName: e,
      }),
        (i = s + 1));
      continue;
    }
    let u = `</${e}>`,
      c = t.indexOf(u, s + 1);
    if (c === -1) break;
    (n.push({
      attributesSource: mw(a),
      end: c + u.length,
      innerXml: t.slice(s + 1, c),
      selfClosing: !1,
      source: t.slice(o, c + u.length),
      start: o,
      tagName: e,
    }),
      (i = c + u.length));
  }
  return n;
}
function A(t, e) {
  return L(t, e)[0] ?? null;
}
function k(t, e) {
  return de(t.attributesSource, e);
}
function _D(t, e) {
  let n = null;
  for (let r = e; r < t.length; r += 1) {
    let i = t.charCodeAt(r);
    if (n !== null) {
      i === n && (n = null);
      continue;
    }
    if (i === 34 || i === 39) {
      n = i;
      continue;
    }
    if (i === 62) return r;
  }
  return -1;
}
function zD(t, e) {
  if (e >= t.length) return !0;
  let n = t.charCodeAt(e);
  return n === 47 || n === 62 || xo(n);
}
function mw(t) {
  let e = t.length;
  for (; e > 0 && xo(t.charCodeAt(e - 1));) e -= 1;
  if (e > 0 && t.charCodeAt(e - 1) === 47)
    for (e -= 1; e > 0 && xo(t.charCodeAt(e - 1));) e -= 1;
  let n = 0;
  for (; n < e && xo(t.charCodeAt(n));) n += 1;
  return t.slice(n, e);
}
function KD(t) {
  let e = t.length - 1;
  for (; e >= 0 && xo(t.charCodeAt(e));) e -= 1;
  return e >= 0 && t.charCodeAt(e) === 47;
}
function xo(t) {
  return t === 9 || t === 10 || t === 13 || t === 32;
}
var xe = C(() => {
  fe();
});
function hw(t) {
  return L(t, "si")
    .filter((e) => e.innerXml !== null)
    .map((e) => Ld(e.innerXml ?? ""));
}
function Ld(t) {
  let n = [...L(t, "rPh")]
    .sort((r, i) => i.start - r.start)
    .reduce((r, i) => r.slice(0, i.start) + r.slice(i.end), t);
  return L(n, "t")
    .map((r) => K(r.innerXml ?? ""))
    .join("");
}
var Ba = C(() => {
  xe();
  fe();
});
function ci(t) {
  return t.innerXml === null
    ? t.end
    : t.end - t.innerXml.length - `</${t.tagName}>`.length;
}
function G(t, e, n) {
  if (typeof e == "string") {
    let r = t.indexOf(e);
    return r === -1 ? t : t.slice(0, r) + n + t.slice(r + e.length);
  }
  return t.slice(0, e.start) + n + t.slice(e.end);
}
function Ro(t, e, n, r) {
  let i = ci(e);
  return t.slice(0, i + n.start) + r + t.slice(i + n.end);
}
function Va(t, e) {
  return [...e]
    .sort((n, r) => r.start - n.start)
    .reduce((n, r) => n.slice(0, r.start) + n.slice(r.end), t);
}
function yt(t, e, n) {
  let r = L(t, e);
  if (r.length === 0) return t;
  let i = "",
    o = 0;
  for (let s of r) ((i += t.slice(o, s.start)), (i += n(s)), (o = s.end));
  return ((i += t.slice(o)), i);
}
function Fn(t, e, n, r) {
  let o = [...$(e)],
    s = o.findIndex(([l]) => l === n);
  s === -1 ? o.push([n, String(r.length)]) : (o[s] = [n, String(r.length)]);
  let a = W(o);
  return `<${t}${a ? ` ${a}` : ""}>${r.join("")}</${t}>`;
}
function pw(t, e, n) {
  let r = W($(e));
  return `<${t}${r ? ` ${r}` : ""}>${n}</${t}>`;
}
function me(t, e, n) {
  let r = W(e);
  return `<${t}${r ? ` ${r}` : ""}>${n}</${t}>`;
}
function ke(t, e) {
  let n = W(e);
  return `<${t}${n ? ` ${n}` : ""}/>`;
}
function vt(t, e) {
  let n = -1;
  for (let o of e) {
    let s = t.match(new RegExp(`<${Ae(o)}\\b`));
    !s || s.index === void 0 || ((n === -1 || s.index < n) && (n = s.index));
  }
  if (n !== -1) return n;
  let i = t.indexOf("</worksheet>");
  if (i === -1) throw new y("Worksheet is missing </worksheet>");
  return i;
}
var At = C(() => {
  ue();
  xe();
  fe();
});
function Ao(t) {
  return Rw(A(t, "autoFilter"), A(t, "sortState"));
}
function Ka(t) {
  return Rw(A(t, "autoFilter"), null);
}
function Ud(t, e) {
  let n = Tw(e),
    r = Un(A(t, "autoFilter"), A(t, "sortState")),
    i = Ew(r, n),
    o = kr(n.range, i, r?.autoFilterAttributes ?? []),
    s = Po(t, o);
  return ((s = Dw(s, n.sortState ?? null)), s);
}
function Sw(t, e) {
  let n = J(e),
    r = A(t, "autoFilter"),
    i = A(t, "sortState"),
    o = Un(r, i);
  if (!o) return Po(t, ke("autoFilter", [["ref", n]]));
  let s = o.rootItems.map((u) => rT(u, n)).filter((u) => u !== null),
    a = kr(n, s, o.autoFilterAttributes),
    l = Po(t, a);
  if (o.sortStateLocation === "external") {
    let u = A(l, "sortState"),
      c = u ? Ww(u, n) : null;
    u && (l = G(l, u, c ?? ""));
  }
  return l;
}
function yw(t, e) {
  return Dw(t, e);
}
function vw(t, e) {
  let n = Un(A(t, "autoFilter"), A(t, "sortState"));
  if (!n) throw new y("Worksheet autoFilter range is not set");
  No(e.columnNumber, n.range);
  let r = Pw(n, e),
    i = kr(n.range, r, n.autoFilterAttributes);
  return Po(t, i);
}
function kw(t, e) {
  let n = Un(A(t, "autoFilter"), A(t, "sortState"));
  if (!n) return t;
  let r = Aw(n, e),
    i = kr(n.range, r, n.autoFilterAttributes);
  return Po(t, i);
}
function Od(t, e) {
  let n = Tw(e),
    r = Un(A(t, "autoFilter"), null),
    i = Ew(r, n);
  n.sortState &&
    r?.sortStateLocation !== "autoFilter" &&
    Mw(i, { kind: "sortState", source: Bd(n.sortState) });
  let o = kr(n.range, i, r?.autoFilterAttributes ?? []);
  return Vd(t, o);
}
function Cw(t, e) {
  let n = Un(A(t, "autoFilter"), null),
    r = hT(t),
    i = n?.range ?? r;
  if (!i) throw new y("Table range is missing");
  No(e.columnNumber, i);
  let o = Pw(n ?? pT(i), e),
    s = kr(i, o, n?.autoFilterAttributes ?? []);
  return Vd(t, s);
}
function xw(t, e) {
  let n = Un(A(t, "autoFilter"), null);
  if (!n) return t;
  let r = Aw(n, e),
    i = kr(n.range, r, n.autoFilterAttributes);
  return Vd(t, i);
}
function Ha(t, e, n, r, i) {
  let o = k(t, "ref");
  if (!o) return t.source;
  let s = J(o),
    a = e(s);
  if (a === null) return null;
  if (t.innerXml === null) return _a(t, "autoFilter", a, null);
  let { startColumn: l } = ee(s),
    { startColumn: u } = ee(a),
    c = an(t.innerXml)
      .map((d) =>
        d.tagName !== "filterColumn" ? d.source : wT(d, l, u, n, r, i),
      )
      .filter((d) => d !== null)
      .join("");
  return _a(t, "autoFilter", a, c);
}
function ja(t, e) {
  let n = k(t, "ref");
  if (!n) return t.source;
  let r = e(J(n));
  if (r === null) return null;
  let i = an(t.innerXml ?? ""),
    o = 0,
    s = i
      .map((a) => {
        if (a.tagName !== "sortCondition") return a.source;
        let l = ST(a, e);
        return (l !== null && (o += 1), l);
      })
      .filter((a) => a !== null)
      .join("");
  return o === 0 ? null : _a(t, "sortState", r, s);
}
function Rw(t, e) {
  let n = Un(t, e);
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
function Un(t, e) {
  if (!t) return null;
  let n = k(t, "ref");
  if (!n) return null;
  let r = J(n),
    i = ee(r),
    o = [],
    s = e ? gw(e) : null,
    a = e ? "external" : null;
  for (let l of an(t.innerXml ?? "")) {
    if (l.tagName === "filterColumn") {
      let u = HD(l, i.startColumn);
      o.push({
        kind: "column",
        columnNumber: u.columnNumber,
        definition: u.definition,
        source: l.source,
      });
      continue;
    }
    if (l.tagName === "sortState" && a === null) {
      ((s = gw(l)),
        (a = "autoFilter"),
        o.push({ kind: "sortState", source: l.source }));
      continue;
    }
    o.push({ kind: "raw", source: l.source });
  }
  return {
    range: r,
    autoFilterAttributes: $(t.attributesSource),
    rootItems: o,
    sortState: s,
    sortStateLocation: a,
  };
}
function HD(t, e) {
  let n = k(t, "colId"),
    r = n ? Number(n) : 0,
    i = Number.isInteger(r) && r >= 0 ? e + r : e,
    o = an(t.innerXml ?? ""),
    s = o.find((m) => m.tagName === "filters") ?? null,
    a = o.find((m) => m.tagName === "customFilters") ?? null,
    l = o.find((m) => m.tagName === "colorFilter") ?? null,
    u = o.find((m) => m.tagName === "dynamicFilter") ?? null,
    c = o.find((m) => m.tagName === "top10") ?? null,
    d = o.find((m) => m.tagName === "iconFilter") ?? null,
    f = [s, a, l, u, c, d].filter((m) => m !== null).length;
  return f === 1 && s
    ? { columnNumber: i, definition: jD(s, i) }
    : f === 1 && a
      ? { columnNumber: i, definition: YD(a, i) }
      : f === 1 && l
        ? { columnNumber: i, definition: GD(l, i) }
        : f === 1 && u
          ? { columnNumber: i, definition: JD(u, i) }
          : f === 1 && c
            ? { columnNumber: i, definition: ZD(c, i) }
            : f === 1 && d
              ? { columnNumber: i, definition: QD(d, i) }
              : { columnNumber: i, definition: null };
}
function jD(t, e) {
  let n = an(t.innerXml ?? ""),
    r = n.filter((l) => l.tagName === "filter"),
    i = n.filter((l) => l.tagName === "dateGroupItem"),
    o = n.filter(
      (l) => l.tagName !== "filter" && l.tagName !== "dateGroupItem",
    ),
    s = di(k(t, "blank"));
  if (o.length > 0) return null;
  if (i.length > 0 && r.length === 0) {
    let l = i.map((u) => eT(u)).filter((u) => u !== null);
    return l.length === 0
      ? null
      : { columnNumber: e, kind: "dateGroup", items: l };
  }
  if (r.length === 0)
    return s === null || i.length > 0
      ? null
      : { columnNumber: e, kind: "blank", mode: s ? "blank" : "nonBlank" };
  let a = r.map((l) => k(l, "val")).filter((l) => l !== void 0);
  return {
    columnNumber: e,
    kind: "values",
    values: a,
    ...(s === !0 ? { includeBlank: !0 } : {}),
  };
}
function YD(t, e) {
  let n = an(t.innerXml ?? ""),
    r = n.filter((s) => s.tagName === "customFilter"),
    i = n.filter((s) => s.tagName !== "customFilter");
  if (r.length === 0 || i.length > 0) return null;
  let o = r.map((s) => tT(s)).filter((s) => s !== null);
  return o.length !== r.length
    ? null
    : {
        columnNumber: e,
        kind: "custom",
        join: di(k(t, "and")) ? "and" : "or",
        conditions: o,
      };
}
function GD(t, e) {
  let n = Ln(t, "dxfId");
  return n === null || n < 0
    ? null
    : {
        columnNumber: e,
        kind: "color",
        dxfId: n,
        cellColor: di(k(t, "cellColor")) ?? !1,
      };
}
function JD(t, e) {
  let n = k(t, "type");
  if (!n) return null;
  let r = za(t, "val"),
    i = za(t, "maxVal"),
    o = k(t, "valIso"),
    s = k(t, "maxValIso");
  return {
    columnNumber: e,
    kind: "dynamic",
    type: n,
    ...(r !== null ? { val: r } : {}),
    ...(i !== null ? { maxVal: i } : {}),
    ...(o !== void 0 ? { valIso: o } : {}),
    ...(s !== void 0 ? { maxValIso: s } : {}),
  };
}
function ZD(t, e) {
  let n = za(t, "val");
  if (n === null) return null;
  let r = za(t, "filterVal");
  return {
    columnNumber: e,
    kind: "top10",
    top: di(k(t, "top")) ?? !0,
    percent: di(k(t, "percent")) ?? !1,
    value: n,
    ...(r !== null ? { filterValue: r } : {}),
  };
}
function QD(t, e) {
  let n = k(t, "iconSet"),
    r = Ln(t, "iconId");
  return n === void 0 && r === null
    ? null
    : {
        columnNumber: e,
        kind: "icon",
        ...(n !== void 0 ? { iconSet: n } : {}),
        ...(r !== null ? { iconId: r } : {}),
      };
}
function eT(t) {
  let e = Ln(t, "year"),
    n = k(t, "dateTimeGrouping");
  if (e === null || !CT(n)) return null;
  let r = Ln(t, "month"),
    i = Ln(t, "day"),
    o = Ln(t, "hour"),
    s = Ln(t, "minute"),
    a = Ln(t, "second");
  return {
    year: e,
    ...(r !== null ? { month: r } : {}),
    ...(i !== null ? { day: i } : {}),
    ...(o !== null ? { hour: o } : {}),
    ...(s !== null ? { minute: s } : {}),
    ...(a !== null ? { second: a } : {}),
    dateTimeGrouping: n,
  };
}
function tT(t) {
  let e = k(t, "operator") ?? "equal",
    n = k(t, "val");
  if (n === void 0) return null;
  let r = nT(e, n);
  if (r) return r;
  switch (e) {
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
function nT(t, e) {
  return t === "equal" && e.startsWith("*") && e.endsWith("*") && e.length >= 2
    ? { operator: "contains", value: qa(e.slice(1, -1)) }
    : t === "notEqual" && e.startsWith("*") && e.endsWith("*") && e.length >= 2
      ? { operator: "notContains", value: qa(e.slice(1, -1)) }
      : t === "equal" && e.endsWith("*") && !e.startsWith("*")
        ? { operator: "beginsWith", value: qa(e.slice(0, -1)) }
        : t === "equal" && e.startsWith("*") && !e.endsWith("*")
          ? { operator: "endsWith", value: qa(e.slice(1)) }
          : null;
}
function gw(t) {
  let e = k(t, "ref");
  if (!e) return null;
  let n = J(e),
    r = an(t.innerXml ?? "")
      .filter((i) => i.tagName === "sortCondition")
      .map((i) => {
        let o = k(i, "ref");
        if (!o) return null;
        let s = J(o),
          { startColumn: a } = ee(s),
          l = di(k(i, "descending"));
        return { columnNumber: a, ...(l ? { descending: !0 } : {}) };
      })
      .filter((i) => i !== null);
  return { range: n, conditions: r };
}
function Ew(t, e) {
  let n = new Map(e.columns.map((s) => [s.columnNumber, Nw(s, e.range)])),
    r = [],
    i = !1,
    o =
      e.sortState && t?.sortStateLocation === "autoFilter"
        ? { kind: "sortState", source: Bd(e.sortState) }
        : null;
  for (let s of t?.rootItems ?? []) {
    if (s.kind === "column") {
      if (!Ya(s.columnNumber, e.range)) continue;
      let a = n.get(s.columnNumber);
      if (a) {
        (r.push(a), n.delete(s.columnNumber));
        continue;
      }
      s.definition === null && r.push(s);
      continue;
    }
    if (s.kind === "sortState") {
      o && (r.push(o), (i = !0));
      continue;
    }
    r.push(s);
  }
  for (let s of [...n.values()].sort((a, l) => a.columnNumber - l.columnNumber))
    Iw(r, s);
  return (o && !i && Mw(r, o), r);
}
function Pw(t, e) {
  let n = Nw(e, t.range),
    r = [],
    i = !1;
  for (let o of t.rootItems) {
    if (o.kind === "column" && o.columnNumber === e.columnNumber) {
      (r.push(n), (i = !0));
      continue;
    }
    r.push(o);
  }
  return (i || Iw(r, n), r);
}
function Aw(t, e) {
  if (e === void 0) return t.rootItems.filter((r) => r.kind !== "column");
  let n = new Set(e);
  return t.rootItems.filter(
    (r) => r.kind !== "column" || !n.has(r.columnNumber),
  );
}
function rT(t, e) {
  if (t.kind === "column")
    return Ya(t.columnNumber, e)
      ? { ...t, source: yT(t.source, t.columnNumber, e) }
      : null;
  if (t.kind === "sortState") {
    let n = A(t.source, "sortState");
    if (!n) return t;
    let r = Ww(n, e);
    return r ? { kind: "sortState", source: r } : null;
  }
  return t;
}
function Nw(t, e) {
  return {
    kind: "column",
    columnNumber: t.columnNumber,
    definition: t,
    source: iT(t, e),
  };
}
function iT(t, e) {
  No(t.columnNumber, e);
  let { startColumn: n } = ee(e),
    r = [["colId", String(t.columnNumber - n)]];
  switch (t.kind) {
    case "values":
      return me("filterColumn", r, oT(t));
    case "blank":
      return me("filterColumn", r, sT(t));
    case "custom":
      return me("filterColumn", r, aT(t));
    case "dateGroup":
      return me("filterColumn", r, lT(t));
    case "color":
      return me("filterColumn", r, uT(t));
    case "dynamic":
      return me("filterColumn", r, cT(t));
    case "top10":
      return me("filterColumn", r, dT(t));
    case "icon":
      return me("filterColumn", r, fT(t));
    default:
      return ke("filterColumn", r);
  }
}
function oT(t) {
  let e = [];
  t.includeBlank !== void 0 && e.push(["blank", t.includeBlank ? "1" : "0"]);
  let n = t.values.map((r) => ke("filter", [["val", r]]));
  return n.length === 0 ? ke("filters", e) : me("filters", e, n.join(""));
}
function sT(t) {
  return ke("filters", [["blank", t.mode === "blank" ? "1" : "0"]]);
}
function aT(t) {
  let e = [];
  t.join === "and" && e.push(["and", "1"]);
  let n = t.conditions.map((r) => ke("customFilter", mT(r)));
  return me("customFilters", e, n.join(""));
}
function lT(t) {
  let e = t.items.map((n) => {
    let r = [
      ["year", String(n.year)],
      ["dateTimeGrouping", n.dateTimeGrouping],
    ];
    return (
      $n(r, "month", n.month),
      $n(r, "day", n.day),
      $n(r, "hour", n.hour),
      $n(r, "minute", n.minute),
      $n(r, "second", n.second),
      ke("dateGroupItem", r)
    );
  });
  return me("filters", [], e.join(""));
}
function uT(t) {
  return ke("colorFilter", [
    ["dxfId", String(t.dxfId)],
    ["cellColor", t.cellColor ? "1" : "0"],
  ]);
}
function cT(t) {
  let e = [["type", t.type]];
  return (
    $n(e, "val", t.val),
    $n(e, "maxVal", t.maxVal),
    $d(e, "valIso", t.valIso),
    $d(e, "maxValIso", t.maxValIso),
    ke("dynamicFilter", e)
  );
}
function dT(t) {
  let e = [
    ["top", t.top ? "1" : "0"],
    ["percent", t.percent ? "1" : "0"],
    ["val", String(t.value)],
  ];
  return ($n(e, "filterVal", t.filterValue), ke("top10", e));
}
function fT(t) {
  let e = [];
  return (
    $d(e, "iconSet", t.iconSet),
    t.iconId !== void 0 && e.push(["iconId", String(t.iconId)]),
    ke("iconFilter", e)
  );
}
function mT(t) {
  switch (t.operator) {
    case "equals":
      return [
        ["operator", "equal"],
        ["val", String(t.value)],
      ];
    case "notEquals":
      return [
        ["operator", "notEqual"],
        ["val", String(t.value)],
      ];
    case "greaterThan":
      return [
        ["operator", "greaterThan"],
        ["val", String(t.value)],
      ];
    case "greaterThanOrEqual":
      return [
        ["operator", "greaterThanOrEqual"],
        ["val", String(t.value)],
      ];
    case "lessThan":
      return [
        ["operator", "lessThan"],
        ["val", String(t.value)],
      ];
    case "lessThanOrEqual":
      return [
        ["operator", "lessThanOrEqual"],
        ["val", String(t.value)],
      ];
    case "contains":
      return [
        ["operator", "equal"],
        ["val", `*${Xa(t.value)}*`],
      ];
    case "notContains":
      return [
        ["operator", "notEqual"],
        ["val", `*${Xa(t.value)}*`],
      ];
    case "beginsWith":
      return [
        ["operator", "equal"],
        ["val", `${Xa(t.value)}*`],
      ];
    case "endsWith":
      return [
        ["operator", "equal"],
        ["val", `*${Xa(t.value)}`],
      ];
  }
}
function Bd(t) {
  let e = J(t.range),
    { startRow: n, endRow: r } = ee(e),
    i = t.conditions.map((o) =>
      ke("sortCondition", [
        ["ref", qe(n, o.columnNumber, r, o.columnNumber)],
        ...(o.descending ? [["descending", "1"]] : []),
      ]),
    );
  return me("sortState", [["ref", e]], i.join(""));
}
function kr(t, e, n) {
  let r = J(t),
    i = [...n],
    o = i.findIndex(([a]) => a === "ref");
  o === -1 ? i.push(["ref", r]) : (i[o] = ["ref", r]);
  let s = e.map((a) => a.source).join("");
  return s.length === 0 ? ke("autoFilter", i) : me("autoFilter", i, s);
}
function Po(t, e) {
  let n = A(t, "autoFilter");
  if (n) return G(t, n, e);
  let r = vt(t, [...ww]);
  return t.slice(0, r) + e + t.slice(r);
}
function Dw(t, e) {
  let n = A(t, "sortState");
  if (!e) return n ? G(t, n, "") : t;
  let r = Bd(e);
  if (n) return G(t, n, r);
  let i = A(t, "autoFilter");
  if (!i) {
    let o = vt(t, [...ww]);
    return t.slice(0, o) + r + t.slice(o);
  }
  return t.slice(0, i.end) + r + t.slice(i.end);
}
function Vd(t, e) {
  let n = A(t, "autoFilter");
  if (n) return G(t, n, e);
  let r = A(t, "table");
  if (!r) throw new y("Table XML is missing <table>");
  let i = an(r.innerXml ?? ""),
    o = i.length > 0 ? ci(r) + i[0].start : ci(r);
  return t.slice(0, o) + e + t.slice(o);
}
function hT(t) {
  let e = A(t, "table");
  if (!e) return null;
  let n = k(e, "ref");
  return n ? J(n) : null;
}
function pT(t) {
  return {
    range: J(t),
    autoFilterAttributes: [],
    rootItems: [],
    sortState: null,
    sortStateLocation: null,
  };
}
function Tw(t) {
  let e = J(t.range),
    n = new Set(),
    r = [...t.columns]
      .map((o) => gT(o, e))
      .sort((o, s) => o.columnNumber - s.columnNumber);
  for (let o of r) {
    if (n.has(o.columnNumber))
      throw new y(`Duplicate autoFilter column: ${o.columnNumber}`);
    n.add(o.columnNumber);
  }
  let i = t.sortState ? bT(t.sortState, e) : null;
  return { range: e, columns: r, sortState: i };
}
function gT(t, e) {
  switch ((No(t.columnNumber, e), t.kind)) {
    case "values":
      return {
        columnNumber: t.columnNumber,
        kind: "values",
        values: [...t.values],
        ...(t.includeBlank !== void 0 ? { includeBlank: t.includeBlank } : {}),
      };
    case "blank":
      return { columnNumber: t.columnNumber, kind: "blank", mode: t.mode };
    case "custom":
      if (t.conditions.length === 0 || t.conditions.length > 2)
        throw new y(
          `Invalid custom autoFilter condition count for column ${t.columnNumber}`,
        );
      return {
        columnNumber: t.columnNumber,
        kind: "custom",
        join: t.join,
        conditions: t.conditions.map((n) => ({ ...n })),
      };
    case "dateGroup":
      if (t.items.length === 0)
        throw new y(
          `Date-group autoFilter column must include at least one item: ${t.columnNumber}`,
        );
      return {
        columnNumber: t.columnNumber,
        kind: "dateGroup",
        items: t.items.map((n) => ({ ...n })),
      };
    case "color":
      if (!Number.isInteger(t.dxfId) || t.dxfId < 0)
        throw new y(
          `Invalid color autoFilter dxfId for column ${t.columnNumber}`,
        );
      return {
        columnNumber: t.columnNumber,
        kind: "color",
        dxfId: t.dxfId,
        cellColor: t.cellColor,
      };
    case "dynamic":
      return {
        columnNumber: t.columnNumber,
        kind: "dynamic",
        type: t.type,
        ...(t.val !== void 0 ? { val: t.val } : {}),
        ...(t.maxVal !== void 0 ? { maxVal: t.maxVal } : {}),
        ...(t.valIso !== void 0 ? { valIso: t.valIso } : {}),
        ...(t.maxValIso !== void 0 ? { maxValIso: t.maxValIso } : {}),
      };
    case "top10":
      return {
        columnNumber: t.columnNumber,
        kind: "top10",
        top: t.top,
        percent: t.percent,
        value: t.value,
        ...(t.filterValue !== void 0 ? { filterValue: t.filterValue } : {}),
      };
    case "icon":
      if (t.iconId !== void 0 && (!Number.isInteger(t.iconId) || t.iconId < 0))
        throw new y(
          `Invalid icon autoFilter iconId for column ${t.columnNumber}`,
        );
      return {
        columnNumber: t.columnNumber,
        kind: "icon",
        ...(t.iconSet !== void 0 ? { iconSet: t.iconSet } : {}),
        ...(t.iconId !== void 0 ? { iconId: t.iconId } : {}),
      };
    default:
      return t;
  }
}
function bT(t, e) {
  let n = J(t.range);
  for (let r of t.conditions) No(r.columnNumber, e);
  return { range: n, conditions: t.conditions.map((r) => ({ ...r })) };
}
function No(t, e) {
  if (!Ya(t, e)) throw new y(`AutoFilter column ${t} is outside range ${J(e)}`);
}
function Ya(t, e) {
  let { startColumn: n, endColumn: r } = ee(e);
  return t >= n && t <= r;
}
function Iw(t, e) {
  let n = null;
  for (let r = 0; r < t.length; r += 1) {
    let i = t[r];
    if (i.kind === "column") {
      if (i.columnNumber > e.columnNumber) {
        t.splice(r, 0, e);
        return;
      }
      continue;
    }
    n === null && (n = r);
  }
  t.splice(n ?? t.length, 0, e);
}
function Mw(t, e) {
  let n = t.findIndex((r) => r.kind === "raw");
  t.splice(n === -1 ? t.length : n, 0, e);
}
function wT(t, e, n, r, i, o) {
  let s = $(t.attributesSource),
    a = s.findIndex(([f]) => f === "colId");
  if (a === -1) return t.source;
  let l = Number(s[a]?.[1] ?? "");
  if (!Number.isInteger(l) || l < 0) return t.source;
  let u = e + l,
    c = o === "shift" ? vT(u, r, i) : kT(u, r, i);
  if (c === null || c < n) return null;
  let d = [...s];
  return (
    (d[a] = ["colId", String(c - n)]),
    t.innerXml === null
      ? ke("filterColumn", d)
      : me("filterColumn", d, t.innerXml)
  );
}
function ST(t, e) {
  let n = $(t.attributesSource),
    r = n.findIndex(([a]) => a === "ref");
  if (r === -1) return null;
  let i = n[r]?.[1] ?? "",
    o = e(J(i));
  if (o === null) return null;
  let s = [...n];
  return (
    (s[r] = ["ref", o]),
    t.innerXml === null
      ? ke("sortCondition", s)
      : me("sortCondition", s, t.innerXml)
  );
}
function yT(t, e, n) {
  let r = A(t, "filterColumn");
  if (!r) return t;
  let { startColumn: i } = ee(n),
    s = [...$(r.attributesSource)],
    a = s.findIndex(([u]) => u === "colId"),
    l = String(e - i);
  return (
    a === -1 ? s.push(["colId", l]) : (s[a] = ["colId", l]),
    r.innerXml === null
      ? ke("filterColumn", s)
      : me("filterColumn", s, r.innerXml)
  );
}
function Ww(t, e) {
  let n = J(e),
    { startRow: r, endRow: i } = ee(n),
    o = an(t.innerXml ?? ""),
    s = 0,
    a = o
      .map((l) => {
        if (l.tagName !== "sortCondition") return l.source;
        let u = k(l, "ref");
        if (!u) return null;
        let { startColumn: c } = ee(J(u));
        if (!Ya(c, n)) return null;
        s += 1;
        let f = [...$(l.attributesSource)],
          m = f.findIndex(([p]) => p === "ref"),
          h = qe(r, c, i, c);
        return (
          m === -1 ? f.push(["ref", h]) : (f[m] = ["ref", h]),
          l.innerXml === null
            ? ke("sortCondition", f)
            : me("sortCondition", f, l.innerXml)
        );
      })
      .filter((l) => l !== null)
      .join("");
  return s === 0 ? null : _a(t, "sortState", n, a);
}
function _a(t, e, n, r) {
  let i = $(t.attributesSource),
    o = i.findIndex(([a]) => a === "ref"),
    s = [...i];
  return (
    o === -1 ? s.push(["ref", n]) : (s[o] = ["ref", n]),
    r === null || r.length === 0 ? ke(e, s) : me(e, s, r)
  );
}
function vT(t, e, n) {
  return e <= 0 || n <= 0 ? t : t >= e ? t + n : t;
}
function kT(t, e, n) {
  return e <= 0 || n <= 0
    ? t
    : t >= e && t <= e + n - 1
      ? null
      : t > e + n - 1
        ? t - n
        : t;
}
function $n(t, e, n) {
  n !== void 0 && t.push([e, String(n)]);
}
function $d(t, e, n) {
  n !== void 0 && t.push([e, n]);
}
function Ln(t, e) {
  let n = k(t, e);
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isInteger(r) ? r : null;
}
function za(t, e) {
  let n = k(t, e);
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isFinite(r) ? r : null;
}
function di(t) {
  return t === void 0 ? null : t === "1" || t.toLowerCase() === "true";
}
function CT(t) {
  return (
    t === "year" ||
    t === "month" ||
    t === "day" ||
    t === "hour" ||
    t === "minute" ||
    t === "second"
  );
}
function Xa(t) {
  return t.replaceAll("~", "~~").replaceAll("*", "~*").replaceAll("?", "~?");
}
function qa(t) {
  let e = "";
  for (let n = 0; n < t.length; n += 1) {
    let r = t[n];
    if (r === "~" && n + 1 < t.length) {
      ((e += t[n + 1]), (n += 1));
      continue;
    }
    e += r;
  }
  return e;
}
function an(t) {
  let e = [],
    n = 0;
  for (; n < t.length;) {
    let r = t.indexOf("<", n);
    if (r === -1) break;
    if (t.startsWith("<!--", r)) {
      let d = t.indexOf("-->", r + 4);
      n = d === -1 ? t.length : d + 3;
      continue;
    }
    if (t.startsWith("<?", r)) {
      let d = t.indexOf("?>", r + 2);
      n = d === -1 ? t.length : d + 2;
      continue;
    }
    if (t[r + 1] === "/") {
      n = r + 2;
      continue;
    }
    let i = t.slice(r + 1).match(/^([A-Za-z_][\w:.-]*)/);
    if (!i) {
      n = r + 1;
      continue;
    }
    let o = i[1];
    if (!RT(t, r + 1 + o.length)) {
      n = r + 1 + o.length;
      continue;
    }
    let s = xT(t, r + 1);
    if (s === -1) break;
    let a = t.slice(r + 1 + o.length, s);
    if (ET(a)) {
      (e.push({
        attributesSource: bw(a),
        end: s + 1,
        innerXml: null,
        selfClosing: !0,
        source: t.slice(r, s + 1),
        start: r,
        tagName: o,
      }),
        (n = s + 1));
      continue;
    }
    let u = `</${o}>`,
      c = t.indexOf(u, s + 1);
    if (c === -1) break;
    (e.push({
      attributesSource: bw(a),
      end: c + u.length,
      innerXml: t.slice(s + 1, c),
      selfClosing: !1,
      source: t.slice(r, c + u.length),
      start: r,
      tagName: o,
    }),
      (n = c + u.length));
  }
  return e;
}
function xT(t, e) {
  let n = null;
  for (let r = e; r < t.length; r += 1) {
    let i = t.charCodeAt(r);
    if (n !== null) {
      i === n && (n = null);
      continue;
    }
    if (i === 34 || i === 39) {
      n = i;
      continue;
    }
    if (i === 62) return r;
  }
  return -1;
}
function bw(t) {
  let e = t.length;
  for (; e > 0 && Eo(t.charCodeAt(e - 1));) e -= 1;
  if (e > 0 && t.charCodeAt(e - 1) === 47)
    for (e -= 1; e > 0 && Eo(t.charCodeAt(e - 1));) e -= 1;
  let n = 0;
  for (; n < e && Eo(t.charCodeAt(n));) n += 1;
  return t.slice(n, e);
}
function RT(t, e) {
  if (e >= t.length) return !0;
  let n = t.charCodeAt(e);
  return n === 47 || n === 62 || Eo(n);
}
function ET(t) {
  let e = t.length - 1;
  for (; e >= 0 && Eo(t.charCodeAt(e));) e -= 1;
  return e >= 0 && t.charCodeAt(e) === 47;
}
function Eo(t) {
  return t === 9 || t === 10 || t === 13 || t === 32;
}
var ww,
  Do = C(() => {
    ue();
    xe();
    fe();
    Je();
    At();
    ww = [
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
  });
function _d(t, e, n, r, i, o, s) {
  let l = $(e.attributesSource).map(([f, m]) =>
      f === "r"
        ? [f, String(Cr(Number(m), o, s))]
        : f === "spans"
          ? [f, UT(m, r, i)]
          : [f, m],
    ),
    u = `<row ${W(l)}>`,
    c = "",
    d = e.innerStart;
  for (let f of e.cells)
    ((c += t.slice(d, f.start)),
      (c += DT(t.slice(f.start, f.end), f, n, r, i, o, s)),
      (d = f.end));
  return ((c += t.slice(d, e.innerEnd)), `${u}${c}</row>`);
}
function Uw(t, e, n, r, i) {
  let o = tl(e.rowNumber, r, i),
    s = $(e.attributesSource)
      .filter(([u]) => u !== "r")
      .map(([u, c]) => [u, c]),
    a = [["r", String(o)], ...s];
  if (e.selfClosing || e.cells.length === 0) return `<row ${W(a)}/>`;
  let l = e.cells.map((u) => TT(t.slice(u.start, u.end), u, n, r, i));
  return `<row ${W(a)}>${l.join("")}</row>`;
}
function Ow(t, e, n, r, i) {
  let o = e.cells
      .filter((c) => !zd(c.columnNumber, r, i))
      .map((c) => ({
        columnNumber: el(c.columnNumber, r, i),
        xml: IT(t.slice(c.start, c.end), c, n, r, i),
      })),
    s = $(e.attributesSource)
      .filter(([c]) => c !== "spans")
      .map(([c, d]) => [c, d]);
  if (o.length === 0) return `<row ${W(s)}/>`;
  let a = [...s],
    l = a.findIndex(([c]) => c === "spans"),
    u = `${o[0].columnNumber}:${o[o.length - 1].columnNumber}`;
  return (
    l === -1 ? a.push(["spans", u]) : (a[l] = ["spans", u]),
    `<row ${W(a)}>${o.map((c) => c.xml).join("")}</row>`
  );
}
function Bw(t, e, n) {
  return mi(t, e, n, 0, 0);
}
function Vw(t, e, n) {
  return mi(t, 0, 0, e, n);
}
function Xw(t, e, n) {
  return hi(t, e, n, 0, 0);
}
function qw(t, e, n) {
  return hi(t, 0, 0, e, n);
}
function mi(t, e, n, r, i) {
  let { startRow: o, endRow: s, startColumn: a, endColumn: l } = ee(t);
  return qe(Cr(o, r, i), fi(a, e, n), Cr(s, r, i), fi(l, e, n));
}
function hi(t, e, n, r, i) {
  let { startRow: o, endRow: s, startColumn: a, endColumn: l } = ee(t),
    u = Ga(a, l, e, n),
    c = Ga(o, s, r, i);
  return !u || !c ? null : qe(c.start, u.start, c.end, u.end);
}
function To(t, e, n, r, i, o) {
  let s = (l) => (o === "shift" ? mi(l, e, n, r, i) : hi(l, e, n, r, i)),
    a = t;
  ((a = yt(a, "autoFilter", (l) => Ha(l, s, e, n, o) ?? "")),
    (a = yt(a, "sortState", (l) => ja(l, s) ?? "")));
  for (let l of PT) a = Fw(a, l, "ref", !1, s);
  for (let l of AT) a = Fw(a, l, "sqref", !0, s);
  for (let [l, u] of NT) a = LT(a, l, u, o, e, n, r, i);
  return (
    (a = WT(a, "dataValidations", "dataValidation", "count")),
    (a = FT(a, "hyperlinks", "hyperlink")),
    a
  );
}
function pi(t, e, n, r, i, o, s = !0) {
  let a = "",
    l = 0,
    u = !1;
  for (; l < t.length;) {
    let c = t[l];
    if (c === '"') {
      if (((a += c), u && t[l + 1] === '"')) {
        ((a += '"'), (l += 2));
        continue;
      }
      ((u = !u), (l += 1));
      continue;
    }
    if (u) {
      ((a += c), (l += 1));
      continue;
    }
    let d = t.slice(l),
      f = d.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      ),
      m = t[l - 1];
    if (f) {
      let [E, D, _, q, R, T, U, X, O, F, B] = f;
      if (!Ja(D, e, s, m) || (U !== void 0 && !xr(U, e))) {
        ((a += E), (l += E.length));
        continue;
      }
      let V = fi(Yt(q), n, r),
        se = fi(Yt(O), n, r),
        Ee = Cr(Number(T), i, o),
        Ye = Cr(Number(B), i, o),
        pt = `${D ?? ""}${_}${Ze(V)}${R}${Ee}`,
        dr = `${U ?? ""}${X}${Ze(se)}${F}${Ye}`;
      ((a += `${pt}:${dr}`), (l += E.length));
      continue;
    }
    let h = d.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!h) {
      ((a += c), (l += 1));
      continue;
    }
    let [p, g, S, b, w, v] = h;
    if (!Ja(g, e, s, m)) {
      ((a += p), (l += p.length));
      continue;
    }
    let x = Yt(b),
      P = fi(x, n, r),
      N = Cr(Number(v), i, o);
    ((a += `${g ?? ""}${S}${Ze(P)}${w}${String(N)}`), (l += p.length));
  }
  return a;
}
function Rr(t, e, n) {
  if (e === 0 && n === 0) return t;
  let r = "",
    i = 0,
    o = !1;
  for (; i < t.length;) {
    let s = t[i];
    if (s === '"') {
      if (((r += s), o && t[i + 1] === '"')) {
        ((r += '"'), (i += 2));
        continue;
      }
      ((o = !o), (i += 1));
      continue;
    }
    if (o) {
      ((r += s), (i += 1));
      continue;
    }
    if (s === "'") {
      let d = BT(t, i);
      if (d) {
        ((r += d), (i += d.length));
        continue;
      }
    }
    let a = t.slice(i),
      l = t[i - 1],
      u = a.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (u && Lw(l)) {
      let [d, f, m, h, p, g, S, b, w, v, x] = u,
        P = qd(f, m, h, p, g, e, n),
        N = qd(S, b, w, v, x, e, n);
      ((r += P === null || N === null ? "#REF!" : `${P}:${N}`),
        (i += d.length));
      continue;
    }
    let c = a.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (c && Lw(l)) {
      let [d, f, m, h, p, g] = c,
        S = qd(f, m, h, p, g, e, n);
      ((r += S ?? "#REF!"), (i += d.length));
      continue;
    }
    ((r += s), (i += 1));
  }
  return r;
}
function gi(t, e, n, r, i, o, s = !0) {
  let a = "",
    l = 0,
    u = !1;
  for (; l < t.length;) {
    let c = t[l];
    if (c === '"') {
      if (((a += c), u && t[l + 1] === '"')) {
        ((a += '"'), (l += 2));
        continue;
      }
      ((u = !u), (l += 1));
      continue;
    }
    if (u) {
      ((a += c), (l += 1));
      continue;
    }
    let d = t.slice(l),
      f = d.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (f) {
      let [N, E, D, _, q, R, T, U, X, O, F] = f,
        B = t[l - 1];
      if (!Ja(E, e, s, B) || (T !== void 0 && !xr(T, e))) {
        ((a += N), (l += N.length));
        continue;
      }
      let V = Ga(Yt(_), Yt(X), n, r),
        se = Ga(Number(R), Number(F), i, o);
      if (!V || !se) a += "#REF!";
      else {
        let Ee = `${E ?? ""}${D}${Ze(V.start)}${q}${se.start}`,
          pt = `${T ?? ""}${U}${Ze(V.end)}${O}${se.end}`;
        a += `${Ee}:${pt}`;
      }
      l += N.length;
      continue;
    }
    let m = d.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!m) {
      ((a += c), (l += 1));
      continue;
    }
    let [h, p, g, S, b, w] = m,
      v = t[l - 1];
    if (!Ja(p, e, s, v)) {
      ((a += h), (l += h.length));
      continue;
    }
    let x = Yt(S),
      P = Number(w);
    (zd(x, n, r) || Kw(P, i, o)
      ? (a += "#REF!")
      : (a += `${p ?? ""}${g}${Ze(el(x, n, r))}${b}${tl(P, i, o)}`),
      (l += h.length));
  }
  return a;
}
function Za(t, e) {
  let n = "",
    r = 0,
    i = !1;
  for (; r < t.length;) {
    let o = t[r];
    if (o === '"') {
      if (((n += o), i && t[r + 1] === '"')) {
        ((n += '"'), (r += 2));
        continue;
      }
      ((i = !i), (r += 1));
      continue;
    }
    if (i) {
      ((n += o), (r += 1));
      continue;
    }
    let s = t.slice(r),
      a = s.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (a) {
      let [d, f, , , , , m] = a;
      (xr(f, e) || xr(m, e) ? (n += "#REF!") : (n += d), (r += d.length));
      continue;
    }
    let l = s.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!l) {
      ((n += o), (r += 1));
      continue;
    }
    let [u, c] = l;
    ((n += xr(c, e) ? "#REF!" : u), (r += u.length));
  }
  return n;
}
function Qa(t, e, n) {
  let r = "",
    i = 0,
    o = !1;
  for (; i < t.length;) {
    let s = t[i];
    if (s === '"') {
      if (((r += s), o && t[i + 1] === '"')) {
        ((r += '"'), (i += 2));
        continue;
      }
      ((o = !o), (i += 1));
      continue;
    }
    if (o) {
      ((r += s), (i += 1));
      continue;
    }
    let a = t.slice(i),
      l = a.match(
        /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+):((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
      );
    if (l) {
      let [S, b, w, v, x, P, N, E, D, _, q] = l,
        R = Xd(b, e, n),
        T = Xd(N, e, n);
      ((r +=
        R === b && T === N
          ? S
          : `${R ?? ""}${w}${v}${x}${P}:${T ?? ""}${E}${D}${_}${q}`),
        (i += S.length));
      continue;
    }
    let u = a.match(
      /^((?:'[^']+'|[A-Za-z_][A-Za-z0-9_.]*)!)?(\$?)([A-Z]+)(\$?)(\d+)/,
    );
    if (!u) {
      ((r += s), (i += 1));
      continue;
    }
    let [c, d, f, m, h, p] = u,
      g = Xd(d, e, n);
    ((r += g === d ? c : `${g ?? ""}${f}${m}${h}${p}`), (i += c.length));
  }
  return r;
}
function DT(t, e, n, r, i, o, s) {
  let l = $(e.attributesSource).map(([m, h]) =>
      m === "r" ? [m, zw(h, r, i, o, s)] : [m, h],
    ),
    u = `<c ${W(l)}`;
  if (!t.includes("</c>")) return `${u}/>`;
  let c = t.indexOf(">") + 1,
    d = t.lastIndexOf("</c>"),
    f = t.slice(c, d);
  return (
    (f = yt(f, "f", (m) => {
      let p = $(m.attributesSource).map(([b, w]) =>
          b === "ref" ? [b, mi(w, r, i, o, s)] : [b, w],
        ),
        g = W(p),
        S = pi(K(m.innerXml ?? ""), n, r, i, o, s);
      return `<f${g ? ` ${g}` : ""}>${z(S)}</f>`;
    })),
    `${u}>${f}</c>`
  );
}
function TT(t, e, n, r, i) {
  let o = $(e.attributesSource).map(([s, a]) => {
    if (s === "r") {
      let { columnNumber: l, rowNumber: u } = be(a);
      return [s, ne(tl(u, r, i), l)];
    }
    return [s, a];
  });
  return _w(t, o, n, 0, 0, r, i);
}
function IT(t, e, n, r, i) {
  let o = $(e.attributesSource).map(([s, a]) => {
    if (s === "r") {
      let { rowNumber: l, columnNumber: u } = be(a);
      return [s, ne(l, el(u, r, i))];
    }
    return [s, a];
  });
  return _w(t, o, n, r, i, 0, 0);
}
function _w(t, e, n, r, i, o, s) {
  let a = `<c ${W(e)}`;
  if (!t.includes("</c>")) return `${a}/>`;
  let l = t.indexOf(">") + 1,
    u = t.lastIndexOf("</c>"),
    c = t.slice(l, u);
  return (
    (c = yt(c, "f", (d) => {
      let m = $(d.attributesSource).map(([g, S]) => {
          if (g === "ref") {
            let b = hi(S, r, i, o, s);
            return b === null ? [g, "#REF!"] : [g, b];
          }
          return [g, S];
        }),
        h = gi(K(d.innerXml ?? ""), n, r, i, o, s),
        p = W(m);
      return `<f${p ? ` ${p}` : ""}>${z(h)}</f>`;
    })),
    `${a}>${c}</c>`
  );
}
function zw(t, e, n, r, i) {
  let { rowNumber: o, columnNumber: s } = be(t);
  return ne(Cr(o, r, i), fi(s, e, n));
}
function fi(t, e, n) {
  return e <= 0 || n <= 0 ? t : t >= e ? t + n : t;
}
function Cr(t, e, n) {
  return e <= 0 || n <= 0 ? t : t >= e ? t + n : t;
}
function el(t, e, n) {
  return e <= 0 || n <= 0 ? t : t > e + n - 1 ? t - n : t;
}
function tl(t, e, n) {
  return e <= 0 || n <= 0 ? t : t > e + n - 1 ? t - n : t;
}
function zd(t, e, n) {
  return e > 0 && t >= e && t <= e + n - 1;
}
function Kw(t, e, n) {
  return e > 0 && t >= e && t <= e + n - 1;
}
function Ga(t, e, n, r) {
  if (n <= 0 || r <= 0) return { start: t, end: e };
  let i = n + r - 1;
  if (e < n) return { start: t, end: e };
  if (t > i) return { start: t - r, end: e - r };
  let o = t < n,
    s = e > i;
  if (!o && !s) return null;
  let a = o ? t : n,
    l = s ? e - r : i >= t ? n - 1 : e;
  return a > l ? null : { start: a, end: l };
}
function Fw(t, e, n, r, i) {
  let o = new RegExp(
    `<${Ae(e)}\\b([^>]*?)(\\/>|>[\\s\\S]*?<\\/${Ae(e)}>)`,
    "g",
  );
  return t.replace(o, (s, a, l) => {
    let u = $(a),
      c = u.findIndex(([b]) => b === n);
    if (c === -1) return s;
    let d = u[c]?.[1] ?? "",
      f = MT(d, r, i);
    if (f === d) return s;
    if (f === null) return "";
    let m = [...u];
    m[c] = [n, f];
    let h = W(m),
      p = h.length > 0 ? `<${e} ${h}` : `<${e}`;
    if (l === "/>") return `${p}/>`;
    let g = `</${e}>`,
      S = l.slice(1, -g.length);
    return `${p}>${S}${g}`;
  });
}
function MT(t, e, n) {
  if (e) {
    let r = t
      .trim()
      .split(/\s+/)
      .filter((i) => i.length > 0)
      .map((i) => n(i))
      .filter((i) => i !== null);
    return r.length > 0 ? r.join(" ") : null;
  }
  return n(t);
}
function WT(t, e, n, r) {
  let i = new RegExp(`<${Ae(e)}\\b([^>]*)>([\\s\\S]*?)<\\/${Ae(e)}>`, "g");
  return t.replace(i, (o, s, a) => {
    let l = a.match(new RegExp(`<${Ae(n)}\\b`, "g")) ?? [];
    if (l.length === 0) return "";
    let u = $(s),
      c = u.findIndex(([m]) => m === r),
      d = [...u];
    c === -1 ? d.push([r, String(l.length)]) : (d[c] = [r, String(l.length)]);
    let f = W(d);
    return `<${e}${f ? ` ${f}` : ""}>${a}</${e}>`;
  });
}
function FT(t, e, n) {
  let r = new RegExp(`<${Ae(e)}\\b([^>]*)>([\\s\\S]*?)<\\/${Ae(e)}>`, "g");
  return t.replace(r, (i, o, s) =>
    new RegExp(`<${Ae(n)}\\b`).test(s) ? i : "",
  );
}
function LT(t, e, n, r, i, o, s, a) {
  let l = new RegExp(
    `<${Ae(e)}\\b([^>]*?)(\\/?>|>[\\s\\S]*?<\\/${Ae(e)}>)`,
    "g",
  );
  return t.replace(l, (u, c, d) => {
    let f = $(c),
      m = f.findIndex(([x]) => x === n);
    if (m === -1) return u;
    let h = f[m]?.[1] ?? "",
      p = r === "shift" ? zw(h, i, o, s, a) : $T(h, i, o, s, a);
    if (p === h) return u;
    let g = [...f];
    p === null ? g.splice(m, 1) : (g[m] = [n, p]);
    let S = W(g),
      b = S.length > 0 ? `<${e} ${S}` : `<${e}`;
    if (d === "/>") return `${b}/>`;
    let w = `</${e}>`,
      v = d.slice(1, -w.length);
    return `${b}>${v}${w}`;
  });
}
function $T(t, e, n, r, i) {
  let { rowNumber: o, columnNumber: s } = be(t);
  return zd(s, e, n) || Kw(o, r, i) ? null : ne(tl(o, r, i), el(s, e, n));
}
function UT(t, e, n) {
  let r = t.match(/^(\d+):(\d+)$/);
  if (!r) return t;
  let i = Number(r[1]),
    o = Number(r[2]);
  return `${i >= e ? i + n : i}:${o >= e ? o + n : o}`;
}
function Ja(t, e, n, r) {
  return t ? xr(t, e) : n && !(r && /[A-Za-z0-9_.]/.test(r));
}
function Lw(t) {
  return !(t && /[A-Za-z0-9_.]/.test(t));
}
function xr(t, e) {
  if (!t) return !1;
  let n = t.slice(0, -1),
    r =
      n.startsWith("'") && n.endsWith("'")
        ? n.slice(1, -1).replaceAll("''", "'")
        : n;
  return $w(r) === $w(e);
}
function Xd(t, e, n) {
  return xr(t, e) ? `${OT(n)}!` : t;
}
function OT(t) {
  return /^[A-Za-z_][A-Za-z0-9_.]*$/.test(t)
    ? t
    : `'${t.replaceAll("'", "''")}'`;
}
function BT(t, e) {
  let n = e + 1;
  for (; n < t.length;) {
    if (t[n] !== "'") {
      n += 1;
      continue;
    }
    if (t[n + 1] === "'") {
      n += 2;
      continue;
    }
    return t[n + 1] === "!" ? t.slice(e, n + 2) : null;
  }
  return null;
}
function qd(t, e, n, r, i, o, s) {
  let a = e === "$" ? Yt(n) : Yt(n) + o,
    l = r === "$" ? Number(i) : Number(i) + s;
  return a < 1 || l < 1 ? null : `${t ?? ""}${e}${Ze(a)}${r}${String(l)}`;
}
function $w(t) {
  return t.toUpperCase();
}
var PT,
  AT,
  NT,
  bi = C(() => {
    ue();
    Do();
    Je();
    At();
    fe();
    ((PT = ["hyperlink"]),
      (AT = [
        "conditionalFormatting",
        "dataValidation",
        "selection",
        "protectedRange",
        "ignoredError",
      ]),
      (NT = [
        ["selection", "activeCell"],
        ["pane", "topLeftCell"],
      ]));
  });
function Kd(t) {
  return t
    ? t.snapshot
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
function Er(t, e) {
  let n = e.indexOf("<sheetData");
  if (n === -1) throw new y("Worksheet is missing <sheetData>");
  let r = e.indexOf(">", n),
    i = e.indexOf("</sheetData>", r + 1);
  if (r === -1 || i === -1) throw new y("Worksheet is missing <sheetData>");
  let o = r + 1,
    s = i,
    a = new Map(),
    l = [],
    u = 0,
    c = !0,
    d = o;
  for (; d < s;) {
    let f = e.indexOf("<row", d);
    if (f === -1 || f >= s) break;
    let m = e.indexOf(">", f + 4);
    if (m === -1 || m >= s) break;
    let h = e.slice(f + 4, m),
      p = Yd(h),
      g = p.selfClosing,
      S = p.attributesSource,
      b = p.rowNumberText,
      w = g ? m + 1 : e.indexOf("</row>", m + 1);
    if (!b || w === -1) {
      d = m + 1;
      continue;
    }
    let v = Number(b),
      x = g ? w : m + 1,
      P = w,
      N = {
        start: f,
        end: g ? w : w + YT.length,
        attributesSource: S,
        selfClosing: g,
        rowNumber: v,
        innerStart: x,
        innerEnd: P,
        cells: [],
        cellsByColumn: [],
        maxColumnNumber: 0,
      };
    if (!g) {
      let E = x,
        D = 0,
        _ = !0;
      for (; E < P;) {
        let q = e.indexOf("<c", E);
        if (q === -1 || q >= P) break;
        let R = e.indexOf(">", q + 2);
        if (R === -1 || R > P) break;
        let T = e.slice(q + 2, R),
          U = Wo(T),
          X = U.selfClosing,
          O = U.attributesSource,
          F = U.addressSource,
          B = X ? R + 1 : e.indexOf(jw, R + 1);
        if (!F || B === -1) {
          E = R + 1;
          continue;
        }
        let V = F.toUpperCase(),
          se = HT(V),
          Ee = X ? B : R + 1,
          Ye = B,
          pt = U.rawType,
          dr = U.styleIdText === void 0 ? null : Number(U.styleIdText),
          An = Mo(t, pt, dr, e, Ee, Ye),
          fr = {
            address: V,
            start: q,
            end: X ? B : B + jw.length,
            attributesSource: O,
            formulaAttributesSource: An.formulaAttributesSource,
            innerStart: Ee,
            innerEnd: Ye,
            rawType: pt,
            snapshot: An.snapshot,
            styleId: dr,
            rowNumber: v,
            columnNumber: se,
          };
        (N.cells.push(fr),
          (N.cellsByColumn[se] = fr),
          se < D && (_ = !1),
          (D = se),
          (E = fr.end));
      }
      _ || N.cells.sort((q, R) => q.columnNumber - R.columnNumber);
    }
    (a.set(v, N), l.push(v), v < u && (c = !1), (u = v), (d = N.end));
  }
  return (
    c || l.sort((f, m) => f - m),
    KT(a, l),
    {
      xml: e,
      rows: a,
      rowNumbers: l,
      usedBounds: Hd(a, l),
      sheetDataInnerStart: o,
      sheetDataInnerEnd: s,
    }
  );
}
function Io(t, e) {
  let { rowNumber: n, columnNumber: r } = jd(e);
  return t.rows.get(n)?.cellsByColumn[r];
}
function VT(t) {
  if (t.length === 0) return { hasUsedCells: !1, maxColumnNumber: 0 };
  let e = -1;
  for (let r = t.length - 1; r >= 0; r -= 1)
    if (Hw(t[r]?.snapshot)) {
      e = r;
      break;
    }
  if (e === -1) {
    let r = t[0]?.columnNumber ?? 0;
    for (let i = 1; i < t.length; i += 1) {
      let o = t[i]?.columnNumber ?? 0;
      if (o > r + 1) break;
      r = o;
    }
    return { hasUsedCells: !1, maxColumnNumber: r };
  }
  let n = t[e]?.columnNumber ?? 0;
  for (let r = e + 1; r < t.length; r += 1) {
    let i = t[r];
    if (!i || Hw(i.snapshot) || i.columnNumber > n + 1) break;
    n = i.columnNumber;
  }
  return { hasUsedCells: !0, maxColumnNumber: n };
}
function Hd(t, e) {
  let n = Number.POSITIVE_INFINITY,
    r = 0,
    i = Number.POSITIVE_INFINITY,
    o = 0,
    s = !1;
  for (let a of e) {
    let l = t.get(a);
    if (!l) continue;
    let u = VT(l.cells);
    ((l.maxColumnNumber = u.maxColumnNumber),
      l.maxColumnNumber > 0 &&
        ((i = Math.min(i, l.cells[0]?.columnNumber ?? l.maxColumnNumber)),
        (o = Math.max(o, l.maxColumnNumber))),
      u.hasUsedCells && ((s = !0), (n = Math.min(n, a)), (r = Math.max(r, a))));
  }
  return s ? { minRow: n, maxRow: r, minColumn: i, maxColumn: o } : null;
}
function Hw(t) {
  return t !== void 0 && (t.type === "formula" || t.value !== null);
}
function jd(t) {
  let e = 0,
    n = 0,
    r = 0;
  for (; r < t.length;) {
    let i = t.charCodeAt(r);
    if (i === 36) {
      r += 1;
      continue;
    }
    if ((i >= 97 && i <= 122 && (i -= 32), i < 65 || i > 90)) break;
    ((e = e * 26 + (i - 64)), (r += 1));
  }
  for (; r < t.length;) {
    let i = t.charCodeAt(r);
    if (i === 36) {
      r += 1;
      continue;
    }
    if (i < 48 || i > 57) throw new y(`Invalid cell address: ${t}`);
    ((n = n * 10 + (i - 48)), (r += 1));
  }
  if (e === 0 || n === 0) throw new y(`Invalid cell address: ${t}`);
  return { rowNumber: n, columnNumber: e };
}
function XT(t, e, n, r, i) {
  if (e === "inlineStr") return r ?? "";
  if (e === "str") return n !== void 0 ? K(n) : i ? "" : null;
  if (e === "s") {
    let s = n;
    return s ? t.getSharedString(Number(s)) : null;
  }
  if (e === "b") return n === "1";
  if (e === "e") return n === void 0 ? null : K(n);
  if (n === void 0) return null;
  let o = Number(n);
  return Number.isFinite(o) ? o : K(n);
}
function Mo(t, e, n, r, i, o) {
  let {
      formulaAttributesSource: s,
      formulaSource: a,
      hasSelfClosingValue: l,
      valueSource: u,
    } = zT(r, i, o),
    c = e === "inlineStr" ? Ld(r.slice(i, o)) : null,
    d = a === null ? null : K(a),
    f = XT(t, e, u, c, l),
    m = qT(e, u);
  return d !== null
    ? {
        formulaAttributesSource: s,
        snapshot: {
          exists: !0,
          error: m,
          formula: d,
          rawType: e,
          styleId: n,
          type: "formula",
          value: f,
        },
      }
    : {
        formulaAttributesSource: s,
        snapshot: {
          exists: !0,
          error: m,
          formula: null,
          rawType: e,
          styleId: n,
          type:
            m !== null
              ? "error"
              : f === null
                ? "blank"
                : typeof f == "string"
                  ? "string"
                  : typeof f == "number"
                    ? "number"
                    : "boolean",
          value: f,
        },
      };
}
function qT(t, e) {
  if (t !== "e" || e === void 0) return null;
  let n = K(e);
  return { code: GT[n] ?? null, text: n };
}
function Yd(t) {
  let e = Jd(t),
    n = Gd(t);
  return { attributesSource: n, rowNumberText: _T(n, "r"), selfClosing: e };
}
function Wo(t) {
  let e = Jd(t),
    n = Gd(t),
    r,
    i = null,
    o,
    s = 0;
  for (; s < n.length;) {
    for (; s < n.length && kt(n.charCodeAt(s));) s += 1;
    let a = s;
    for (; s < n.length;) {
      let m = n.charCodeAt(s);
      if (m === 61 || kt(m)) break;
      s += 1;
    }
    if (s <= a) break;
    let l = n.slice(a, s);
    for (; s < n.length && kt(n.charCodeAt(s));) s += 1;
    if (n.charCodeAt(s) !== 61) {
      for (; s < n.length && !kt(n.charCodeAt(s));) s += 1;
      continue;
    }
    for (s += 1; s < n.length && kt(n.charCodeAt(s));) s += 1;
    let u = n.charCodeAt(s);
    if (u !== 34 && u !== 39) continue;
    let c = s + 1,
      d = n.indexOf(String.fromCharCode(u), c);
    if (d === -1) break;
    let f = n.slice(c, d);
    (l === "r" ? (r = f) : l === "t" ? (i = f) : l === "s" && (o = f),
      (s = d + 1));
  }
  return {
    addressSource: r,
    attributesSource: n,
    rawType: i,
    selfClosing: e,
    styleIdText: o,
  };
}
function Gd(t) {
  let e = t.length;
  for (; e > 0 && kt(t.charCodeAt(e - 1));) e -= 1;
  for (
    t.charCodeAt(e - 1) === 47 && (e -= 1);
    e > 0 && kt(t.charCodeAt(e - 1));
  )
    e -= 1;
  let n = 0;
  for (; n < e && kt(t.charCodeAt(n));) n += 1;
  return t.slice(n, e);
}
function Jd(t) {
  let e = t.length - 1;
  for (; e >= 0 && kt(t.charCodeAt(e));) e -= 1;
  return e >= 0 && t.charCodeAt(e) === 47;
}
function _T(t, e) {
  let n = e,
    r = 0;
  for (; r < t.length;) {
    let i = t.indexOf(n, r);
    if (i === -1) return;
    let o = i === 0 ? 32 : t.charCodeAt(i - 1);
    if (jT(o)) {
      let s = i + n.length;
      for (; s < t.length && kt(t.charCodeAt(s));) s += 1;
      if (t.charCodeAt(s) !== 61) {
        r = i + n.length;
        continue;
      }
      for (s += 1; s < t.length && kt(t.charCodeAt(s));) s += 1;
      let a = t.charCodeAt(s);
      if (a !== 34 && a !== 39) {
        r = i + n.length;
        continue;
      }
      let l = s + 1,
        u = t.indexOf(String.fromCharCode(a), l);
      return u === -1 ? void 0 : t.slice(l, u);
    }
    r = i + n.length;
  }
}
function zT(t, e, n) {
  let r = "",
    i = null,
    o,
    s = !1,
    a = e;
  for (; a < n;) {
    let l = t.indexOf("<", a);
    if (l === -1 || l >= n) break;
    let u = t.charCodeAt(l + 1);
    if (u === 47 || u === 33 || u === 63) {
      a = l + 1;
      continue;
    }
    let c = t.indexOf(">", l + 1);
    if (c === -1 || c >= n) break;
    let d = l + 1,
      f = d;
    for (; f < c;) {
      let h = t.charCodeAt(f);
      if (h === 47 || h === 62 || kt(h)) break;
      f += 1;
    }
    let m = t.slice(d, f);
    if (m === "f" || m === "v") {
      let h = Jd(t.slice(f, c));
      if ((m === "f" && (r = Gd(t.slice(f, c))), m === "v" && h)) s = !0;
      else if (!h) {
        let p = `</${m}>`,
          g = t.indexOf(p, c + 1);
        if (g !== -1 && g < n) {
          let S = t.slice(c + 1, g);
          (m === "f" ? (i = S) : (o = S), (a = g + p.length));
          continue;
        }
      }
    }
    a = c + 1;
  }
  return {
    formulaAttributesSource: r,
    formulaSource: i,
    hasSelfClosingValue: s,
    valueSource: o,
  };
}
function KT(t, e) {
  let n = new Map(),
    r = [];
  for (let i of e) {
    let o = t.get(i);
    if (o)
      for (let s of o.cells) {
        if (s.formulaAttributesSource.length === 0) continue;
        let a = new Map($(s.formulaAttributesSource));
        if (a.get("t") !== "shared") continue;
        let l = a.get("si");
        if (l) {
          if (
            a.has("ref") ||
            (s.snapshot.formula !== null && s.snapshot.formula.length > 0)
          ) {
            s.snapshot.formula !== null &&
              s.snapshot.formula.length > 0 &&
              n.set(l, {
                columnNumber: s.columnNumber,
                formula: s.snapshot.formula,
                rowNumber: s.rowNumber,
              });
            continue;
          }
          r.push({ cell: s, sharedIndex: l });
        }
      }
  }
  for (let { cell: i, sharedIndex: o } of r) {
    let s = n.get(o);
    if (!s) continue;
    let a = i.snapshot,
      l = i.columnNumber - s.columnNumber,
      u = i.rowNumber - s.rowNumber,
      c;
    ((a.type = "formula"),
      Object.defineProperty(a, "formula", {
        configurable: !0,
        enumerable: !0,
        get() {
          return (
            c === void 0 && (c = Rr(s.formula, l, u)),
            Object.getOwnPropertyDescriptor(a, "formula")?.configurable &&
              Object.defineProperty(a, "formula", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: c,
              }),
            c
          );
        },
        set(d) {
          if (Object.isFrozen(a))
            throw new TypeError(
              "Cannot assign formula on a frozen cell snapshot",
            );
          ((c = d),
            Object.getOwnPropertyDescriptor(a, "formula")?.configurable &&
              Object.defineProperty(a, "formula", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: d,
              }));
        },
      }));
  }
}
function HT(t) {
  let e = 0,
    n = 0;
  for (; n < t.length;) {
    let r = t.charCodeAt(n);
    if (r === 36) {
      n += 1;
      continue;
    }
    if ((r >= 97 && r <= 122 && (r -= 32), r < 65 || r > 90)) break;
    ((e = e * 26 + (r - 64)), (n += 1));
  }
  if (e === 0) throw new y(`Invalid cell address: ${t}`);
  return e;
}
function kt(t) {
  return t === 9 || t === 10 || t === 13 || t === 32;
}
function jT(t) {
  return t === 47 || kt(t);
}
var YT,
  jw,
  GT,
  Fo = C(() => {
    ue();
    Ba();
    bi();
    fe();
    ((YT = "</row>"),
      (jw = "</c>"),
      (GT = {
        "#NULL!": 0,
        "#DIV/0!": 7,
        "#VALUE!": 15,
        "#REF!": 23,
        "#NAME?": 29,
        "#NUM!": 36,
        "#N/A": 42,
        "#GETTING_DATA": 43,
      }));
  });
function be(t) {
  return jd(t);
}
function Yt(t) {
  let e = 0;
  for (let n of t.toUpperCase()) e = e * 26 + (n.charCodeAt(0) - 64);
  return e;
}
function Qe(t) {
  if (typeof t == "number") return (Gw(t), t);
  if (!/^[A-Z]+$/i.test(t)) throw new y(`Invalid column label: ${t}`);
  return Yt(t.toUpperCase());
}
function JT(t) {
  if (!/^[A-Z]+[1-9]\d*$/i.test(t)) throw new y(`Invalid cell address: ${t}`);
}
function re(t) {
  return (JT(t), t.toUpperCase());
}
function J(t) {
  let { startRow: e, endRow: n, startColumn: r, endColumn: i } = ee(t);
  return qe(e, r, n, i);
}
function et(t) {
  let e = t
    .trim()
    .split(/\s+/)
    .filter((n) => n.length > 0)
    .map((n) => J(n));
  if (e.length === 0) throw new y(`Invalid sqref: ${t}`);
  return e.join(" ");
}
function ee(t) {
  let e = t.toUpperCase(),
    [n, r = e] = e.split(":");
  if (!n || !r) throw new y(`Invalid range reference: ${t}`);
  let i = be(n),
    o = be(r);
  return {
    startRow: Math.min(i.rowNumber, o.rowNumber),
    endRow: Math.max(i.rowNumber, o.rowNumber),
    startColumn: Math.min(i.columnNumber, o.columnNumber),
    endColumn: Math.max(i.columnNumber, o.columnNumber),
  };
}
function ne(t, e) {
  return `${Ze(e)}${t}`;
}
function qe(t, e, n, r) {
  let i = ne(t, e),
    o = ne(n, r);
  return i === o ? i : `${i}:${o}`;
}
function Ze(t) {
  Gw(t);
  let e = t,
    n = "";
  for (; e > 0;) {
    let r = (e - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (e = Math.floor((e - 1) / 26)));
  }
  return n;
}
function ln(t, e) {
  let n = be(t),
    r = be(e);
  return n.rowNumber - r.rowNumber || n.columnNumber - r.columnNumber;
}
function Yw(t, e) {
  let n = ee(t),
    r = ee(e);
  return (
    n.startRow - r.startRow ||
    n.startColumn - r.startColumn ||
    n.endRow - r.endRow ||
    n.endColumn - r.endColumn
  );
}
function Gw(t) {
  if (!Number.isInteger(t) || t < 1) throw new y(`Invalid column number: ${t}`);
}
var Je = C(() => {
  ue();
  Fo();
});
function rl() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData></sheetData></worksheet>`;
}
function Zw(t, e, n) {
  let r = t.startsWith("#") ? "#" : "",
    i = r ? t.slice(1) : t,
    o = i.indexOf("!");
  if (o === -1) return t;
  let s = i.slice(0, o),
    a =
      s.startsWith("'") && s.endsWith("'")
        ? s.slice(1, -1).replaceAll("''", "'")
        : s;
  return Jw(a) !== Jw(e) ? t : `${r}${il(n)}${i.slice(o)}`;
}
function Qw(t, e) {
  for (let n of L(t, "Relationship"))
    if (k(n, "Id") === e) return nl(t, n.source, "");
  return t;
}
function eS(t, e) {
  for (let n of L(t, "Override"))
    if (k(n, "PartName") === `/${e}`) return nl(t, n.source, "");
  return t;
}
function tS(t, e) {
  let n = A(t, "HeadingPairs") !== null,
    r = A(t, "TitlesOfParts") !== null;
  if (!n && !r) return t;
  let i = t;
  if (n) {
    let o = `<HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>${e.length}</vt:i4></vt:variant></vt:vector></HeadingPairs>`,
      s = A(i, "HeadingPairs");
    s && (i = nl(i, s.source, o));
  }
  if (r) {
    let o =
        `<TitlesOfParts><vt:vector size="${e.length}" baseType="lpstr">` +
        e.map((a) => `<vt:lpstr>${z(a)}</vt:lpstr>`).join("") +
        "</vt:vector></TitlesOfParts>",
      s = A(i, "TitlesOfParts");
    s && (i = nl(i, s.source, o));
  }
  return i;
}
function il(t) {
  return /^[A-Za-z_][A-Za-z0-9_.]*$/.test(t)
    ? t
    : `'${t.replaceAll("'", "''")}'`;
}
function nl(t, e, n) {
  let r = t.indexOf(e);
  if (r === -1) throw new y("XML tag source not found");
  return t.slice(0, r) + n + t.slice(r + e.length);
}
function Jw(t) {
  return t.toUpperCase();
}
var Lo = C(() => {
  ue();
  xe();
  fe();
});
function ol(t, e, n) {
  return t.slice(0, e.start) + n + t.slice(e.end);
}
function Zd(t, e, n) {
  let r = L(t, e);
  if (r.length === 0) return t;
  let i = "",
    o = 0;
  for (let s of r) ((i += t.slice(o, s.start)), (i += n(s)), (o = s.end));
  return ((i += t.slice(o)), i);
}
var sl = C(() => {
  xe();
});
function Pr(t) {
  return t.toUpperCase();
}
function nS(t, e) {
  return Pr(t) === Pr(e);
}
function Ar(t, e) {
  let n = Pr(e);
  return t.findIndex((r) => Pr(r.name) === n);
}
function Nr(t, e) {
  let n = wi(t, e);
  if (!n) throw new y(`Sheet not found: ${e}`);
  return n;
}
function wi(t, e) {
  let n = Ar(t, e);
  return n === -1 ? null : (t[n] ?? null);
}
function Qd(t, e) {
  if (e === null) return null;
  let n = Ar(t, e);
  if (n === -1) throw new y(`Sheet not found: ${e}`);
  return n;
}
function rS(t, e, n) {
  return e.filter((r) => n(t, r.relationshipId) === "visible").length;
}
function iS(t, e) {
  let n = !1,
    r = Zd(t, "f", (i) => {
      let o = K(i.innerXml ?? ""),
        s = e(o);
      if (s === o) return i.source;
      n = !0;
      let a = W($(i.attributesSource));
      return `<f${a ? ` ${a}` : ""}>${z(s)}</f>`;
    });
  return { changed: n, sheetXml: r };
}
function oS(t, e, n) {
  let r = !1,
    i = Zd(t, "hyperlink", (o) => {
      let s = $(o.attributesSource),
        a = s.findIndex(([f]) => f === "location");
      if (a === -1) return o.source;
      let l = s[a]?.[1] ?? "",
        u = Zw(l, e, n);
      if (u === l) return o.source;
      r = !0;
      let c = [...s];
      c[a] = ["location", u];
      let d = W(c);
      return `<hyperlink${d ? ` ${d}` : ""}/>`;
    });
  return { changed: r, sheetXml: i };
}
var ef = C(() => {
  ue();
  Lo();
  sl();
  fe();
});
function mS(t, e, n) {
  let r = re(n),
    i = e.readCellSnapshot(r);
  if (i.formula === null) return i;
  let o = of(t);
  return (
    o.evaluateFormulaCell(e.name, r),
    rf(t, o.getFormulaResults()),
    e.readCellSnapshot(r)
  );
}
function hS(t, e) {
  let n = of(t);
  for (let r of n.listFormulaAddresses(e.name))
    n.evaluateFormulaCell(e.name, r);
  return rf(t, n.getFormulaResults(), new Set([e.name]));
}
function pS(t) {
  let e = of(t),
    n = new Set(t.getSheetNames());
  for (let r of n)
    for (let i of e.listFormulaAddresses(r)) e.evaluateFormulaCell(r, i);
  return rf(t, e.getFormulaResults(), n);
}
function rf(t, e, n) {
  let r = 0;
  return (
    t.batch((i) => {
      for (let [o, s] of e) {
        let { address: a, sheetName: l } = dS(o),
          u = i.getSheet(l),
          c = u.readCellSnapshot(a);
        o0(c, s) &&
          ((r += 1), u.applyRecalculatedFormulaValue(a, s.value, s.error));
      }
    }),
    {
      cells: e.size,
      sheets:
        n?.size ?? new Set([...e.keys()].map((i) => dS(i).sheetName)).size,
      updated: r,
    }
  );
}
function al(t, e) {
  let n = [];
  for (let r of t.flatMap(gS)) {
    if (r.value === null) {
      e.includeBlankAsZero && n.push(0);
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
    let i = r.value.trim();
    if (i.length === 0) {
      e.includeBlankAsZero && n.push(0);
      continue;
    }
    let o = Number(i);
    if (Number.isFinite(o)) {
      n.push(o);
      continue;
    }
    if (!e.ignoreText) return _e("#VALUE!");
  }
  return n;
}
function QT(t, e, n, r) {
  let i = be(n),
    o = be(r),
    s = ee(
      `${ne(i.rowNumber, i.columnNumber)}:${ne(o.rowNumber, o.columnNumber)}`,
    ),
    a = s.endColumn - s.startColumn + 1,
    l = s.endRow - s.startRow + 1,
    u = [];
  for (let c = s.startRow; c <= s.endRow; c += 1)
    for (let d = s.startColumn; d <= s.endColumn; d += 1)
      u.push(t.evaluateFormulaCell(e, ne(c, d)));
  return SS(u, a, l);
}
function of(t) {
  for (let e of t.getSheets()) e.finalizeBatchWrite();
  return new nf(t);
}
function ut(t) {
  return t.kind === "scalar"
    ? t.value
    : t.values.length === 1
      ? t.values[0]
      : _e("#VALUE!");
}
function e0(t, e, n) {
  if (e.error !== null) return e;
  if (n.error !== null) return n;
  if (t === "&") return { error: null, value: Si(e) + Si(n) };
  if (
    t === "=" ||
    t === "<>" ||
    t === "<" ||
    t === ">" ||
    t === "<=" ||
    t === ">="
  ) {
    let o = bS(e, n);
    return {
      error: null,
      value:
        t === "="
          ? o === 0
          : t === "<>"
            ? o !== 0
            : t === "<"
              ? o < 0
              : t === ">"
                ? o > 0
                : t === "<="
                  ? o <= 0
                  : o >= 0,
    };
  }
  let r = Dr(e);
  if (r.error !== null) return r;
  let i = Dr(n);
  if (i.error !== null) return i;
  switch (t) {
    case "+":
      return { error: null, value: r.value + i.value };
    case "-":
      return { error: null, value: r.value - i.value };
    case "*":
      return { error: null, value: r.value * i.value };
    case "/":
      return i.value === 0
        ? _e("#DIV/0!")
        : { error: null, value: r.value / i.value };
    case "^":
      return { error: null, value: r.value ** i.value };
    default:
      throw new y(`Unsupported binary operator: ${t}`);
  }
}
function t0(t, e) {
  if (e.error !== null) return e;
  let n = Dr(e);
  return n.error !== null
    ? n
    : { error: null, value: t === "-" ? -n.value : n.value };
}
function gS(t) {
  return t.kind === "range" ? t.values : [t.value];
}
function sS(t) {
  return t.kind === "range" ? t : SS([t.value], 1, 1);
}
function n0(t) {
  return t.width === 1 || t.height === 1 ? t.values : null;
}
function r0(t, e) {
  let n = [];
  for (let r = 0; r < t.height; r += 1) n.push(wS(t, r, e));
  return n;
}
function aS(t, e, n) {
  let r = -1,
    i;
  for (let [o, s] of t.entries()) {
    if (s.error !== null) continue;
    let a = ll(s, e);
    (n > 0 && a > 0) ||
      (n < 0 && a < 0) ||
      ((i === void 0 || (n > 0 && ll(s, i) >= 0) || (n < 0 && ll(s, i) <= 0)) &&
        ((r = o), (i = s)));
  }
  return r;
}
function lS(t, e) {
  for (let [n, r] of t.entries())
    if (r.error === null && ll(r, e) === 0) return n;
  return -1;
}
function i0(t) {
  return /^\$?[A-Z]+\$?\d+$/i.test(t);
}
function o0(t, e) {
  let n = e.error?.text ?? null;
  return (t.error?.text ?? null) !== n ? !0 : t.value !== e.value;
}
function _e(t) {
  return { error: { code: fS[t] ?? null, text: t }, value: t };
}
function s0(t, e) {
  return `${t}::${re(e)}`;
}
function uS(t) {
  return re(t.replaceAll("$", ""));
}
function cS(t) {
  return t.error !== null
    ? { error: t.error, value: t.error.text }
    : { error: null, value: t.value };
}
function Y(t) {
  return { kind: "scalar", value: t };
}
function bS(t, e) {
  if (t.value === null && e.value === null) return 0;
  let n = Dr(t, !0),
    r = Dr(e, !0);
  return n.error === null && r.error === null
    ? n.value - r.value
    : d0(Si(t), Si(e));
}
function ll(t, e) {
  return bS(t, e);
}
function dS(t) {
  let e = t.indexOf("::");
  return { address: t.slice(e + 2), sheetName: t.slice(0, e) };
}
function Si(t) {
  return t.error !== null
    ? t.error.text
    : t.value === null
      ? ""
      : typeof t.value == "boolean"
        ? t.value
          ? "TRUE"
          : "FALSE"
        : String(t.value);
}
function $o(t) {
  if (t.value === null) return !1;
  if (typeof t.value == "boolean") return t.value;
  if (typeof t.value == "number") return t.value !== 0;
  let e = t.value.trim().toUpperCase();
  if (e === "TRUE") return !0;
  if (e === "FALSE" || e.length === 0) return !1;
  let n = Number(e);
  return Number.isFinite(n) ? n !== 0 : !0;
}
function a0(t) {
  return t.find((e) => e.error !== null) ?? null;
}
function wS(t, e, n) {
  return t.values[e * t.width + n];
}
function SS(t, e, n) {
  return { height: n, kind: "range", values: t, width: e };
}
function l0(t, e) {
  if (t.error !== null) return t;
  let n = Dr(t);
  if (
    n.error !== null ||
    typeof n.value != "number" ||
    !Number.isFinite(n.value)
  )
    return _e("#VALUE!");
  let r = Math.trunc(n.value);
  return r < 1 ? _e("#VALUE!") : r > e ? _e("#REF!") : r;
}
function u0(t) {
  if (t === null) return 1;
  if (t.error !== null) return t;
  let e = Dr(t);
  return e.error !== null ||
    typeof e.value != "number" ||
    !Number.isFinite(e.value)
    ? _e("#VALUE!")
    : e.value === 0
      ? 0
      : e.value > 0
        ? 1
        : -1;
}
function c0(t) {
  return t === null ? !0 : t.error !== null ? t : $o(t);
}
function d0(t, e) {
  let n = t.toUpperCase(),
    r = e.toUpperCase();
  return n < r ? -1 : n > r ? 1 : 0;
}
function Dr(t, e = !1) {
  if (t.error !== null) return t;
  if (t.value === null) return { error: null, value: 0 };
  if (typeof t.value == "number") return t;
  if (typeof t.value == "boolean")
    return { error: null, value: t.value ? 1 : 0 };
  let n = t.value.trim();
  if (n.length === 0) return { error: null, value: 0 };
  let r = Number(n);
  return Number.isFinite(r)
    ? { error: null, value: r }
    : e
      ? { error: _e("#VALUE!").error, value: null }
      : _e("#VALUE!");
}
function f0(t) {
  let e = [],
    n = 0;
  for (; n < t.length;) {
    let r = t[n];
    if (/\s/.test(r)) {
      n += 1;
      continue;
    }
    if (r === '"') {
      let a = "";
      for (n += 1; n < t.length;) {
        let l = t[n];
        if (l === '"') {
          if (t[n + 1] === '"') {
            ((a += '"'), (n += 2));
            continue;
          }
          n += 1;
          break;
        }
        ((a += l), (n += 1));
      }
      e.push({ type: "string", value: a });
      continue;
    }
    if (r === "'") {
      let a = "";
      for (n += 1; n < t.length;) {
        let l = t[n];
        if (l === "'") {
          if (t[n + 1] === "'") {
            ((a += "'"), (n += 2));
            continue;
          }
          n += 1;
          break;
        }
        ((a += l), (n += 1));
      }
      e.push({ type: "quoted_identifier", value: a });
      continue;
    }
    let i = ZT.find((a) => t.slice(n, n + a.length).toUpperCase() === a);
    if (i) {
      (e.push({ type: "error", value: i }), (n += i.length));
      continue;
    }
    let o = t.slice(n, n + 2);
    if (o === "<=" || o === ">=" || o === "<>") {
      (e.push({ type: "operator", value: o }), (n += 2));
      continue;
    }
    if ("=<>+-*/^&".includes(r)) {
      (e.push({ type: "operator", value: r }), (n += 1));
      continue;
    }
    if (r === "(") {
      (e.push({ type: "lparen", value: r }), (n += 1));
      continue;
    }
    if (r === ")") {
      (e.push({ type: "rparen", value: r }), (n += 1));
      continue;
    }
    if (r === ",") {
      (e.push({ type: "comma", value: r }), (n += 1));
      continue;
    }
    if (r === ":") {
      (e.push({ type: "colon", value: r }), (n += 1));
      continue;
    }
    if (r === "!") {
      (e.push({ type: "bang", value: r }), (n += 1));
      continue;
    }
    if (/\d/.test(r) || (r === "." && /\d/.test(t[n + 1] ?? ""))) {
      let a = n + 1;
      for (; a < t.length && /[\d.]/.test(t[a]);) a += 1;
      if (/[Ee]/.test(t[a] ?? "")) {
        let l = a + 1;
        for (
          /[+-]/.test(t[l] ?? "") && (l += 1);
          l < t.length && /\d/.test(t[l]);
        )
          l += 1;
        a = l;
      }
      (e.push({ type: "number", value: t.slice(n, a) }), (n = a));
      continue;
    }
    let s = n + 1;
    for (; s < t.length && !/[\s()+\-*/^&,<>:=!]/.test(t[s]);) s += 1;
    (e.push({ type: "identifier", value: t.slice(n, s) }), (n = s));
  }
  return (e.push({ type: "eof", value: "" }), e);
}
var fS,
  ZT,
  tf,
  nf,
  sf = C(() => {
    ue();
    Je();
    Fo();
    ef();
    ((fS = {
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
    }),
      (ZT = Object.keys(fS).sort((t, e) => e.length - t.length)),
      (tf = class {
        index = 0;
        tokens;
        constructor(e) {
          this.tokens = f0(e);
        }
        parse() {
          let e = this.parseComparison();
          return (this.expect("eof"), e);
        }
        parseComparison() {
          let e = this.parseConcat();
          for (; this.matchOperator("=", "<>", "<", ">", "<=", ">=");) {
            let n = this.previous().value,
              r = this.parseConcat();
            e = { kind: "binary", left: e, operator: n, right: r };
          }
          return e;
        }
        parseConcat() {
          let e = this.parseAdditive();
          for (; this.matchOperator("&");) {
            let n = this.previous().value,
              r = this.parseAdditive();
            e = { kind: "binary", left: e, operator: n, right: r };
          }
          return e;
        }
        parseAdditive() {
          let e = this.parseMultiplicative();
          for (; this.matchOperator("+", "-");) {
            let n = this.previous().value,
              r = this.parseMultiplicative();
            e = { kind: "binary", left: e, operator: n, right: r };
          }
          return e;
        }
        parseMultiplicative() {
          let e = this.parsePower();
          for (; this.matchOperator("*", "/");) {
            let n = this.previous().value,
              r = this.parsePower();
            e = { kind: "binary", left: e, operator: n, right: r };
          }
          return e;
        }
        parsePower() {
          let e = this.parseUnary();
          for (; this.matchOperator("^");) {
            let n = this.previous().value,
              r = this.parseUnary();
            e = { kind: "binary", left: e, operator: n, right: r };
          }
          return e;
        }
        parseUnary() {
          if (this.matchOperator("+", "-")) {
            let e = this.previous().value;
            return { kind: "unary", operand: this.parseUnary(), operator: e };
          }
          return this.parsePrimary();
        }
        parsePrimary() {
          let e = this.peek();
          if (this.match("number"))
            return { kind: "number", value: Number(e.value) };
          if (this.match("string")) return { kind: "string", value: e.value };
          if (this.match("error")) return { kind: "error", errorText: e.value };
          if (this.match("lparen")) {
            let o = this.parseComparison();
            return (this.expect("rparen"), o);
          }
          let n = null;
          (e.type === "identifier" || e.type === "quoted_identifier") &&
            this.peek(1).type === "bang" &&
            ((n = e.value), this.advance(), this.advance());
          let r = this.peek();
          if (r.type !== "identifier")
            throw new y(`Unsupported formula token: ${r.value || r.type}`);
          if (n === null && this.peek(1).type === "lparen") {
            let o = r.value;
            (this.advance(), this.expect("lparen"));
            let s = [];
            if (!this.check("rparen"))
              do s.push(this.parseComparison());
              while (this.match("comma"));
            return (
              this.expect("rparen"),
              { kind: "function", arguments: s, name: o }
            );
          }
          let i = r.value;
          if ((this.advance(), n !== null || i0(i))) {
            let o = uS(i);
            if (this.match("colon")) {
              let s = this.expect("identifier");
              return {
                kind: "range",
                endAddress: uS(s.value),
                sheetName: n,
                startAddress: o,
              };
            }
            return { kind: "reference", address: o, sheetName: n };
          }
          return i.toUpperCase() === "TRUE"
            ? { kind: "boolean", value: !0 }
            : i.toUpperCase() === "FALSE"
              ? { kind: "boolean", value: !1 }
              : { kind: "name", name: i };
        }
        check(e) {
          return this.peek().type === e;
        }
        expect(e) {
          let n = this.peek();
          if (n.type !== e)
            throw new y(
              `Expected ${e} in formula, received ${n.value || n.type}`,
            );
          return ((this.index += 1), n);
        }
        match(e) {
          return this.check(e) ? ((this.index += 1), !0) : !1;
        }
        matchOperator(...e) {
          let n = this.peek();
          return n.type !== "operator" || !e.includes(n.value)
            ? !1
            : ((this.index += 1), !0);
        }
        peek(e = 0) {
          return (
            this.tokens[this.index + e] ?? this.tokens[this.tokens.length - 1]
          );
        }
        previous() {
          return this.tokens[this.index - 1];
        }
        advance() {
          let e = this.peek();
          return ((this.index += 1), e);
        }
      }),
      (nf = class {
        workbook;
        astCache = new Map();
        formulaCellCaches = new Map();
        formulaResults = new Map();
        nameResults = new Map();
        activeKeys = [];
        sheets = new Map();
        constructor(e) {
          this.workbook = e;
          for (let n of e.getSheets()) this.sheets.set(Pr(n.name), n);
        }
        evaluateFormulaCell(e, n) {
          let r = this.resolveSheetName(e),
            i = s0(r, n),
            o = this.formulaResults.get(i);
          if (o) return o;
          let s = this.getFormulaCellDefinition(r, n);
          if (!s) return cS(this.requireSheet(r).readCellSnapshot(n));
          if (s.formulaAttributesSource.length > 0)
            throw new y(
              `Unsupported formula shape at ${s.sheetName}!${s.address}: <f ${s.formulaAttributesSource}>`,
            );
          this.enterStack(
            i,
            `Circular formula reference: ${s.sheetName}!${s.address}`,
          );
          try {
            let a = this.evaluateExpression(s.formula, s.sheetName),
              l = ut(a);
            return (this.formulaResults.set(i, l), l);
          } finally {
            this.leaveStack(i);
          }
        }
        evaluateExpression(e, n) {
          let r = this.resolveSheetName(n),
            i = e.startsWith("=") ? e.slice(1) : e,
            o = this.getParsedAst(i);
          return this.evaluateNode(o, r);
        }
        getFormulaResults() {
          return this.formulaResults;
        }
        listFormulaAddresses(e) {
          return [
            ...this.getFormulaCellsForSheet(this.resolveSheetName(e)).keys(),
          ];
        }
        enterStack(e, n) {
          if (this.activeKeys.includes(e)) throw new y(n);
          this.activeKeys.push(e);
        }
        evaluateFunction(e, n) {
          let r = e.name.toUpperCase();
          switch (r) {
            case "IF": {
              if (e.arguments.length < 2 || e.arguments.length > 3)
                throw new y("IF expects two or three arguments");
              let a = ut(this.evaluateNode(e.arguments[0], n));
              if (a.error !== null) return Y(a);
              let l = $o(a) ? 1 : 2;
              return e.arguments[l]
                ? this.evaluateNode(e.arguments[l], n)
                : Y({ error: null, value: null });
            }
            case "LEN": {
              if (e.arguments.length !== 1)
                throw new y("LEN expects one argument");
              let a = ut(this.evaluateNode(e.arguments[0], n));
              return a.error !== null
                ? Y(a)
                : Y({ error: null, value: Si(a).length });
            }
            case "NOT": {
              if (e.arguments.length !== 1)
                throw new y("NOT expects one argument");
              let a = ut(this.evaluateNode(e.arguments[0], n));
              return a.error !== null
                ? Y(a)
                : Y({ error: null, value: !$o(a) });
            }
            case "MATCH":
              return this.evaluateMatchFunction(e, n);
            case "VLOOKUP":
              return this.evaluateVlookupFunction(e, n);
          }
          let i = e.arguments.map((a) => this.evaluateNode(a, n)),
            o = i.flatMap(gS),
            s = a0(o);
          if (s) return Y(s);
          switch (r) {
            case "AND":
              return Y({ error: null, value: i.every((a) => $o(ut(a))) });
            case "AVERAGE": {
              let a = al(i, { ignoreText: !0, includeBlankAsZero: !1 });
              return Array.isArray(a)
                ? a.length === 0
                  ? Y(_e("#DIV/0!"))
                  : Y({
                      error: null,
                      value: a.reduce((l, u) => l + u, 0) / a.length,
                    })
                : Y(a);
            }
            case "CONCAT":
            case "CONCATENATE":
              return Y({ error: null, value: o.map(Si).join("") });
            case "COUNT":
              return Y({
                error: null,
                value: o.filter((a) => typeof a.value == "number").length,
              });
            case "COUNTA":
              return Y({
                error: null,
                value: o.filter((a) => a.value !== null).length,
              });
            case "MAX": {
              let a = al(i, { ignoreText: !0, includeBlankAsZero: !1 });
              return Array.isArray(a)
                ? Y({ error: null, value: a.length === 0 ? 0 : Math.max(...a) })
                : Y(a);
            }
            case "MIN": {
              let a = al(i, { ignoreText: !0, includeBlankAsZero: !1 });
              return Array.isArray(a)
                ? Y({ error: null, value: a.length === 0 ? 0 : Math.min(...a) })
                : Y(a);
            }
            case "OR":
              return Y({ error: null, value: i.some((a) => $o(ut(a))) });
            case "SUM": {
              let a = al(i, { ignoreText: !0, includeBlankAsZero: !0 });
              return Array.isArray(a)
                ? Y({ error: null, value: a.reduce((l, u) => l + u, 0) })
                : Y(a);
            }
            default:
              return Y(_e("#NAME?"));
          }
        }
        evaluateMatchFunction(e, n) {
          if (e.arguments.length < 2 || e.arguments.length > 3)
            throw new y("MATCH expects two or three arguments");
          let r = ut(this.evaluateNode(e.arguments[0], n));
          if (r.error !== null) return Y(r);
          let i = sS(this.evaluateNode(e.arguments[1], n)),
            o = n0(i);
          if (!o) return Y(_e("#N/A"));
          let s = u0(
            e.arguments[2] ? ut(this.evaluateNode(e.arguments[2], n)) : null,
          );
          if (typeof s != "number") return Y(s);
          let a = s === 0 ? lS(o, r) : aS(o, r, s);
          return Y(a === -1 ? _e("#N/A") : { error: null, value: a + 1 });
        }
        evaluateVlookupFunction(e, n) {
          if (e.arguments.length < 3 || e.arguments.length > 4)
            throw new y("VLOOKUP expects three or four arguments");
          let r = ut(this.evaluateNode(e.arguments[0], n));
          if (r.error !== null) return Y(r);
          let i = sS(this.evaluateNode(e.arguments[1], n)),
            o = l0(ut(this.evaluateNode(e.arguments[2], n)), i.width);
          if (typeof o != "number") return Y(o);
          let s = c0(
            e.arguments[3] ? ut(this.evaluateNode(e.arguments[3], n)) : null,
          );
          if (typeof s != "boolean") return Y(s);
          let a = r0(i, 0),
            l = s ? aS(a, r, 1) : lS(a, r);
          return Y(l === -1 ? _e("#N/A") : wS(i, l, o - 1));
        }
        evaluateName(e, n) {
          let r = `name:${n}:${e.name.toUpperCase()}`,
            i = this.nameResults.get(r);
          if (i) return i;
          let o =
            this.workbook.getDefinedName(e.name, n) ??
            this.workbook.getDefinedName(e.name);
          if (o === null) return Y(_e("#NAME?"));
          this.enterStack(r, `Circular defined name reference: ${e.name}`);
          try {
            let s = this.evaluateExpression(o, n);
            return (this.nameResults.set(r, s), s);
          } finally {
            this.leaveStack(r);
          }
        }
        evaluateNode(e, n) {
          switch (e.kind) {
            case "boolean":
              return Y({ error: null, value: e.value });
            case "error":
              return Y(_e(e.errorText));
            case "function":
              return this.evaluateFunction(e, n);
            case "name":
              return this.evaluateName(e, n);
            case "number":
              return Y({ error: null, value: e.value });
            case "range":
              return QT(this, e.sheetName ?? n, e.startAddress, e.endAddress);
            case "reference":
              return Y(this.readCellValue(e.sheetName ?? n, e.address));
            case "string":
              return Y({ error: null, value: e.value });
            case "unary":
              return Y(t0(e.operator, ut(this.evaluateNode(e.operand, n))));
            case "binary":
              return Y(
                e0(
                  e.operator,
                  ut(this.evaluateNode(e.left, n)),
                  ut(this.evaluateNode(e.right, n)),
                ),
              );
          }
        }
        getFormulaCellDefinition(e, n) {
          return this.getFormulaCellsForSheet(e).get(re(n));
        }
        getFormulaCellsForSheet(e) {
          let n = this.formulaCellCaches.get(e);
          if (n) return n;
          let r = this.requireSheet(e);
          r.finalizeBatchWrite();
          let i = this.workbook.readEntryText(r.path),
            o = Er(this.workbook, i);
          n = new Map();
          for (let s of o.rowNumbers) {
            let a = o.rows.get(s);
            if (a)
              for (let l of a.cells) {
                if (l.snapshot.formula === null) continue;
                let u = i.slice(l.start, l.end);
                n.set(l.address, {
                  address: l.address,
                  cellXml: u,
                  formula: l.snapshot.formula,
                  formulaAttributesSource: l.formulaAttributesSource,
                  sheetName: e,
                });
              }
          }
          return (this.formulaCellCaches.set(e, n), n);
        }
        getParsedAst(e) {
          let n = this.astCache.get(e);
          return n || ((n = new tf(e).parse()), this.astCache.set(e, n), n);
        }
        leaveStack(e) {
          if (this.activeKeys.pop() !== e)
            throw new y("Formula evaluation stack became inconsistent");
        }
        readCellValue(e, n) {
          let r = this.resolveSheetName(e),
            i = re(n),
            s = this.requireSheet(r).readCellSnapshot(i);
          return s.formula !== null ? this.evaluateFormulaCell(r, i) : cS(s);
        }
        requireSheet(e) {
          let n = this.sheets.get(Pr(e));
          if (!n)
            throw new y(`Sheet not found during formula evaluation: ${e}`);
          return n;
        }
        resolveSheetName(e) {
          return this.requireSheet(e).name;
        }
      }));
  });
function yS(t, e) {
  if (!Number.isInteger(t) || t < 0)
    throw new y(`Invalid freeze column count: ${t}`);
  if (!Number.isInteger(e) || e < 0)
    throw new y(`Invalid freeze row count: ${e}`);
  if (t === 0 && e === 0)
    throw new y("Freeze pane requires at least one frozen row or column");
}
function ae(t) {
  if (!Number.isInteger(t) || t < 1) throw new y(`Invalid row number: ${t}`);
}
function On(t) {
  if (!Number.isInteger(t) || t < 1) throw new y(`Invalid column number: ${t}`);
}
function Uo(t) {
  if (!Number.isInteger(t) || t < 1) throw new y(`Invalid insert count: ${t}`);
}
var ul = C(() => {
  ue();
});
function Ce(t, e) {
  if (typeof t == "string") {
    if (e !== void 0)
      throw new y("Column argument is not allowed when address is a string");
    return re(t);
  }
  if ((ae(t), e === void 0)) throw new y(`Missing column index for row: ${t}`);
  return ne(t, Qe(e));
}
function Oo(t) {
  return {
    address: t.address,
    rowNumber: t.rowNumber,
    columnNumber: t.columnNumber,
    ...t.snapshot,
  };
}
function af(t) {
  return t.replace(/>\s*<\/row>$/, "></row>");
}
function vS(t, e, n, r) {
  if (typeof t == "string") {
    if (typeof e != "string")
      throw new y("Missing target address for copyStyle");
    return { sourceAddress: Ce(t), targetAddress: Ce(e) };
  }
  if (n === void 0 || r === void 0)
    throw new y("Missing target row or column for copyStyle");
  return { sourceAddress: Ce(t, e), targetAddress: Ce(n, r) };
}
var kS = C(() => {
  ue();
  Je();
  ul();
});
function cl(t) {
  let e = dl(t.usedBounds),
    n = A(t.xml, "dimension");
  if (!e) return n ? G(t.xml, n, "") : t.xml;
  let r = `<dimension ref="${e}"/>`;
  if (n) return G(t.xml, n, r);
  let i = A(t.xml, "worksheet");
  if (!i) throw new y("Worksheet is missing opening tag");
  let o = ci(i);
  return t.xml.slice(0, o) + r + t.xml.slice(o);
}
function dl(t) {
  return t ? qe(t.minRow, t.minColumn, t.maxRow, t.maxColumn) : null;
}
var CS = C(() => {
  ue();
  Je();
  At();
  xe();
});
function xS(t) {
  let e = A(t, "autoFilter");
  if (!e) return null;
  let n = k(e, "ref");
  return n ? J(n) : null;
}
function RS(t) {
  let e = t,
    n = A(e, "autoFilter");
  n && (e = G(e, n, ""));
  let r = A(e, "sortState");
  return (r && (e = G(e, r, "")), e);
}
function ES(t) {
  let e = A(t, "dataValidations");
  return !e || e.innerXml === null
    ? []
    : df(e.innerXml)
        .map((n) => {
          let r = k(n, "sqref");
          if (!r) return null;
          let i = k(n, "errorTitle"),
            o = k(n, "error"),
            s = k(n, "promptTitle"),
            a = k(n, "prompt"),
            l = A(n.innerXml ?? "", "formula1")?.innerXml,
            u = A(n.innerXml ?? "", "formula2")?.innerXml;
          return {
            range: et(r),
            type: k(n, "type") ?? null,
            operator: k(n, "operator") ?? null,
            allowBlank: Ne(k(n, "allowBlank")),
            showInputMessage: Ne(k(n, "showInputMessage")),
            showErrorMessage: Ne(k(n, "showErrorMessage")),
            showDropDown: Ne(k(n, "showDropDown")),
            errorStyle: k(n, "errorStyle") ?? null,
            errorTitle: i ? K(i) : null,
            error: o ? K(o) : null,
            promptTitle: s ? K(s) : null,
            prompt: a ? K(a) : null,
            imeMode: k(n, "imeMode") ?? null,
            formula1: l ? K(l) : null,
            formula2: u ? K(u) : null,
          };
        })
        .filter((n) => n !== null);
}
function PS(t, e) {
  let n = [["sqref", et(t)]];
  (Bn(n, "type", e.type),
    Bn(n, "operator", e.operator),
    fl(n, "allowBlank", e.allowBlank),
    fl(n, "showInputMessage", e.showInputMessage),
    fl(n, "showErrorMessage", e.showErrorMessage),
    fl(n, "showDropDown", e.showDropDown),
    Bn(n, "errorStyle", e.errorStyle),
    Bn(n, "errorTitle", e.errorTitle),
    Bn(n, "error", e.error),
    Bn(n, "promptTitle", e.promptTitle),
    Bn(n, "prompt", e.prompt),
    Bn(n, "imeMode", e.imeMode));
  let r = [];
  return (
    e.formula1 !== void 0 && r.push(`<formula1>${z(e.formula1)}</formula1>`),
    e.formula2 !== void 0 && r.push(`<formula2>${z(e.formula2)}</formula2>`),
    r.length === 0
      ? `<dataValidation ${W(n)}/>`
      : `<dataValidation ${W(n)}>${r.join("")}</dataValidation>`
  );
}
function AS(t, e, n) {
  let r = et(n),
    i = A(t, "dataValidations"),
    o = (
      (i?.innerXml ?? "")
        ? df(i?.innerXml ?? "").map((l) => ({
            range: et(k(l, "sqref") ?? ""),
            xml: l.source,
          }))
        : []
    ).filter((l) => l.range !== r);
  o.push({ range: r, xml: e });
  let s = Fn(
    "dataValidations",
    i?.attributesSource ?? "",
    "count",
    o.map((l) => l.xml),
  );
  if (i) return G(t, i, s);
  let a = vt(t, m0);
  return t.slice(0, a) + s + t.slice(a);
}
function NS(t, e) {
  let n = et(e),
    r = A(t, "dataValidations");
  if (!r || r.innerXml === null) return t;
  let i = df(r.innerXml).filter((s) => et(k(s, "sqref") ?? "") !== n),
    o =
      i.length === 0
        ? ""
        : Fn(
            "dataValidations",
            r.attributesSource,
            "count",
            i.map((s) => s.source),
          );
  return G(t, r, o);
}
function DS(t) {
  let e = A(t, "sheetProtection");
  return e
    ? {
        autoFilter: Ne(k(e, "autoFilter")),
        deleteColumns: Ne(k(e, "deleteColumns")),
        deleteRows: Ne(k(e, "deleteRows")),
        formatCells: Ne(k(e, "formatCells")),
        formatColumns: Ne(k(e, "formatColumns")),
        formatRows: Ne(k(e, "formatRows")),
        insertColumns: Ne(k(e, "insertColumns")),
        insertHyperlinks: Ne(k(e, "insertHyperlinks")),
        insertRows: Ne(k(e, "insertRows")),
        objects: Ne(k(e, "objects")),
        passwordHash: k(e, "password") ?? null,
        pivotTables: Ne(k(e, "pivotTables")),
        scenarios: Ne(k(e, "scenarios")),
        selectLockedCells: Ne(k(e, "selectLockedCells")),
        selectUnlockedCells: Ne(k(e, "selectUnlockedCells")),
        sheet: Ne(k(e, "sheet")) ?? !0,
        sort: Ne(k(e, "sort")),
      }
    : null;
}
function TS(t, e = {}) {
  let n = [["sheet", "1"]];
  for (let s of p0) {
    if (s === "sheet") continue;
    let a = e[s];
    a !== void 0 && n.push([s, a ? "1" : "0"]);
  }
  e.passwordHash !== void 0 && n.push(["password", e.passwordHash]);
  let r = `<sheetProtection ${W(n)}/>`,
    i = A(t, "sheetProtection");
  if (i) return G(t, i, r);
  let o = vt(t, h0);
  return t.slice(0, o) + r + t.slice(o);
}
function IS(t) {
  let e = A(t, "sheetProtection");
  return e ? G(t, e, "") : t;
}
function MS(t, e) {
  return L(t, "hyperlink")
    .map((n) => {
      let r = k(n, "ref"),
        i = k(n, "r:id"),
        o = k(n, "location"),
        s = k(n, "tooltip") ?? null;
      if (!r) return null;
      if (i) {
        let a = e.get(i);
        return a
          ? { address: re(r), target: a, tooltip: s, type: "external" }
          : null;
      }
      return o
        ? { address: re(r), target: o, tooltip: s, type: "internal" }
        : null;
    })
    .filter((n) => n !== null);
}
function WS(t) {
  let e = new Map();
  for (let n of L(t, "Relationship")) {
    if (!n.selfClosing) continue;
    let r = k(n, "Id"),
      i = k(n, "Type"),
      o = k(n, "Target");
    !r || !i || !o || i !== lf || e.set(r, K(o));
  }
  return e;
}
function uf(t, e) {
  let n = re(e);
  for (let r of L(t, "hyperlink")) {
    let i = k(r, "ref");
    if (!(!i || re(i) !== n)) return k(r, "r:id") ?? null;
  }
  return null;
}
function FS(t, e, n) {
  let r = [
    ["ref", t],
    ["location", e],
  ];
  return (n && r.push(["tooltip", n]), `<hyperlink ${W(r)}/>`);
}
function LS(t, e, n) {
  let r = [
    ["ref", t],
    ["r:id", e],
  ];
  return (n && r.push(["tooltip", n]), `<hyperlink ${W(r)}/>`);
}
function cf(t, e, n) {
  let r = re(n),
    i = A(t, "hyperlinks"),
    o = i?.innerXml ?? "",
    s = (
      o
        ? L(o, "hyperlink").map((c) => {
            let d = k(c, "ref");
            return { address: d ? re(d) : "", xml: c.source };
          })
        : []
    ).filter((c) => c.address !== r);
  (s.push({ address: r, xml: e }), s.sort((c, d) => ln(c.address, d.address)));
  let a = `<hyperlinks>${s.map((c) => c.xml).join("")}</hyperlinks>`;
  if (i) return G(t, i, a);
  let u = t.indexOf("</worksheet>");
  if (u === -1) throw new y("Worksheet is missing </worksheet>");
  return t.slice(0, u) + a + t.slice(u);
}
function $S(t, e) {
  let n = re(e),
    r = A(t, "hyperlinks");
  if (!r) return t;
  let i = L(r.innerXml ?? "", "hyperlink")
      .map((s) => {
        let a = k(s, "ref");
        return { address: a ? re(a) : "", xml: s.source };
      })
      .filter((s) => s.address !== n),
    o =
      i.length === 0
        ? ""
        : `<hyperlinks>${i.map((s) => s.xml).join("")}</hyperlinks>`;
  return G(t, r, o);
}
function df(t) {
  return L(t, "dataValidation");
}
function Bn(t, e, n) {
  n !== void 0 && t.push([e, n]);
}
function fl(t, e, n) {
  n !== void 0 && t.push([e, n ? "1" : "0"]);
}
function Ne(t) {
  return t === void 0 ? null : t === "1" || t.toLowerCase() === "true";
}
var lf,
  m0,
  h0,
  p0,
  ff = C(() => {
    ue();
    xe();
    fe();
    Je();
    At();
    ((lf =
      "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink"),
      (m0 = [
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
      ]),
      (h0 = [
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
      ]),
      (p0 = [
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
      ]));
  });
function BS(t, e) {
  let n = [];
  for (let r of t) {
    let i = Bo(e(r.path), r.path);
    i && n.push(i);
  }
  return n;
}
function Bo(t, e) {
  let n = A(t, "table");
  if (!n) return null;
  let r = k(n, "name"),
    i = k(n, "displayName"),
    o = k(n, "ref");
  return !r || !i || !o
    ? null
    : { name: r, displayName: i, range: J(o), path: e };
}
function mf(t, e, n) {
  return (
    t.find((r) => {
      let i = e(r.path),
        o = A(i, "table");
      return o ? k(o, "name") === n || k(o, "displayName") === n : !1;
    }) ?? null
  );
}
function VS(t) {
  let e = 1;
  for (let n of t) {
    let r = n.match(/^xl\/tables\/table(\d+)\.xml$/);
    r && (e = Math.max(e, Number(r[1]) + 1));
  }
  return `xl/tables/table${e}.xml`;
}
function XS(t, e) {
  let n = 1;
  for (let r of t) {
    if (!/^xl\/tables\/table\d+\.xml$/.test(r)) continue;
    let i = e(r),
      o = A(i, "table"),
      s = o ? k(o, "id") : void 0;
    s && (n = Math.max(n, Number(s) + 1));
  }
  return n;
}
function qS(t) {
  let e = 1;
  for (let n of t) {
    let r = n.match(/^xl\/tables\/table(\d+)\.xml$/);
    r && (e = Math.max(e, Number(r[1]) + 1));
  }
  return `Table${e}`;
}
function _S(t) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(t))
    throw new y(`Invalid table name: ${t}`);
}
function zS(t, e, n, r) {
  let i = ee(t),
    o = i.endColumn - i.startColumn + 1,
    s = g0(r, o);
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<table xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" id="${e}" name="${z(n)}" displayName="${z(n)}" ref="${t}" totalsRowShown="0"><autoFilter ref="${t}"/><tableColumns count="${s.length}">` +
    s.map((a, l) => `<tableColumn id="${l + 1}" name="${z(a)}"/>`).join("") +
    '</tableColumns><tableStyleInfo name="TableStyleMedium2" showFirstColumn="0" showLastColumn="0" showRowStripes="1" showColumnStripes="0"/></table>'
  );
}
function Vn(t) {
  let e = 1;
  for (let n of L(t, "Relationship")) {
    let r = k(n, "Id");
    r?.startsWith("rId") && (e = Math.max(e, Number(r.slice(3)) + 1));
  }
  return `rId${e}`;
}
function Vo(t, e, n, r, i) {
  let s = t.indexOf("</Relationships>");
  if (s === -1)
    throw new y("Worksheet relationships file is missing </Relationships>");
  let a = [
    ["Id", e],
    ["Type", n],
    ["Target", r],
  ];
  i && a.push(["TargetMode", i]);
  let l = `<Relationship ${W(a)}/>`;
  return t.slice(0, s) + l + t.slice(s);
}
function Xo(t, e, n, r, i) {
  let o = b0(e, n, r, i);
  for (let s of L(t, "Relationship"))
    if (k(s, "Id") === e) return G(t, s.source, o);
  return Vo(t, e, n, r, i);
}
function Gt(t, e) {
  for (let n of L(t, "Relationship"))
    if (k(n, "Id") === e) return G(t, n.source, "");
  return t;
}
function yi(t, e) {
  let n = t
      .split("/")
      .slice(0, -1)
      .filter((a) => a.length > 0),
    r = e.split("/").filter((a) => a.length > 0),
    i = 0;
  for (; i < n.length && i < r.length && n[i] === r[i];) i += 1;
  let o = n.slice(i).map(() => ".."),
    s = r.slice(i);
  return [...o, ...s].join("/");
}
function KS(t, e) {
  let n = A(t, "tableParts");
  if (n && n.innerXml !== null) {
    let o = L(n.innerXml, "tablePart")
      .filter((a) => a.selfClosing)
      .map((a) => a.source);
    o.push(`<tablePart r:id="${e}"/>`);
    let s = Fn("tableParts", n.attributesSource, "count", o);
    return G(t, n.source, s);
  }
  let i = t.indexOf("</worksheet>");
  if (i === -1) throw new y("Worksheet is missing </worksheet>");
  return (
    t.slice(0, i) +
    `<tableParts count="1"><tablePart r:id="${e}"/></tableParts>` +
    t.slice(i)
  );
}
function hf(t, e) {
  let n = A(t, "tableParts");
  if (!n || n.innerXml === null) return t;
  let r = L(n.innerXml, "tablePart")
      .map((o) => ({ relationshipId: k(o, "r:id"), xml: o.source }))
      .filter((o) => o.relationshipId && !e.includes(o.relationshipId)),
    i =
      r.length === 0
        ? ""
        : Fn(
            "tableParts",
            n.attributesSource,
            "count",
            r.map((o) => o.xml),
          );
  return G(t, n.source, i);
}
function ml(t, e, n) {
  if (new RegExp(`PartName\\s*=\\s*["']/${Ae(e)}["']`).test(t)) return t;
  let i = t.indexOf("</Types>");
  if (i === -1) throw new y("Content types file is missing </Types>");
  return (
    t.slice(0, i) +
    `<Override PartName="/${z(e)}" ContentType="${z(n)}"/>` +
    t.slice(i)
  );
}
function qo(t, e) {
  for (let n of L(t, "Override"))
    if (k(n, "PartName") === `/${e}`) return G(t, n.source, "");
  return t;
}
function g0(t, e) {
  let n = [],
    r = new Map();
  for (let i = 0; i < e; i += 1) {
    let o = t[i],
      s =
        typeof o == "string" && o.trim().length > 0
          ? o.trim()
          : `Column${i + 1}`,
      a = (r.get(s) ?? 0) + 1;
    (r.set(s, a), n.push(a === 1 ? s : `${s}_${a}`));
  }
  return n;
}
function b0(t, e, n, r) {
  let i = [
    ["Id", t],
    ["Type", e],
    ["Target", n],
  ];
  return (r && i.push(["TargetMode", r]), `<Relationship ${W(i)}/>`);
}
var US,
  OS,
  pf = C(() => {
    ue();
    xe();
    fe();
    Je();
    At();
    ((US =
      "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml"),
      (OS =
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/table"));
  });
function HS(t, e, n, r, i = {}) {
  let o = uf(t, n),
    s = e;
  if (r.startsWith("#"))
    return (
      o && (s = Gt(s, o)),
      { sheetXml: cf(t, FS(n, r, i.tooltip), n), relationshipsXml: s }
    );
  let a = o ?? Vn(s);
  return (
    (s = Xo(s, a, lf, r, "External")),
    { sheetXml: cf(t, LS(n, a, i.tooltip), n), relationshipsXml: s }
  );
}
function jS(t, e, n) {
  let r = uf(t, n);
  return { sheetXml: $S(t, n), relationshipsXml: r ? Gt(e, r) : e };
}
var YS = C(() => {
  ff();
  pf();
});
function _o(t) {
  let e = A(t, "mergeCells");
  return e?.innerXml
    ? L(e.innerXml, "mergeCell")
        .filter((n) => n.selfClosing)
        .map((n) => k(n, "ref"))
        .filter((n) => n !== void 0)
        .map((n) => J(n))
    : [];
}
function un(t, e) {
  let n = [...new Set(e.map(J))].sort(Yw),
    r = A(t, "mergeCells");
  if (n.length === 0) return r ? G(t, r, "") : t;
  let i = Fn(
    "mergeCells",
    r?.attributesSource ?? "",
    "count",
    n.map((l) => `<mergeCell ref="${l}"/>`),
  );
  if (r) return G(t, r, i);
  let o = "</sheetData>",
    s = t.indexOf(o);
  if (s === -1) throw new y("Worksheet is missing </sheetData>");
  let a = s + o.length;
  return t.slice(0, a) + i + t.slice(a);
}
var gf = C(() => {
  ue();
  Je();
  At();
  xe();
});
function GS(t) {
  let e = new Map();
  return (
    t.forEach((n, r) => {
      typeof n == "string" && n.length > 0 && !e.has(n) && e.set(n, r + 1);
    }),
    e
  );
}
function JS(t, e, n, r, i) {
  let o = Object.keys(e);
  for (let s of o) if (!n.has(s)) throw new y(`Header not found: ${s}`);
  if (r) {
    for (let [s, a] of n) {
      let l = Object.hasOwn(e, s) ? (e[s] ?? null) : null;
      i(ne(t, a), l);
    }
    return;
  }
  for (let s of o) {
    let a = n.get(s);
    a && i(ne(t, a), e[s] ?? null);
  }
}
var ZS = C(() => {
  ue();
  Je();
});
function hl(t) {
  if (t !== null && (!Number.isInteger(t) || t < 0))
    throw new y(`Invalid style id: ${t}`);
}
function QS(t, e, n) {
  return typeof t == "number" ? (n ?? {}) : (e ?? {});
}
function ey(t, e, n) {
  return typeof t == "number" ? (n === void 0 ? {} : n) : e;
}
function ty(t, e, n) {
  return typeof t == "number" ? (n ?? {}) : e;
}
function ny(t, e, n) {
  return typeof t == "number" ? (n ?? {}) : e;
}
function ry(t, e, n) {
  return typeof t == "number" ? (n ?? {}) : e;
}
function iy(t, e, n) {
  let r = typeof t == "number" ? (n ?? null) : e;
  return (hl(r), r);
}
var oy = C(() => {
  ue();
});
function pl(t) {
  return t ? by($(t), "s") : null;
}
function ay(t, e) {
  let n = null;
  for (let r of cn(t))
    e < r.min || e > r.max || (n = by(r.attributes, "style"));
  return n;
}
function ly(t, e) {
  let n = !1;
  for (let r of cn(t))
    e < r.min || e > r.max || (n = wl(r.attributes, "hidden") ?? !1);
  return n;
}
function uy(t, e) {
  let n = null;
  for (let r of cn(t))
    e < r.min || e > r.max || (n = qn(r.attributes, "width"));
  return n;
}
function gl(t) {
  return t ? (wl($(t), "hidden") ?? !1) : !1;
}
function zo(t) {
  return t ? qn($(t), "ht") : null;
}
function cy(t, e, n) {
  let r = W(bl(e.rowNumber, e.attributesSource, { styleId: n }));
  return e.selfClosing
    ? `<row ${r}/>`
    : `<row ${r}>${t.slice(e.innerStart, e.innerEnd)}</row>`;
}
function dy(t, e) {
  return `<row ${W(bl(t, "", { styleId: e }))}/>`;
}
function bf(t, e, n) {
  let r = W(bl(e.rowNumber, e.attributesSource, n));
  return e.selfClosing
    ? `<row ${r}/>`
    : `<row ${r}>${t.slice(e.innerStart, e.innerEnd)}</row>`;
}
function wf(t, e) {
  let n = bl(t, "", e);
  return n.length === 1 ? null : `<row ${W(n)}/>`;
}
function fy(t, e, n) {
  return yf(t, e, { styleId: n });
}
function my(t, e, n) {
  return yf(t, e, { hidden: n });
}
function hy(t, e, n) {
  return yf(t, e, { width: n });
}
function Sf(t, e, n, r) {
  let i = cn(t);
  if (i.length === 0) return t;
  let o = [];
  for (let s of i) {
    if (r === "shift") {
      if (s.max < e) {
        o.push(s);
        continue;
      }
      if (s.min >= e) {
        o.push(Xn(s.min + n, s.max + n, s.attributes));
        continue;
      }
      (o.push(Xn(s.min, e - 1, s.attributes)),
        o.push(Xn(e + n, s.max + n, s.attributes)));
      continue;
    }
    let a = e + n - 1;
    if (s.max < e) {
      o.push(s);
      continue;
    }
    if (s.min > a) {
      o.push(Xn(s.min - n, s.max - n, s.attributes));
      continue;
    }
    (s.min < e && o.push(Xn(s.min, e - 1, s.attributes)),
      s.max > a && o.push(Xn(e, s.max - n, s.attributes)));
  }
  return py(t, gy(o));
}
function bl(t, e = "", n = {}) {
  let r = $(e),
    i = r.filter(
      ([l]) =>
        l !== "r" &&
        l !== "s" &&
        l !== "customFormat" &&
        l !== "hidden" &&
        l !== "ht" &&
        l !== "customHeight",
    ),
    o = [["r", String(t)]];
  if (n.styleId !== void 0 ? n.styleId !== null : qn(r, "s") !== null) {
    let l = n.styleId ?? qn(r, "s");
    l !== null && o.push(["s", String(l)], ["customFormat", "1"]);
  }
  (n.hidden ?? wl(r, "hidden") ?? !1) && o.push(["hidden", "1"]);
  let a = n.height !== void 0 ? n.height : qn(r, "ht");
  return (
    a !== null && o.push(["ht", String(a)], ["customHeight", "1"]),
    o.push(...i),
    o
  );
}
function cn(t) {
  let e = A(t, "cols");
  return !e || e.innerXml === null
    ? []
    : L(e.innerXml, "col")
        .map((n) => {
          let r = $(n.attributesSource),
            i = Number(k(n, "min") ?? "0"),
            o = Number(k(n, "max") ?? "0");
          return { min: i, max: o, attributes: r };
        })
        .filter(
          (n) =>
            Number.isInteger(n.min) &&
            Number.isInteger(n.max) &&
            n.min > 0 &&
            n.max >= n.min,
        );
}
function py(t, e) {
  let n = A(t, "cols"),
    r =
      e.length === 0
        ? ""
        : pw("cols", n?.attributesSource ?? "", e.map((o) => S0(o)).join(""));
  if (n) return G(t, n, r);
  if (e.length === 0) return t;
  let i = vt(t, w0);
  return t.slice(0, i) + r + t.slice(i);
}
function gy(t) {
  let e = t
      .filter((r) => r.min <= r.max)
      .sort((r, i) => r.min - i.min || r.max - i.max),
    n = [];
  for (let r of e) {
    let i = n.at(-1);
    if (i && i.max + 1 === r.min && y0(i.attributes, r.attributes)) {
      i.max = r.max;
      continue;
    }
    n.push({ min: r.min, max: r.max, attributes: [...r.attributes] });
  }
  return n;
}
function Xn(t, e, n) {
  let r = n.filter(([i]) => i !== "min" && i !== "max");
  return {
    min: t,
    max: e,
    attributes: [["min", String(t)], ["max", String(e)], ...r],
  };
}
function sy(t, e, n, r) {
  let i = n.filter(
      ([u]) =>
        u !== "min" &&
        u !== "max" &&
        u !== "style" &&
        u !== "hidden" &&
        u !== "width" &&
        u !== "customWidth",
    ),
    o = [
      ["min", String(t)],
      ["max", String(e)],
    ],
    s = r.styleId !== void 0 ? r.styleId : qn(n, "style");
  (s !== null && o.push(["style", String(s)]),
    (r.hidden !== void 0 ? r.hidden : wl(n, "hidden")) &&
      o.push(["hidden", "1"]));
  let l = r.width !== void 0 ? r.width : qn(n, "width");
  return (
    l !== null && o.push(["width", String(l)], ["customWidth", "1"]),
    o.push(...i),
    o.length === 2 ? null : { min: t, max: e, attributes: o }
  );
}
function yf(t, e, n) {
  let r = cn(t),
    i = [],
    o = !1;
  for (let s of r) {
    if (e < s.min || e > s.max) {
      i.push(s);
      continue;
    }
    ((o = !0), s.min < e && i.push(Xn(s.min, e - 1, s.attributes)));
    let a = sy(e, e, s.attributes, n);
    (a && i.push(a), e < s.max && i.push(Xn(e + 1, s.max, s.attributes)));
  }
  if (!o) {
    let s = sy(e, e, [], n);
    s && i.push(s);
  }
  return py(t, gy(i));
}
function S0(t) {
  let e = t.attributes.map(([n, r]) =>
    n === "min"
      ? [n, String(t.min)]
      : n === "max"
        ? [n, String(t.max)]
        : [n, r],
  );
  return `<col ${W(e)}/>`;
}
function y0(t, e) {
  let n = (r) => W(r.filter(([i]) => i !== "min" && i !== "max"));
  return n(t) === n(e);
}
function wl(t, e) {
  let n = t.find(([r]) => r === e)?.[1];
  return n === void 0 ? null : n === "1" || n.toLowerCase() === "true";
}
function qn(t, e) {
  let n = t.find(([i]) => i === e)?.[1];
  if (n === void 0) return null;
  let r = Number(n);
  return Number.isFinite(r) ? r : null;
}
function by(t, e) {
  let n = qn(t, e);
  return Number.isInteger(n) ? n : null;
}
var w0,
  vf = C(() => {
    At();
    xe();
    fe();
    w0 = [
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
  });
function vi(t) {
  let e = t.split("/");
  return e[e.length - 1] ?? t;
}
function dn(t) {
  let e = t.lastIndexOf("/");
  return e === -1 ? "" : t.slice(0, e);
}
function v0(t, e) {
  let n = t ? t.split("/") : [];
  for (let r of e.split("/"))
    if (!(!r || r === ".")) {
      if (r === "..") {
        n.pop();
        continue;
      }
      n.push(r);
    }
  return n.join("/");
}
function _n(t, e) {
  let n = e.replace(/^\/+/, "");
  return e.startsWith("/") ? n : v0(t, n);
}
var ki = C(() => {});
function Sy(t, e, n, r) {
  let i = L(t, "tablePart")
    .filter((u) => u.selfClosing)
    .map((u) => k(u, "r:id"))
    .filter((u) => u !== void 0);
  if (i.length === 0) return [];
  let o = Sl(e);
  if (!n.includes(o)) return [];
  let s = r(o),
    a = dn(e),
    l = [];
  for (let u of L(s, "Relationship")) {
    if (!u.selfClosing) continue;
    let c = k(u, "Id"),
      d = k(u, "Type"),
      f = k(u, "Target");
    !c ||
      !d ||
      !f ||
      !i.includes(c) ||
      !/\/table$/.test(d) ||
      l.push({ relationshipId: c, path: _n(a, f) });
  }
  return l;
}
function yy(t, e, n, r, i) {
  let o = A(t, "table");
  if (!o) return t;
  let s = $(o.attributesSource),
    a = s.findIndex(([f]) => f === "ref");
  if (a === -1) return t;
  let l = s[a]?.[1] ?? "",
    u = e(l);
  if (u === null) return null;
  let c = [...s];
  c[a] = ["ref", u];
  let d = G(t, o, me("table", c, o.innerXml ?? ""));
  return (
    (d = yt(d, "autoFilter", (f) => Ha(f, e, n, r, i) ?? "")),
    (d = yt(d, "sortState", (f) => ja(f, e) ?? "")),
    d
  );
}
function Sl(t) {
  return `${dn(t)}/_rels/${vi(t)}.rels`;
}
var wy,
  vy = C(() => {
    ki();
    xe();
    fe();
    Do();
    At();
    wy =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>';
  });
function kl(t) {
  let e = A(t, "authors"),
    n = A(t, "commentList"),
    r = e?.innerXml
      ? L(e.innerXml, "author").map((o) => K(o.innerXml ?? ""))
      : [],
    i = n?.innerXml
      ? L(n.innerXml, "comment")
          .map((o) => {
            let s = k(o, "ref");
            if (!s) return null;
            let a = Number(k(o, "authorId") ?? "-1"),
              l = A(o.innerXml ?? "", "text"),
              u = l ? C0(l.innerXml ?? "") : "";
            return {
              address: re(s),
              author: Number.isInteger(a) && a >= 0 ? (r[a] ?? null) : null,
              text: u,
            };
          })
          .filter((o) => o !== null)
      : [];
  return (
    i.sort((o, s) => ln(o.address, s.address)),
    { authors: r, comments: i }
  );
}
function Cl(t) {
  let e = [...t].sort((s, a) => ln(s.address, a.address)),
    n = [],
    r = new Map();
  for (let s of e) {
    let a = s.author ?? "fastxlsx";
    r.has(a) || (r.set(a, n.length), n.push(a));
  }
  let i = n.map((s) => `<author>${z(s)}</author>`).join(""),
    o = e
      .map((s) => {
        let a = s.author ?? "fastxlsx",
          l = r.get(a);
        if (l === void 0) throw new y(`Comment author not found: ${a}`);
        return `<comment ref="${z(s.address)}" authorId="${l}"><text><t>${z(s.text)}</t></text></comment>`;
      })
      .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<comments xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><authors>${i}</authors><commentList>${o}</commentList></comments>`;
}
function xl(t) {
  return (
    `<?xml version="1.0" encoding="UTF-8"?>
<xml xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><o:shapelayout v:ext="edit"><o:idmap v:ext="edit" data="1"/></o:shapelayout><v:shapetype id="_x0000_t202" coordsize="21600,21600" o:spt="202" path="m,l,21600r21600,l21600,xe"><v:stroke joinstyle="miter"/><v:path gradientshapeok="t" o:connecttype="rect"/></v:shapetype>` +
    [...t]
      .sort((n, r) => ln(n.address, r.address))
      .map((n, r) => {
        let { rowNumber: i, columnNumber: o } = be(n.address);
        return `<v:shape id="_x0000_s${1025 + r}" type="#_x0000_t202" style="position:absolute;margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:${r + 1};visibility:hidden" fillcolor="#ffffe1" o:insetmode="auto"><v:fill color2="#ffffe1"/><v:shadow on="t" color="black" obscured="t"/><v:path o:connecttype="none"/><v:textbox style="mso-direction-alt:auto"/><x:ClientData ObjectType="Note"><x:MoveWithCells/><x:SizeWithCells/><x:Row>${i - 1}</x:Row><x:Column>${o - 1}</x:Column></x:ClientData></v:shape>`;
      })
      .join("") +
    "</xml>"
  );
}
function Ko(t, e, n) {
  let r = dn(e),
    i = ky(n, yl),
    o = A(t, "legacyDrawing"),
    s = o ? (k(o, "r:id") ?? null) : null,
    a = s !== null ? x0(n, s) : ky(n, vl);
  return {
    commentsPath: i?.target !== void 0 ? _n(r, i.target) : null,
    commentsRelationshipId: i?.id ?? null,
    legacyDrawingRelationshipId: s,
    vmlPath: a?.target !== void 0 ? _n(r, a.target) : null,
    vmlRelationshipId: a?.id ?? null,
  };
}
function xf(t, e) {
  let n = A(t, "legacyDrawing"),
    r = ke("legacyDrawing", [["r:id", e]]);
  if (n) return G(t, n, r);
  let i = vt(t, k0);
  return t.slice(0, i) + r + t.slice(i);
}
function Rf(t) {
  let e = A(t, "legacyDrawing");
  return e ? G(t, e, "") : t;
}
function Ef(t, e, n) {
  if (
    new RegExp(`<Default\\b[^>]*Extension\\s*=\\s*["']${Ae(e)}["']`, "i").test(
      t,
    )
  )
    return t;
  let i = t.indexOf("</Types>");
  if (i === -1) throw new y("Content types file is missing </Types>");
  return (
    t.slice(0, i) +
    `<Default Extension="${z(e)}" ContentType="${z(n)}"/>` +
    t.slice(i)
  );
}
function Pf(t) {
  let e = 1;
  for (let n of t) {
    let r = n.match(/^xl\/comments(\d+)\.xml$/);
    r && (e = Math.max(e, Number(r[1]) + 1));
  }
  return `xl/comments${e}.xml`;
}
function Af(t) {
  let e = 1;
  for (let n of t) {
    let r = n.match(/^xl\/drawings\/vmlDrawing(\d+)\.vml$/);
    r && (e = Math.max(e, Number(r[1]) + 1));
  }
  return `xl/drawings/vmlDrawing${e}.vml`;
}
function Cy(t) {
  if (t.length === 0) return null;
  let e = Number.POSITIVE_INFINITY,
    n = 0,
    r = Number.POSITIVE_INFINITY,
    i = 0;
  for (let o of t) {
    let { rowNumber: s, columnNumber: a } = be(o.address);
    ((e = Math.min(e, s)),
      (n = Math.max(n, s)),
      (r = Math.min(r, a)),
      (i = Math.max(i, a)));
  }
  return { maxColumn: i, maxRow: n, minColumn: r, minRow: e };
}
function Rl(t, e, n, r, i) {
  return t.filter((o) => {
    let { rowNumber: s, columnNumber: a } = be(o.address);
    return s >= e && s <= n && a >= r && a <= i;
  });
}
function Nf(t, e, n, r, i) {
  return t.map((o) => {
    let { rowNumber: s, columnNumber: a } = be(o.address);
    return { ...o, address: ne(E0(s, r, i), R0(a, e, n)) };
  });
}
function Df(t, e, n, r, i) {
  return t
    .filter((o) => {
      let { rowNumber: s, columnNumber: a } = be(o.address);
      return !D0(s, r, i) && !N0(a, e, n);
    })
    .map((o) => {
      let { rowNumber: s, columnNumber: a } = be(o.address);
      return { ...o, address: ne(A0(s, r, i), P0(a, e, n)) };
    });
}
function C0(t) {
  let e = L(t, "t");
  return e.length === 0 ? "" : e.map((n) => K(n.innerXml ?? "")).join("");
}
function ky(t, e) {
  for (let n of L(t, "Relationship")) {
    let r = k(n, "Id"),
      i = k(n, "Type"),
      o = k(n, "Target");
    if (r && i === e && o) return { id: r, target: o };
  }
  return null;
}
function x0(t, e) {
  for (let n of L(t, "Relationship")) {
    let r = k(n, "Id"),
      i = k(n, "Target");
    if (r === e && i) return { id: r, target: i };
  }
  return null;
}
function R0(t, e, n) {
  return e <= 0 || n <= 0 ? t : t >= e ? t + n : t;
}
function E0(t, e, n) {
  return e <= 0 || n <= 0 ? t : t >= e ? t + n : t;
}
function P0(t, e, n) {
  return e <= 0 || n <= 0 || t < e ? t : t - n;
}
function A0(t, e, n) {
  return e <= 0 || n <= 0 || t < e ? t : t - n;
}
function N0(t, e, n) {
  return e <= 0 || n <= 0 ? !1 : t >= e && t < e + n;
}
function D0(t, e, n) {
  return e <= 0 || n <= 0 ? !1 : t >= e && t < e + n;
}
var kf,
  yl,
  Cf,
  vl,
  k0,
  Tf = C(() => {
    ue();
    ki();
    fe();
    xe();
    Je();
    At();
    ((kf =
      "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml"),
      (yl =
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments"),
      (Cf = "application/vnd.openxmlformats-officedocument.vmlDrawing"),
      (vl =
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing"),
      (k0 = [
        "legacyDrawingHF",
        "picture",
        "oleObjects",
        "controls",
        "webPublishItems",
        "tableParts",
        "extLst",
      ]));
  });
function xy(t, e, n, r) {
  let { attributesSource: i, innerXml: o } = T0(e),
    a = $(i).filter(([g]) => g !== "r" && g !== "t"),
    l = [["r", t]];
  (r !== null
    ? l.push(["t", "e"])
    : typeof n == "string"
      ? l.push(["t", "str"])
      : typeof n == "boolean" && l.push(["t", "b"]),
    l.push(...a));
  let u = o.indexOf("<f");
  if (u === -1) throw new y("Formula cell XML is missing <f>");
  let c = o.indexOf(">", u + 2);
  if (c === -1)
    throw new y("Formula cell XML is missing a closing <f> tag opener");
  if (M0(o.slice(u + 2, c)))
    throw new y("Self-closing formula tags are not supported");
  let d = o.indexOf("</f>", c + 1);
  if (d === -1) throw new y("Formula cell XML is missing </f>");
  let f = d + 4,
    m = o.replace(/<v(?:\s[^>]*)?\/>|<v(?:\s[^>]*)?>[\s\S]*?<\/v>/g, ""),
    h = I0(n, r),
    p = h.length === 0 ? m : m.slice(0, f) + h + m.slice(f);
  return `<c ${W(l)}>${p}</c>`;
}
function T0(t) {
  let e = t.indexOf(">");
  if (e === -1) throw new y("Cell XML is missing opening tag");
  let n = t.lastIndexOf("</c>");
  if (n === -1) throw new y("Cell XML is missing closing tag");
  return {
    attributesSource: t.slice(2, e).trim(),
    innerXml: t.slice(e + 1, n),
  };
}
function I0(t, e) {
  return e !== null
    ? `<v>${z(e)}</v>`
    : t === null
      ? ""
      : typeof t == "string"
        ? `<v>${z(t)}</v>`
        : typeof t == "boolean"
          ? `<v>${t ? "1" : "0"}</v>`
          : `<v>${String(t)}</v>`;
}
function M0(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) {
    let n = t[e];
    if (!(!n || /\s/.test(n))) return n === "/";
  }
  return !1;
}
var Ry = C(() => {
  ue();
  fe();
});
function Ey(t, e, n) {
  let i = $(n ?? "").filter(([a]) => a !== "r" && a !== "t"),
    o = [["r", t]];
  (typeof e == "string"
    ? o.push(["t", "inlineStr"])
    : typeof e == "boolean" && o.push(["t", "b"]),
    o.push(...i));
  let s = W(o);
  if (e === null) return `<c ${s}/>`;
  if (typeof e == "string") {
    let l = e.trim() !== e ? ' xml:space="preserve"' : "";
    return `<c ${s}><is><t${l}>${z(e)}</t></is></c>`;
  }
  return typeof e == "boolean"
    ? `<c ${s}><v>${e ? "1" : "0"}</v></c>`
    : `<c ${s}><v>${String(e)}</v></c>`;
}
function Py(t, e, n, r) {
  let i = W(W0(t, e, n));
  if (!r || r.endsWith("/>")) return `<c ${i}/>`;
  let o = r.indexOf(">");
  if (o === -1) throw new y("Cell XML is missing opening tag");
  return `<c ${i}>${r.slice(o + 1)}`;
}
function Ay(t, e, n, r) {
  let o = $(r ?? "").filter(([u]) => u !== "r" && u !== "t"),
    s = [["r", t]];
  (typeof n == "string"
    ? s.push(["t", "str"])
    : typeof n == "boolean" && s.push(["t", "b"]),
    s.push(...o));
  let a = W(s),
    l = F0(n);
  return `<c ${a}><f>${z(e)}</f>${l}</c>`;
}
function Ny(t, e, n) {
  let { rowNumber: r, columnNumber: i } = be(e),
    o = t.rows.get(r);
  if (o) {
    if (o.selfClosing) {
      let u = `<row ${o.attributesSource}>${n}</row>`;
      return t.xml.slice(0, o.start) + u + t.xml.slice(o.end);
    }
    let l = L0(o, i);
    return t.xml.slice(0, l) + n + t.xml.slice(l);
  }
  let s = `<row r="${r}">${n}</row>`,
    a = Ci(t, r);
  return t.xml.slice(0, a) + s + t.xml.slice(a);
}
function Ci(t, e) {
  for (let n of t.rowNumbers)
    if (n > e) {
      let r = t.rows.get(n);
      if (!r) break;
      return r.start;
    }
  return t.sheetDataInnerEnd;
}
function Dy(t, e, n) {
  if (typeof t == "string") return e;
  if (n === void 0) throw new y(`Missing cell value for row ${t}`);
  return n;
}
function Ty(t, e, n, r) {
  if (typeof t == "string") {
    if (typeof e != "string") throw new y(`Invalid formula: ${String(e)}`);
    return { formula: e, formulaOptions: n ?? {} };
  }
  if (typeof n != "string") throw new y(`Missing formula for row ${t}`);
  return { formula: n, formulaOptions: r };
}
function W0(t, e, n = "") {
  let i = $(n).filter(([s]) => s !== "r" && s !== "s"),
    o = [["r", t]];
  return (e !== null && o.push(["s", String(e)]), o.push(...i), o);
}
function F0(t) {
  return t === null
    ? ""
    : typeof t == "string"
      ? `<v>${z(t)}</v>`
      : typeof t == "boolean"
        ? `<v>${t ? "1" : "0"}</v>`
        : `<v>${String(t)}</v>`;
}
function L0(t, e) {
  for (let n of t.cells) if (n.columnNumber > e) return n.start;
  return t.innerEnd;
}
var Iy = C(() => {
  ue();
  Je();
  fe();
});
function xi(t) {
  let { sheetViewTag: e } = Ri(t),
    n = e && e.innerXml !== null ? A(e.innerXml, "pane") : null;
  if (!n) return null;
  let r = k(n, "state");
  if (r && r !== "frozen" && r !== "frozenSplit") return null;
  let i = Number(k(n, "xSplit") ?? "0"),
    o = Number(k(n, "ySplit") ?? "0");
  return ((!Number.isFinite(i) || i < 0) && (!Number.isFinite(o) || o < 0)) ||
    (i === 0 && o === 0)
    ? null
    : {
        columnCount: Number.isFinite(i) ? i : 0,
        rowCount: Number.isFinite(o) ? o : 0,
        topLeftCell: k(n, "topLeftCell") ?? ne(o + 1, i + 1),
        activePane: Pl(k(n, "activePane")),
      };
}
function Wy(t) {
  let e = xi(t),
    n = O0(t);
  if (n.length === 0) return null;
  let r = e?.activePane ?? null;
  return (
    n.find((o) => o.pane === r) ??
    n.find((o) => o.activeCell !== null || o.range !== null) ??
    n[0] ??
    null
  );
}
function Fy(t, e, n) {
  let r = $0(e, n),
    i = U0(e, n),
    { sheetViewsTag: o, sheetViewTag: s } = Ri(t);
  if (!o) {
    let f = vt(t, My);
    return (
      t.slice(0, f) +
      `<sheetViews><sheetView workbookViewId="0">${r}${i}</sheetView></sheetViews>` +
      t.slice(f)
    );
  }
  if (!s)
    return G(
      t,
      o,
      `<sheetViews><sheetView workbookViewId="0">${r}${i}</sheetView></sheetViews>`,
    );
  let a = $(s.attributesSource);
  El(a, "workbookViewId", "0");
  let l = s.innerXml ?? "",
    u = Va(l, [...L(l, "pane"), ...L(l, "selection")]),
    c = W(a),
    d = `<sheetView${c ? ` ${c}` : ""}>${r}${i}${u}</sheetView>`;
  return Ro(t, o, s, d);
}
function Ly(t) {
  let { sheetViewsTag: e, sheetViewTag: n } = Ri(t);
  if (!e || !n) return t;
  let r = $(n.attributesSource);
  El(r, "workbookViewId", "0");
  let i = n.innerXml ?? "",
    o = A(i, "pane");
  if (!o) return t;
  let s = Pl(k(o, "activePane")),
    a = L(i, "selection"),
    l = a.map((h) => ({ attributes: $(h.attributesSource), xml: h.source })),
    u =
      l.find((h) => h.attributes.find(([p]) => p === "pane")?.[1] === s) ??
      l.find((h) =>
        h.attributes.some(([p]) => p === "activeCell" || p === "sqref"),
      ) ??
      l[0],
    c = u ? Tr(u.attributes.filter(([h]) => h !== "pane")) : "",
    d = Va(i, [o, ...a]),
    f = W(r),
    m = `<sheetView${f ? ` ${f}` : ""}>${c}${d}</sheetView>`;
  return Ro(t, e, n, m);
}
function $y(t, e, n) {
  let i = xi(t)?.activePane ?? null,
    o = Tr([...(i ? [["pane", i]] : []), ["activeCell", e], ["sqref", n]]),
    { sheetViewsTag: s, sheetViewTag: a } = Ri(t);
  if (!s) {
    let g = vt(t, My);
    return (
      t.slice(0, g) +
      `<sheetViews><sheetView workbookViewId="0">${o}</sheetView></sheetViews>` +
      t.slice(g)
    );
  }
  if (!a)
    return G(
      t,
      s,
      `<sheetViews><sheetView workbookViewId="0">${o}</sheetView></sheetViews>`,
    );
  let l = $(a.attributesSource);
  El(l, "workbookViewId", "0");
  let u = a.innerXml ?? "",
    c = L(u, "selection"),
    d = !1,
    f = 0,
    m = "";
  for (let g of c) {
    m += u.slice(f, g.start);
    let S = Pl(k(g, "pane"));
    (S === i || (!d && i === null && S === null)
      ? ((d = !0), (m += o))
      : (m += g.source),
      (f = g.end));
  }
  ((m += u.slice(f)), d || (m += o));
  let h = W(l),
    p = `<sheetView${h ? ` ${h}` : ""}>${m}</sheetView>`;
  return Ro(t, s, a, p);
}
function Uy(t) {
  let { sheetViewsTag: e, sheetViewTag: n } = Ri(t);
  if (!e || !n) return t;
  let r = $(n.attributesSource);
  El(r, "workbookViewId", "0");
  let i = n.innerXml ?? "",
    o = L(i, "selection");
  if (o.length === 0) return t;
  let s = Va(i, o),
    a = W(r),
    l = `<sheetView${a ? ` ${a}` : ""}>${s}</sheetView>`;
  return Ro(t, e, n, l);
}
function Ri(t) {
  let e = A(t, "sheetViews");
  return {
    sheetViewTag: e && e.innerXml !== null ? A(e.innerXml, "sheetView") : null,
    sheetViewsTag: e,
  };
}
function El(t, e, n) {
  t.some(([r]) => r === e) || t.push([e, n]);
}
function $0(t, e) {
  let n = [["state", "frozen"]];
  (t > 0 && n.push(["xSplit", String(t)]),
    e > 0 && n.push(["ySplit", String(e)]),
    n.push(["topLeftCell", ne(e + 1, t + 1)]));
  let r = B0(t, e);
  return (r && n.push(["activePane", r]), `<pane ${W(n)}/>`);
}
function U0(t, e) {
  let n = ne(e + 1, t + 1);
  return t > 0 && e > 0
    ? [
        Tr([["pane", "topRight"]]),
        Tr([["pane", "bottomLeft"]]),
        Tr([
          ["pane", "bottomRight"],
          ["activeCell", n],
          ["sqref", n],
        ]),
      ].join("")
    : t > 0
      ? Tr([
          ["pane", "topRight"],
          ["activeCell", n],
          ["sqref", n],
        ])
      : Tr([
          ["pane", "bottomLeft"],
          ["activeCell", n],
          ["sqref", n],
        ]);
}
function O0(t) {
  let { sheetViewTag: e } = Ri(t);
  return L(e?.innerXml ?? t, "selection").map((n) => {
    let r = k(n, "activeCell"),
      i = k(n, "sqref");
    return {
      activeCell: r ? re(r) : null,
      range: i ? et(i) : null,
      pane: Pl(k(n, "pane")),
    };
  });
}
function Tr(t) {
  return t.length === 0 ? "<selection/>" : `<selection ${W(t)}/>`;
}
function B0(t, e) {
  return t > 0 && e > 0
    ? "bottomRight"
    : t > 0
      ? "topRight"
      : e > 0
        ? "bottomLeft"
        : null;
}
function Pl(t) {
  return t === "bottomLeft" || t === "topRight" || t === "bottomRight"
    ? t
    : null;
}
var My,
  If = C(() => {
    ue();
    xe();
    fe();
    Je();
    At();
    My = [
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
  });
function Oy(t) {
  let e = t.length;
  for (; e > 0 && ze(t.charCodeAt(e - 1));) e -= 1;
  for (
    e > 0 && t.charCodeAt(e - 1) === 47 && (e -= 1);
    e > 0 && ze(t.charCodeAt(e - 1));
  )
    e -= 1;
  let n = 0;
  for (; n < e && ze(t.charCodeAt(n));) n += 1;
  return t.slice(n, e);
}
function V0(t, e, n, r) {
  return (
    Mf(t, e, n, "f") ||
    Mf(t, e, n, "v") ||
    (r === "inlineStr" && Mf(t, e, n, "is"))
  );
}
function By(t) {
  let e = t.length - 1;
  for (; e >= 0 && ze(t.charCodeAt(e));) e -= 1;
  return e >= 0 && t.charCodeAt(e) === 47;
}
function ze(t) {
  return t === 9 || t === 10 || t === 13 || t === 32;
}
function Ho(t) {
  let e = 0,
    n = 0;
  for (; n < t.length;) {
    let r = t.charCodeAt(n);
    if (r === 36) {
      n += 1;
      continue;
    }
    if ((r >= 97 && r <= 122 && (r -= 32), r < 65 || r > 90)) break;
    ((e = e * 26 + (r - 64)), (n += 1));
  }
  if (e === 0) throw new y(`Invalid cell address: ${t}`);
  return e;
}
function Al(t, e) {
  let n = e,
    r = 0;
  for (; r < t.length;) {
    let i = t.indexOf(n, r);
    if (i === -1) return;
    let o = i === 0 ? 32 : t.charCodeAt(i - 1);
    if (_0(o)) {
      let s = i + n.length;
      for (; s < t.length && ze(t.charCodeAt(s));) s += 1;
      if (t.charCodeAt(s) !== 61) {
        r = i + n.length;
        continue;
      }
      for (s += 1; s < t.length && ze(t.charCodeAt(s));) s += 1;
      let a = t.charCodeAt(s);
      if (a !== 34 && a !== 39) {
        r = i + n.length;
        continue;
      }
      let l = s + 1,
        u = t.indexOf(String.fromCharCode(a), l);
      return u === -1 ? void 0 : t.slice(l, u);
    }
    r = i + n.length;
  }
}
function Ir(t, e, n) {
  for (; n < e;) {
    let r = t.indexOf("<c", n);
    if (r === -1 || r >= e) return null;
    let i = t.charCodeAt(r + 2);
    if (!Vy(i)) {
      n = r + 2;
      continue;
    }
    let o = t.indexOf(">", r + 2);
    if (o === -1 || o > e) return null;
    let s = X0(t, r + 2, o),
      a = s.selfClosing ? o + 1 : t.indexOf("</c>", o + 1);
    if (!s.addressSource || a === -1) {
      n = o + 1;
      continue;
    }
    let l = s.selfClosing ? a : o + 1,
      u = a;
    return {
      addressSource: s.addressSource,
      columnNumber: Ho(s.addressSource),
      innerEnd: u,
      innerStart: l,
      logical: V0(t, l, u, s.rawType),
      nextCursor: s.selfClosing ? a : a + 4,
      rawType: s.rawType,
    };
  }
  return null;
}
function X0(t, e, n) {
  let r,
    i = null,
    o = e;
  for (; o < n;) {
    for (; o < n && ze(t.charCodeAt(o));) o += 1;
    if (o >= n || t.charCodeAt(o) === 47) break;
    let s = o;
    for (; o < n;) {
      let d = t.charCodeAt(o);
      if (d === 61 || d === 47 || ze(d)) break;
      o += 1;
    }
    let a = o - s;
    for (; o < n && ze(t.charCodeAt(o));) o += 1;
    if (o >= n || t.charCodeAt(o) !== 61) {
      for (; o < n && !ze(t.charCodeAt(o));) o += 1;
      continue;
    }
    for (o += 1; o < n && ze(t.charCodeAt(o));) o += 1;
    if (o >= n) break;
    let l = t.charCodeAt(o);
    if (l !== 34 && l !== 39) continue;
    let u = o + 1,
      c = t.indexOf(String.fromCharCode(l), u);
    if (c === -1 || c > n) break;
    if (a === 1) {
      let d = t.charCodeAt(s);
      d === 114 ? (r = t.slice(u, c)) : d === 116 && (i = t.slice(u, c));
    }
    o = c + 1;
  }
  return { addressSource: r, rawType: i, selfClosing: q0(t, e, n) };
}
function Mf(t, e, n, r) {
  let i = `<${r}`,
    o = e;
  for (; o < n;) {
    let s = t.indexOf(i, o);
    if (s === -1 || s >= n) return !1;
    let a = t.charCodeAt(s + i.length);
    if (Vy(a)) return !0;
    o = s + i.length;
  }
  return !1;
}
function q0(t, e, n) {
  let r = n - 1;
  for (; r >= e && ze(t.charCodeAt(r));) r -= 1;
  return r >= e && t.charCodeAt(r) === 47;
}
function Vy(t) {
  return t === 47 || t === 62 || ze(t);
}
function _0(t) {
  return t === 47 || ze(t);
}
var Xy = C(() => {
  ue();
});
function Uf(t) {
  Ff.delete(t);
}
function Ky(t) {
  let e = Of(t);
  if (!e.manifest) {
    let r = t
      .getSheetNames()
      .map((i) => ({ name: i, visibility: t.getSheetVisibility(i) }));
    e.manifest = {
      activeSheetName: r.length === 0 ? null : t.getActiveSheet().name,
      definedNames: t.getDefinedNames().map(zy),
      sheetCount: r.length,
      sheets: r,
      visibleSheetCount: r.filter((i) => i.visibility === "visible").length,
    };
  }
  return {
    activeSheetName: e.manifest.activeSheetName,
    definedNames: e.manifest.definedNames.map(zy),
    sheetCount: e.manifest.sheetCount,
    sheets: e.manifest.sheets.map((n) => ({ ...n })),
    visibleSheetCount: e.manifest.visibleSheetCount,
  };
}
function Hy(t, e, n) {
  Qy(n);
  let r = K0(t, e),
    i = Yy(n, r.usedBounds),
    o = new Map(),
    s = Lf(r.base.rowInfos, n.startRow, n.endRow),
    a = i1(t, r, s, n.startColumn, n.endColumn, o);
  if (!i.viewport)
    return {
      ...a1(
        e.name,
        i.requestedRange,
        i.sheetRange,
        i.rowCount,
        i.columnCount,
        r,
      ),
      cellAlignments: a.cellAlignments,
    };
  let l = i.viewport,
    u = Lf(r.base.rowInfos, l.clampedStartRow, l.clampedEndRow),
    c = n1(t, r.base.rowInfos, u, o),
    d = r1(t, r.columnDefinitions, l.clampedStartColumn, l.clampedEndColumn, o);
  return {
    autoFilter: tv(r.autoFilter),
    cellAlignments: a.cellAlignments,
    cells: a.cells,
    clampedRange: l.clampedRange,
    comments: Rl(
      r.comments,
      l.clampedStartRow,
      l.clampedEndRow,
      l.clampedStartColumn,
      l.clampedEndColumn,
    ).map((f) => ({ ...f })),
    columnAlignments: d.columnAlignments,
    columnCount: i.columnCount,
    columnStyleIds: d.columnStyleIds,
    columnWidths: d.columnWidths,
    freezePane: ev(r.freezePane),
    hiddenColumns: d.hiddenColumns,
    hiddenRows: c.hiddenRows,
    mergedRanges: r.mergedRanges
      .filter((f) =>
        c1(
          f,
          l.clampedStartRow,
          l.clampedEndRow,
          l.clampedStartColumn,
          l.clampedEndColumn,
        ),
      )
      .map((f) => f.ref),
    requestedRange: i.requestedRange,
    rowAlignments: c.rowAlignments,
    rowCount: i.rowCount,
    rowHeights: c.rowHeights,
    rowStyleIds: c.rowStyleIds,
    sheetName: e.name,
    sheetRange: i.sheetRange,
  };
}
function jy(t, e, n) {
  Qy(n);
  let r = z0(t, e),
    i = Yy(n, r.usedBounds);
  if (!i.viewport)
    return l1(
      e.name,
      i.requestedRange,
      i.sheetRange,
      i.rowCount,
      i.columnCount,
    );
  let o = i.viewport,
    s = Lf(r.rowInfos, o.clampedStartRow, o.clampedEndRow);
  return {
    cells: o1(t, r, s, o.clampedStartColumn, o.clampedEndColumn).cells,
    clampedRange: o.clampedRange,
    columnCount: i.columnCount,
    requestedRange: i.requestedRange,
    rowCount: i.rowCount,
    sheetName: e.name,
    sheetRange: i.sheetRange,
  };
}
function Yy(t, e) {
  let n = qe(t.startRow, t.startColumn, t.endRow, t.endColumn),
    r = e?.maxRow ?? 0,
    i = e?.maxColumn ?? 0,
    o = e ? qe(e.minRow, e.minColumn, e.maxRow, e.maxColumn) : null;
  if (r === 0 || i === 0 || t.startRow > r || t.startColumn > i)
    return {
      columnCount: i,
      requestedRange: n,
      rowCount: r,
      sheetRange: o,
      viewport: null,
    };
  let s = Math.max(1, Math.min(t.startRow, r)),
    a = Math.max(1, Math.min(t.endRow, r)),
    l = Math.max(1, Math.min(t.startColumn, i)),
    u = Math.max(1, Math.min(t.endColumn, i));
  return s > a || l > u
    ? {
        columnCount: i,
        requestedRange: n,
        rowCount: r,
        sheetRange: o,
        viewport: null,
      }
    : {
        columnCount: i,
        requestedRange: n,
        rowCount: r,
        sheetRange: o,
        viewport: {
          clampedEndColumn: u,
          clampedEndRow: a,
          clampedRange: qe(s, l, a, u),
          clampedStartColumn: l,
          clampedStartRow: s,
        },
      };
}
function Of(t) {
  let e = Ff.get(t);
  return (
    e ||
      ((e = { baseSheetCaches: new Map(), fullSheetCaches: new Map() }),
      Ff.set(t, e)),
    e
  );
}
function z0(t, e) {
  let n = Of(t),
    r = n.baseSheetCaches.get(e.path);
  return (r || ((r = Gy(t, e).base), n.baseSheetCaches.set(e.path, r)), r);
}
function K0(t, e) {
  let n = Of(t),
    r = n.fullSheetCaches.get(e.path);
  if (r) return r;
  let i = fw(t, e.path);
  if (i) {
    let a = i.rows.map((u) => {
        let c = Jy(u.cells);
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
      l = {
        sheetXml: i.sheetXml,
        rowInfos: a,
        usedBounds: Zy(a),
        preparedCells: new Map(i.rows.map((u) => [u.rowNumber, u.cells])),
      };
    return ((r = qy(e, l, new Map())), n.fullSheetCaches.set(e.path, r), r);
  }
  let o = n.baseSheetCaches.get(e.path),
    s;
  if (o) s = e1(o);
  else {
    let a = Gy(t, e, { collectSharedFormulaAnchors: !0 });
    ((o = a.base),
      (s = a.sharedFormulaAnchors),
      n.baseSheetCaches.set(e.path, o));
  }
  return ((r = qy(e, o, s)), n.fullSheetCaches.set(e.path, r), r);
}
function qy(t, e, n) {
  let r = e.sheetXml,
    i = t.getComments();
  return {
    base: e,
    autoFilter: Ao(r),
    columnDefinitions: cn(r).map((o) => ({
      hidden: g1(o.attributes),
      max: o.max,
      min: o.min,
      styleId: p1(o.attributes),
      width: b1(o.attributes),
    })),
    comments: i,
    freezePane: xi(r),
    mergedRanges: _o(r).map((o) => {
      let s = ee(o);
      return {
        endColumn: s.endColumn,
        endRow: s.endRow,
        ref: o,
        startColumn: s.startColumn,
        startRow: s.startRow,
      };
    }),
    sharedFormulaAnchors: n,
    usedBounds: J0(e.usedBounds, Cy(i)),
  };
}
function Gy(t, e, n = {}) {
  let r = t.readEntryText(e.path),
    i = new Map(),
    o = [],
    { sheetDataInnerEnd: s, sheetDataInnerStart: a } = H0(r),
    l = a,
    u = 0,
    c = !0;
  for (; l < s;) {
    let d = r.indexOf("<row", l);
    if (d === -1 || d >= s) break;
    let f = r.indexOf(">", d + 4);
    if (f === -1 || f >= s) break;
    let m = Yd(r.slice(d + 4, f)),
      h = m.selfClosing ? f + 1 : r.indexOf("</row>", f + 1);
    if (!m.rowNumberText || h === -1) {
      l = f + 1;
      continue;
    }
    let p = Number(m.rowNumberText),
      g = m.selfClosing ? h : f + 1,
      S = (m.selfClosing, h);
    (o.push(
      n.collectSharedFormulaAnchors
        ? Y0(t, r, g, S, m.attributesSource, m.selfClosing, p, i)
        : j0(r, g, S, m.attributesSource, m.selfClosing, p),
    ),
      p < u && (c = !1),
      (u = p),
      (l = m.selfClosing ? h : h + 6));
  }
  return (
    c || o.sort((d, f) => d.rowNumber - f.rowNumber),
    {
      base: { rowInfos: o, sheetXml: r, usedBounds: Zy(o) },
      sharedFormulaAnchors: i,
    }
  );
}
function H0(t) {
  let e = t.indexOf("<sheetData");
  if (e === -1) throw new y("Worksheet is missing <sheetData>");
  let n = t.indexOf(">", e),
    r = t.indexOf("</sheetData>", n + 1);
  if (n === -1 || r === -1) throw new y("Worksheet is missing <sheetData>");
  return { sheetDataInnerEnd: r, sheetDataInnerStart: n + 1 };
}
function j0(t, e, n, r, i, o) {
  if (i)
    return {
      attributesSource: r,
      innerEnd: n,
      innerStart: e,
      maxColumnNumber: 0,
      minColumnNumber: 0,
      rowNumber: o,
      used: !1,
    };
  let s = [],
    a = e,
    l = 0,
    u = !0,
    c = Ir(t, n, a);
  for (; c;)
    (s.push({ columnNumber: c.columnNumber, logical: c.logical }),
      c.columnNumber < l && (u = !1),
      (l = c.columnNumber),
      (a = c.nextCursor),
      (c = Ir(t, n, a)));
  u || s.sort((f, m) => f.columnNumber - m.columnNumber);
  let d = u1(s);
  return {
    attributesSource: r,
    innerEnd: n,
    innerStart: e,
    maxColumnNumber: d.maxColumnNumber,
    physicalMaxColumnNumber: s[s.length - 1]?.columnNumber ?? 0,
    minColumnNumber: s[0]?.columnNumber ?? 0,
    rowNumber: o,
    used: d.used,
  };
}
function Y0(t, e, n, r, i, o, s, a) {
  if (o)
    return {
      attributesSource: i,
      innerEnd: r,
      innerStart: n,
      maxColumnNumber: 0,
      minColumnNumber: 0,
      rowNumber: s,
      used: !1,
    };
  let l = [],
    u = n,
    c = 0,
    d = !0;
  for (; u < r;) {
    let m = e.indexOf("<c", u);
    if (m === -1 || m >= r) break;
    let h = e.indexOf(">", m + 2);
    if (h === -1 || h > r) break;
    let p = Wo(e.slice(m + 2, h)),
      g = p.selfClosing ? h + 1 : e.indexOf("</c>", h + 1);
    if (!p.addressSource || g === -1) {
      u = h + 1;
      continue;
    }
    let S = Ho(p.addressSource),
      b = Mo(
        t,
        p.rawType,
        p.styleIdText === void 0 ? null : Number(p.styleIdText),
        e,
        p.selfClosing ? g : h + 1,
        (p.selfClosing, g),
      );
    (l.push({ columnNumber: S, snapshot: b.snapshot }),
      G0(b.formulaAttributesSource, b.snapshot, s, S, a),
      S < c && (d = !1),
      (c = S),
      (u = p.selfClosing ? g : g + 4));
  }
  d || l.sort((m, h) => m.columnNumber - h.columnNumber);
  let f = Jy(l);
  return {
    attributesSource: i,
    innerEnd: r,
    innerStart: n,
    maxColumnNumber: f.maxColumnNumber,
    physicalMaxColumnNumber: l[l.length - 1]?.columnNumber ?? 0,
    minColumnNumber: l[0]?.columnNumber ?? 0,
    rowNumber: s,
    used: f.used,
  };
}
function G0(t, e, n, r, i) {
  let o = Bf(t);
  !o ||
    e.formula === null ||
    e.formula.length === 0 ||
    i.set(o.sharedIndex, { columnNumber: r, formula: e.formula, rowNumber: n });
}
function Jy(t) {
  if (t.length === 0) return { maxColumnNumber: 0, used: !1 };
  let e = -1;
  for (let r = t.length - 1; r >= 0; r -= 1)
    if ($f(t[r].snapshot)) {
      e = r;
      break;
    }
  if (e === -1) {
    let r = t[0].columnNumber;
    for (let i = 1; i < t.length; i += 1) {
      let o = t[i].columnNumber;
      if (o > r + 1) break;
      r = o;
    }
    return { maxColumnNumber: r, used: !1 };
  }
  let n = t[e].columnNumber;
  for (let r = e + 1; r < t.length; r += 1) {
    let i = t[r];
    if ($f(i.snapshot) || i.columnNumber > n + 1) break;
    n = i.columnNumber;
  }
  return { maxColumnNumber: n, used: !0 };
}
function Zy(t) {
  let e = Number.POSITIVE_INFINITY,
    n = 0,
    r = Number.POSITIVE_INFINITY,
    i = 0,
    o = !1;
  for (let s of t)
    (s.maxColumnNumber > 0 &&
      ((r = Math.min(r, s.minColumnNumber || s.maxColumnNumber)),
      (i = Math.max(i, s.maxColumnNumber))),
      s.used &&
        ((o = !0),
        (e = Math.min(e, s.rowNumber)),
        (n = Math.max(n, s.rowNumber))));
  return o ? { maxColumn: i, maxRow: n, minColumn: r, minRow: e } : null;
}
function J0(t, e) {
  return t
    ? e
      ? {
          maxColumn: Math.max(t.maxColumn, e.maxColumn),
          maxRow: Math.max(t.maxRow, e.maxRow),
          minColumn: Math.min(t.minColumn, e.minColumn),
          minRow: Math.min(t.minRow, e.minRow),
        }
      : t
    : e;
}
function Lf(t, e, n) {
  return { endExclusiveIndex: Q0(t, n), startIndex: Z0(t, e) };
}
function Z0(t, e) {
  let n = 0,
    r = t.length;
  for (; n < r;) {
    let i = Math.floor((n + r) / 2);
    t[i].rowNumber < e ? (n = i + 1) : (r = i);
  }
  return n;
}
function Q0(t, e) {
  let n = 0,
    r = t.length;
  for (; n < r;) {
    let i = Math.floor((n + r) / 2);
    t[i].rowNumber <= e ? (n = i + 1) : (r = i);
  }
  return n;
}
function e1(t) {
  let e = new Map();
  for (let n of t.rowInfos) {
    let r = n.innerStart;
    for (; r < n.innerEnd;) {
      let i = t.sheetXml.indexOf("<c", r);
      if (i === -1 || i >= n.innerEnd) break;
      let o = t.sheetXml.indexOf(">", i + 2);
      if (o === -1 || o > n.innerEnd) break;
      let s = Wo(t.sheetXml.slice(i + 2, o)),
        a = s.selfClosing ? o + 1 : t.sheetXml.indexOf("</c>", o + 1);
      if (!s.addressSource || a === -1) {
        r = o + 1;
        continue;
      }
      let l = Ho(s.addressSource),
        u = t1(t.sheetXml, s.selfClosing ? a : o + 1, (s.selfClosing, a));
      (u &&
        e.set(u.sharedIndex, {
          columnNumber: l,
          formula: u.formula,
          rowNumber: n.rowNumber,
        }),
        (r = s.selfClosing ? a : a + 4));
    }
  }
  return e;
}
function Bf(t) {
  if (t.length === 0 || Al(t, "t") !== "shared") return null;
  let e = Al(t, "si");
  return e ? { hasRef: Al(t, "ref") !== void 0, sharedIndex: e } : null;
}
function t1(t, e, n) {
  let r = t.indexOf("<f", e);
  if (r === -1 || r >= n) return null;
  let i = t.charCodeAt(r + 2);
  if (i !== 62 && i !== 47 && !ze(i)) return null;
  let o = t.indexOf(">", r + 2);
  if (o === -1 || o >= n) return null;
  let s = t.slice(r + 2, o);
  if (By(s)) return null;
  let a = Bf(Oy(s));
  if (!a) return null;
  let l = t.indexOf("</f>", o + 1);
  if (l === -1 || l >= n) return null;
  let u = t.slice(o + 1, l);
  return u.length === 0 ? null : { formula: K(u), sharedIndex: a.sharedIndex };
}
function n1(t, e, n, r) {
  let i = [],
    o = {},
    s = {},
    a = {};
  for (let l = n.startIndex; l < n.endExclusiveIndex; l += 1) {
    let u = e[l],
      c = pl(u.attributesSource);
    if (c !== null) {
      a[String(u.rowNumber)] = c;
      let f = Vf(t, c, r);
      f && (o[String(u.rowNumber)] = f);
    }
    let d = zo(u.attributesSource);
    (d !== null && (s[String(u.rowNumber)] = d),
      gl(u.attributesSource) && i.push(u.rowNumber));
  }
  return { hiddenRows: i, rowAlignments: o, rowHeights: s, rowStyleIds: a };
}
function r1(t, e, n, r, i) {
  let o = {},
    s = {},
    a = {},
    l = [],
    u = r - n + 1,
    c = new Array(u).fill(null),
    d = new Array(u).fill(null),
    f = new Array(u).fill(!1);
  for (let m of e) {
    let h = Math.max(m.min, n),
      p = Math.min(m.max, r);
    if (!(h > p))
      for (let g = h; g <= p; g += 1) {
        let S = g - n;
        ((c[S] = m.styleId), (d[S] = m.width), (f[S] = m.hidden));
      }
  }
  for (let m = n; m <= r; m += 1) {
    let h = m - n,
      p = c[h],
      g = d[h],
      S = f[h] ?? !1,
      b = Ze(m);
    if (p !== null) {
      s[b] = p;
      let w = Vf(t, p, i);
      w && (o[b] = w);
    }
    (g !== null && (a[b] = g), S && l.push(b));
  }
  return {
    columnAlignments: o,
    columnStyleIds: s,
    columnWidths: a,
    hiddenColumns: l,
  };
}
function i1(t, e, n, r, i, o) {
  let s = {},
    a = [],
    l = e.base;
  for (let u = n.startIndex; u < n.endExclusiveIndex; u += 1) {
    let c = l.rowInfos[u];
    if (
      c.minColumnNumber === 0 ||
      (c.physicalMaxColumnNumber ?? 0) < r ||
      c.minColumnNumber > i
    )
      continue;
    let d = l.preparedCells?.get(c.rowNumber);
    if (d) {
      for (let m of d) {
        if (m.columnNumber < r || m.columnNumber > i) continue;
        let h = Ze(m.columnNumber) + c.rowNumber;
        _y(t, m.snapshot, h, c.rowNumber, m.columnNumber, o, a, s);
      }
      continue;
    }
    let f = c.innerStart;
    for (; f < c.innerEnd;) {
      let m = l.sheetXml.indexOf("<c", f);
      if (m === -1 || m >= c.innerEnd) break;
      let h = l.sheetXml.indexOf(">", m + 2);
      if (h === -1 || h > c.innerEnd) break;
      let p = Wo(l.sheetXml.slice(m + 2, h)),
        g = p.selfClosing ? h + 1 : l.sheetXml.indexOf("</c>", h + 1);
      if (!p.addressSource || g === -1) {
        f = h + 1;
        continue;
      }
      let S = p.addressSource.toUpperCase(),
        b = Ho(p.addressSource);
      if (((f = p.selfClosing ? g : g + 4), b < r || b > i)) continue;
      let w = Mo(
          t,
          p.rawType,
          p.styleIdText === void 0 ? null : Number(p.styleIdText),
          l.sheetXml,
          p.selfClosing ? g : h + 1,
          (p.selfClosing, g),
        ),
        v = s1(
          w.formulaAttributesSource,
          w.snapshot,
          c.rowNumber,
          b,
          e.sharedFormulaAnchors,
        );
      _y(t, v, S, c.rowNumber, b, o, a, s);
    }
  }
  return { cellAlignments: s, cells: a };
}
function _y(t, e, n, r, i, o, s, a) {
  if (e.styleId !== null) {
    let l = Vf(t, e.styleId, o);
    l && (a[n] = l);
  }
  $f(e) &&
    s.push({
      address: n,
      columnNumber: i,
      rowNumber: r,
      exists: e.exists,
      error: e.error ? { ...e.error } : null,
      formula: e.formula,
      rawType: e.rawType,
      styleId: e.styleId,
      type: e.type,
      value: e.value,
      displayValue: d1(e),
    });
}
function o1(t, e, n, r, i) {
  let o = [];
  for (let s = n.startIndex; s < n.endExclusiveIndex; s += 1) {
    let a = e.rowInfos[s];
    if (
      a.maxColumnNumber === 0 ||
      a.maxColumnNumber < r ||
      a.minColumnNumber > i
    )
      continue;
    let l = a.innerStart,
      u = Ir(e.sheetXml, a.innerEnd, l);
    for (; u;) {
      if (((l = u.nextCursor), u.columnNumber < r || u.columnNumber > i)) {
        u = Ir(e.sheetXml, a.innerEnd, l);
        continue;
      }
      if (!u.logical) {
        u = Ir(e.sheetXml, a.innerEnd, l);
        continue;
      }
      let c = Mo(t, u.rawType, null, e.sheetXml, u.innerStart, u.innerEnd);
      (o.push({
        address: u.addressSource.toUpperCase(),
        columnNumber: u.columnNumber,
        rowNumber: a.rowNumber,
        value: c.snapshot.value,
      }),
        (u = Ir(e.sheetXml, a.innerEnd, l)));
    }
  }
  return { cells: o };
}
function s1(t, e, n, r, i) {
  let o = Bf(t);
  if (!o || o.hasRef || (e.formula !== null && e.formula.length > 0)) return e;
  let s = i.get(o.sharedIndex);
  return s
    ? {
        ...e,
        formula: Rr(s.formula, r - s.columnNumber, n - s.rowNumber),
        type: "formula",
      }
    : e;
}
function a1(t, e, n, r, i, o) {
  return {
    autoFilter: tv(o.autoFilter),
    cellAlignments: {},
    cells: [],
    clampedRange: null,
    comments: [],
    columnAlignments: {},
    columnCount: i,
    columnStyleIds: {},
    columnWidths: {},
    freezePane: ev(o.freezePane),
    hiddenColumns: [],
    hiddenRows: [],
    mergedRanges: [],
    requestedRange: e,
    rowAlignments: {},
    rowCount: r,
    rowHeights: {},
    rowStyleIds: {},
    sheetName: t,
    sheetRange: n,
  };
}
function l1(t, e, n, r, i) {
  return {
    cells: [],
    clampedRange: null,
    columnCount: i,
    requestedRange: e,
    rowCount: r,
    sheetName: t,
    sheetRange: n,
  };
}
function Qy(t) {
  if (
    (ae(t.startRow),
    ae(t.endRow),
    On(t.startColumn),
    On(t.endColumn),
    t.endRow < t.startRow)
  )
    throw new y(`Invalid row window: ${t.startRow}:${t.endRow}`);
  if (t.endColumn < t.startColumn)
    throw new y(`Invalid column window: ${t.startColumn}:${t.endColumn}`);
}
function $f(t) {
  return t.formula !== null || t.value !== null;
}
function u1(t) {
  if (t.length === 0) return { maxColumnNumber: 0, used: !1 };
  let e = -1;
  for (let r = t.length - 1; r >= 0; r -= 1)
    if (t[r].logical) {
      e = r;
      break;
    }
  if (e === -1) {
    let r = t[0].columnNumber;
    for (let i = 1; i < t.length; i += 1) {
      let o = t[i].columnNumber;
      if (o > r + 1) break;
      r = o;
    }
    return { maxColumnNumber: r, used: !1 };
  }
  let n = t[e].columnNumber;
  for (let r = e + 1; r < t.length; r += 1) {
    let i = t[r];
    if (i.logical || i.columnNumber > n + 1) break;
    n = i.columnNumber;
  }
  return { maxColumnNumber: n, used: !0 };
}
function c1(t, e, n, r, i) {
  return !(
    t.endRow < e ||
    t.startRow > n ||
    t.endColumn < r ||
    t.startColumn > i
  );
}
function d1(t) {
  return t.error
    ? t.error.text
    : t.value === null
      ? null
      : typeof t.value == "boolean"
        ? t.value
          ? "TRUE"
          : "FALSE"
        : String(t.value);
}
function zy(t) {
  return { ...t };
}
function Vf(t, e, n) {
  if (n.has(e)) return Wf(n.get(e) ?? null);
  let r = t.getStyle(e)?.alignment ?? null;
  return (n.set(e, r ? Wf(r) : null), Wf(r));
}
function ev(t) {
  return t ? { ...t } : null;
}
function Wf(t) {
  return t ? { ...t } : null;
}
function tv(t) {
  return t
    ? {
        columns: t.columns.map(f1),
        range: t.range,
        sortState:
          t.sortState === null
            ? null
            : t.sortState
              ? {
                  conditions: t.sortState.conditions.map((e) => ({ ...e })),
                  range: t.sortState.range,
                }
              : void 0,
      }
    : null;
}
function f1(t) {
  switch (t.kind) {
    case "values":
      return {
        columnNumber: t.columnNumber,
        includeBlank: t.includeBlank,
        kind: "values",
        values: [...t.values],
      };
    case "blank":
      return { ...t };
    case "custom":
      return {
        columnNumber: t.columnNumber,
        conditions: t.conditions.map(m1),
        join: t.join,
        kind: "custom",
      };
    case "dateGroup":
      return {
        columnNumber: t.columnNumber,
        items: t.items.map(h1),
        kind: "dateGroup",
      };
    case "color":
      return { ...t };
    case "dynamic":
      return { ...t };
    case "top10":
      return { ...t };
    case "icon":
      return { ...t };
  }
}
function m1(t) {
  return { ...t };
}
function h1(t) {
  return { ...t };
}
function p1(t) {
  let e = t.find(([r]) => r === "style")?.[1];
  if (e === void 0) return null;
  let n = Number(e);
  return Number.isInteger(n) ? n : null;
}
function g1(t) {
  let e = de(W(t), "hidden");
  return e === "1" || e === "true";
}
function b1(t) {
  let e = de(W(t), "width");
  if (e === void 0) return null;
  let n = Number(e);
  return Number.isFinite(n) ? n : null;
}
var Ff,
  Xf = C(() => {
    Oa();
    ue();
    Fo();
    gf();
    Je();
    Tf();
    If();
    Do();
    vf();
    ul();
    bi();
    fe();
    Xy();
    Ff = new WeakMap();
  });
function Nl(t, e) {
  let n = [],
    r = 0;
  for (let i of [...t.rows.values()].sort((o, s) => o.start - s.start))
    (n.push(t.xml.slice(r, i.start), e(i)), (r = i.end));
  return (n.push(t.xml.slice(r)), n.join(""));
}
function w1(t, e) {
  let n = new Map(t.rows),
    r = new Map();
  for (let i of e) {
    let o = r.get(i.rowNumber);
    (o ||
      ((o = new Map(
        (n.get(i.rowNumber)?.cells ?? []).map((s) => [s.columnNumber, s]),
      )),
      r.set(i.rowNumber, o)),
      i.kind === "delete"
        ? o.delete(i.columnNumber)
        : o.set(i.columnNumber, {
            columnNumber: i.columnNumber,
            snapshot: i.snapshot,
          }));
  }
  for (let [i, o] of r)
    n.set(i, {
      cells: [...o.values()].sort((s, a) => s.columnNumber - a.columnNumber),
      maxColumnNumber: 0,
    });
  return Hd(n, [...n.keys()]);
}
function qf(t) {
  return t.formula !== null || t.value !== null;
}
function S1(t, e) {
  if (e.conditions.length === 0)
    throw new y("sortRange requires at least one sort condition");
  let n = J(t),
    { startRow: r, endRow: i, startColumn: o, endColumn: s } = ee(n),
    a = e.hasHeaderRow ?? !0,
    l = a ? r + 1 : r;
  for (let c of e.conditions)
    if (c.columnNumber < o || c.columnNumber > s)
      throw new y(
        `Sort condition column ${c.columnNumber} is outside range ${n}`,
      );
  let u = [];
  for (let c = l; c <= i; c += 1) u.push(c);
  return {
    conditions: e.conditions.map((c) => ({ ...c })),
    dataStartRow: l,
    endColumn: s,
    endRow: i,
    hasHeaderRow: a,
    range: n,
    sourceRows: u,
    startColumn: o,
    startRow: r,
  };
}
function y1(t, e, n) {
  let r = new Map();
  for (let i = e.startColumn; i <= e.endColumn; i += 1) {
    let o = n(ne(t, i));
    r.set(i, { cellXml: o.cellXml, snapshot: o.snapshot });
  }
  return {
    cells: r,
    keySnapshots: e.conditions.map(
      (i) => r.get(i.columnNumber)?.snapshot ?? Dl(),
    ),
    originalIndex: t - e.dataStartRow,
    rowNumber: t,
  };
}
function v1(t, e, n) {
  for (let r = 0; r < n.length; r += 1) {
    let i = n[r],
      o = k1(t.keySnapshots[r], e.keySnapshots[r]);
    if (o !== 0) return i.descending ? -o : o;
  }
  return t.originalIndex - e.originalIndex;
}
function k1(t, e) {
  let n = nv(t),
    r = nv(e);
  return n || r
    ? n && r
      ? 0
      : n
        ? 1
        : -1
    : typeof t.value == "number" && typeof e.value == "number"
      ? t.value - e.value
      : typeof t.value == "boolean" && typeof e.value == "boolean"
        ? Number(t.value) - Number(e.value)
        : String(t.value).localeCompare(String(e.value), void 0, {
            numeric: !0,
            sensitivity: "base",
          });
}
function nv(t) {
  return (
    t.type === "missing" ||
    t.type === "blank" ||
    t.value === null ||
    t.value === ""
  );
}
function C1(t, e, n) {
  return t.formula === null
    ? { ...t }
    : Kf(Rr(t.formula, 0, n - e), t.error ? null : t.value, t.styleId, t.error);
}
function x1(t, e, n, r) {
  let i = A(t, "c");
  if (!i) return t;
  let o = n - e,
    s = $(i.attributesSource).map(([d, f]) =>
      d === "r" ? [d, ne(n, r)] : [d, f],
    ),
    a = `<c ${W(s)}`;
  if (!t.includes("</c>")) return `${a}/>`;
  let l = t.indexOf(">") + 1,
    u = t.lastIndexOf("</c>"),
    c = t.slice(l, u);
  return (
    (c = yt(c, "f", (d) => {
      let f = $(d.attributesSource).map(([h, p]) =>
          h !== "ref" ? [h, p] : [h, R1(p, 0, o)],
        ),
        m = Rr(K(d.innerXml ?? ""), 0, o);
      return me("f", f, z(m));
    })),
    `${a}>${c}</c>`
  );
}
function R1(t, e, n) {
  let r = J(t),
    { startRow: i, endRow: o, startColumn: s, endColumn: a } = ee(r);
  return qe(i + n, s + e, o + n, a + e);
}
function E1(t, e, n) {
  return yt(t, "hyperlink", (r) => {
    let i = $(r.attributesSource),
      o = i.findIndex(([u]) => u === "ref");
    if (o === -1) return r.source;
    let s = i[o]?.[1] ?? "",
      a = Hf(s, e, n),
      l = [...i];
    return (
      (l[o] = ["ref", a]),
      r.innerXml === null
        ? `<hyperlink ${W(l)}/>`
        : me("hyperlink", l, r.innerXml)
    );
  });
}
function P1(t, e, n) {
  return yt(t, "dataValidation", (r) => {
    let i = $(r.attributesSource),
      o = i.findIndex(([u]) => u === "sqref");
    if (o === -1) return r.source;
    let s = i[o]?.[1] ?? "",
      a = A1(s, e, n),
      l = [...i];
    return (
      (l[o] = ["sqref", a]),
      r.innerXml === null
        ? `<dataValidation ${W(l)}/>`
        : me("dataValidation", l, r.innerXml)
    );
  });
}
function A1(t, e, n) {
  return et(t)
    .split(/\s+/)
    .filter((r) => r.length > 0)
    .map((r) => Hf(r, e, n))
    .join(" ");
}
function Hf(t, e, n) {
  let r = J(t),
    i = ee(r);
  if (
    i.endColumn < e.startColumn ||
    i.startColumn > e.endColumn ||
    i.endRow < e.dataStartRow ||
    i.startRow > e.endRow
  )
    return r;
  if (
    i.startColumn < e.startColumn ||
    i.endColumn > e.endColumn ||
    i.startRow < e.dataStartRow ||
    i.endRow > e.endRow
  )
    throw new y(`Cannot sort ${e.range} while overlapping metadata range ${r}`);
  let o = [];
  for (let l = i.startRow; l <= i.endRow; l += 1) o.push(n.get(l) ?? l);
  let s = Math.min(...o),
    a = Math.max(...o);
  if (a - s + 1 !== o.length)
    throw new y(
      `Cannot sort ${e.range} because metadata range ${r} would become non-contiguous`,
    );
  return qe(s, i.startColumn, a, i.endColumn);
}
function N1(t, e) {
  let { rowNumber: n, columnNumber: r } = be(t);
  return (
    n >= e.dataStartRow &&
    n <= e.endRow &&
    r >= e.startColumn &&
    r <= e.endColumn
  );
}
function Dl() {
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
function D1(t, e) {
  return {
    exists: !0,
    error: null,
    formula: null,
    rawType:
      typeof t == "string" ? "inlineStr" : typeof t == "boolean" ? "b" : null,
    styleId: e,
    type:
      t === null
        ? "blank"
        : typeof t == "string"
          ? "string"
          : typeof t == "number"
            ? "number"
            : "boolean",
    value: t,
  };
}
function T1(t, e) {
  return t.exists
    ? {
        ...t,
        exists: !0,
        styleId: e,
        type: t.type === "missing" ? "blank" : t.type,
      }
    : {
        exists: !0,
        error: null,
        formula: null,
        rawType: null,
        styleId: e,
        type: "blank",
        value: null,
      };
}
function _f(t) {
  let e = [],
    n = new Set();
  for (let r of t)
    for (let i of Object.keys(r))
      i.length === 0 || n.has(i) || (n.add(i), e.push(i));
  return e;
}
function I1(t) {
  return t.length === 0 || t.every((e) => e === null || e === "");
}
function zf(t, e) {
  let { startRow: n, endRow: r, startColumn: i, endColumn: o } = ee(t);
  for (let s = n; s <= r; s += 1) for (let a = i; a <= o; a += 1) e(ne(s, a));
}
function rv(t, e) {
  if (t !== null && (!Number.isFinite(t) || t <= 0))
    throw new y(`Invalid ${e}: ${t}`);
}
function jo(t) {
  let e = t.length;
  for (; e > 0 && t[e - 1] === "";) e -= 1;
  return t.slice(0, e);
}
function M1(t) {
  return typeof t == "number"
    ? {
        format: "csv",
        headerRow: t,
        includeHeaders: !0,
        lineEnding: `
`,
      }
    : {
        ...t,
        headerRow: t.headerRow ?? 1,
        includeHeaders: t.includeHeaders ?? !0,
        lineEnding:
          t.lineEnding ??
          `
`,
      };
}
function iv(t) {
  return typeof t == "number"
    ? { headerRow: t, inferTypes: !0, trimHeaders: !0, trimValues: !1 }
    : {
        ...t,
        headerRow: t.headerRow ?? 1,
        inferTypes: t.inferTypes ?? !0,
        trimHeaders: t.trimHeaders ?? !0,
        trimValues: t.trimValues ?? !1,
      };
}
function W1(t, e) {
  let n = e.headerOrder;
  return !n || n.length === 0
    ? t.map((r) => ({ ...r }))
    : t.map((r) => {
        let i = {};
        for (let o of n) i[o] = Object.hasOwn(r, o) ? (r[o] ?? null) : null;
        for (let [o, s] of Object.entries(r)) Object.hasOwn(i, o) || (i[o] = s);
        return i;
      });
}
function F1(t) {
  return t === null
    ? ""
    : typeof t == "boolean"
      ? t
        ? "TRUE"
        : "FALSE"
      : String(t);
}
function L1(t) {
  if (t.length === 0) return null;
  if (t === "TRUE") return !0;
  if (t === "FALSE") return !1;
  let e = Number(t);
  return t.trim() !== "" && Number.isFinite(e) ? e : t;
}
function $1(t) {
  return /[",\n\r]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}
function U1(t) {
  let e = [],
    n = [],
    r = "",
    i = 0,
    o = !1;
  for (; i < t.length;) {
    let s = t[i];
    if (o) {
      if (s === '"') {
        if (t[i + 1] === '"') {
          ((r += '"'), (i += 2));
          continue;
        }
        ((o = !1), (i += 1));
        continue;
      }
      ((r += s), (i += 1));
      continue;
    }
    if (s === '"') {
      ((o = !0), (i += 1));
      continue;
    }
    if (s === ",") {
      (n.push(r), (r = ""), (i += 1));
      continue;
    }
    if (
      s ===
      `
`
    ) {
      (n.push(r), e.push(n), (n = []), (r = ""), (i += 1));
      continue;
    }
    if (s === "\r") {
      i += 1;
      continue;
    }
    ((r += s), (i += 1));
  }
  if (o) throw new y("Invalid CSV: unterminated quoted field");
  return ((r.length > 0 || n.length > 0) && (n.push(r), e.push(n)), e);
}
function O1(t) {
  let e = [],
    n = "",
    r = !1;
  for (let i = 0; i < t.length; i += 1) {
    let o = t[i];
    if (o === "'") {
      if (r && t[i + 1] === "'") {
        ((n += "''"), (i += 1));
        continue;
      }
      ((r = !r), (n += o));
      continue;
    }
    if (o === "," && !r) {
      (e.push(n), (n = ""));
      continue;
    }
    n += o;
  }
  return (
    n.length > 0 && e.push(n),
    e.map((i) => i.trim()).filter((i) => i.length > 0)
  );
}
function B1(t) {
  return /^\$?\d+:\$?\d+$/.test(t);
}
function V1(t) {
  return /^\$?[A-Z]+:\$?[A-Z]+$/i.test(t);
}
function ov(t) {
  let e = t.match(/^\$?(\d+):\$?(\d+)$/);
  if (!e) throw new y(`Invalid print title row reference: ${t}`);
  return `$${e[1]}:$${e[2]}`;
}
function sv(t) {
  let e = t.toUpperCase().match(/^\$?([A-Z]+):\$?([A-Z]+)$/);
  if (!e) throw new y(`Invalid print title column reference: ${t}`);
  return `$${e[1]}:$${e[2]}`;
}
function Kf(t, e, n, r = null) {
  return {
    exists: !0,
    error: r,
    formula: t,
    rawType:
      r !== null
        ? "e"
        : typeof e == "string"
          ? "str"
          : typeof e == "boolean"
            ? "b"
            : null,
    styleId: n,
    type: "formula",
    value: r?.text ?? e,
  };
}
function Yo(t) {
  let e = t.indexOf(">");
  if (e === -1) throw new y("Cell XML is missing opening tag");
  let n = t.slice(2, e),
    r = n.length;
  for (; r > 0 && /\s/.test(n[r - 1]);) r -= 1;
  if (r > 0 && n[r - 1] === "/")
    for (r -= 1; r > 0 && /\s/.test(n[r - 1]);) r -= 1;
  let i = 0;
  for (; i < r && /\s/.test(n[i]);) i += 1;
  return ((n = n.slice(i, r)), n);
}
function av(t, e) {
  let n = new Map();
  for (let o of e) {
    let s = n.get(o.rowNumber);
    s ? s.push(o) : n.set(o.rowNumber, [o]);
  }
  let r = t.xml,
    i = [...n.keys()].sort((o, s) => s - o);
  for (let o of i) {
    let s = n.get(o);
    if (!s) continue;
    let a = t.rows.get(o);
    if (!a) {
      let u = lv(o, `r="${o}"`, s);
      if (!u) continue;
      let c = Ci(t, o);
      r = r.slice(0, c) + u + r.slice(c);
      continue;
    }
    let l = X1(t.xml, a, s);
    r = r.slice(0, a.start) + l + r.slice(a.end);
  }
  return r;
}
function X1(t, e, n) {
  if (e.selfClosing)
    return lv(e.rowNumber, e.attributesSource, n) ?? t.slice(e.start, e.end);
  let r = t.slice(e.start, e.end),
    i = [...n].sort((o, s) => s.columnNumber - o.columnNumber);
  for (let o of i) {
    let s = e.cellsByColumn[o.columnNumber];
    if (s) {
      let l = s.start - e.start,
        u = s.end - e.start;
      r =
        o.kind === "delete"
          ? r.slice(0, l) + r.slice(u)
          : r.slice(0, l) + o.xml + r.slice(u);
      continue;
    }
    if (o.kind === "delete") continue;
    let a = q1(e, o.columnNumber) - e.start;
    r = r.slice(0, a) + o.xml + r.slice(a);
  }
  return af(r);
}
function lv(t, e, n) {
  let r = [...n]
    .filter((o) => o.kind === "set")
    .sort((o, s) => o.columnNumber - s.columnNumber)
    .map((o) => o.xml);
  return r.length === 0
    ? null
    : `<row ${e.length > 0 ? e : `r="${t}"`}>${r.join("")}</row>`;
}
function q1(t, e) {
  for (let n of t.cells) if (n.columnNumber > e) return n.start;
  return t.innerEnd;
}
function _1(t) {
  return t.error
    ? t.error.text
    : t.value === null
      ? null
      : typeof t.value == "boolean"
        ? t.value
          ? "TRUE"
          : "FALSE"
        : String(t.value);
}
var Go,
  Tl = C(() => {
    Oa();
    Wd();
    ue();
    sf();
    Fo();
    Je();
    kS();
    CS();
    YS();
    gf();
    ZS();
    oy();
    vf();
    Do();
    vy();
    ul();
    Tf();
    ff();
    pf();
    bi();
    Ry();
    Lo();
    Iy();
    At();
    If();
    Xf();
    ki();
    xe();
    fe();
    Go = class {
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
      constructor(e, n) {
        ((this.workbook = e),
          (this.name = n.name),
          (this.path = n.path),
          (this.relationshipId = n.relationshipId));
      }
      cell(e, n) {
        let r = Ce(e, n),
          i = this.cellHandles.get(r);
        return (i || ((i = new ko(this, r)), this.cellHandles.set(r, i)), i);
      }
      batch(e) {
        return this.workbook.batch(() => e(this));
      }
      getCell(e, n) {
        return typeof e == "number"
          ? this.readCellSnapshotByIndexes(e, n).value
          : this.readCellSnapshot(Ce(e, n)).value;
      }
      getDisplayValue(e, n) {
        let r =
          typeof e == "number"
            ? this.readCellSnapshotByIndexes(e, n)
            : this.readCellSnapshot(Ce(e, n));
        return _1(r);
      }
      getStyleId(e, n) {
        return typeof e == "number"
          ? this.readCellSnapshotByIndexes(e, n).styleId
          : this.readCellSnapshot(Ce(e, n)).styleId;
      }
      getStyle(e, n) {
        let r =
          typeof e == "number"
            ? this.readCellSnapshotByIndexes(e, n).styleId
            : this.readCellSnapshot(Ce(e, n)).styleId;
        return this.workbook.getStyle(r ?? 0);
      }
      getAlignment(e, n) {
        return (
          (typeof e == "number" ? this.getStyle(e, n) : this.getStyle(e))
            ?.alignment ?? null
        );
      }
      getFont(e, n) {
        let r = typeof e == "number" ? this.getStyle(e, n) : this.getStyle(e);
        return r ? this.workbook.getFont(r.fontId) : null;
      }
      getFill(e, n) {
        let r = typeof e == "number" ? this.getStyle(e, n) : this.getStyle(e);
        return r ? this.workbook.getFill(r.fillId) : null;
      }
      getBackgroundColor(e, n) {
        let r = typeof e == "number" ? this.getFill(e, n) : this.getFill(e);
        return !r || r.patternType !== "solid"
          ? null
          : (r.fgColor?.rgb ?? null);
      }
      getBorder(e, n) {
        let r = typeof e == "number" ? this.getStyle(e, n) : this.getStyle(e);
        return r ? this.workbook.getBorder(r.borderId) : null;
      }
      getNumberFormat(e, n) {
        let r = typeof e == "number" ? this.getStyle(e, n) : this.getStyle(e);
        return r ? this.workbook.getNumberFormat(r.numFmtId) : null;
      }
      getColumnStyleId(e) {
        let n = Qe(e);
        return ay(this.getSheetIndex().xml, n);
      }
      getColumnStyle(e) {
        let n = this.getColumnStyleId(e);
        return n === null ? null : this.workbook.getStyle(n);
      }
      getColumnHidden(e) {
        return ly(this.getSheetIndex().xml, Qe(e));
      }
      getColumnWidth(e) {
        return uy(this.getSheetIndex().xml, Qe(e));
      }
      getColumnWidths() {
        let e = {};
        for (let n of cn(this.getSheetIndex().xml)) {
          let r = n.attributes.find(([s]) => s === "width")?.[1],
            i = r === void 0 ? null : Number(r),
            o = i !== null && Number.isFinite(i) ? i : null;
          for (let s = n.min; s <= n.max; s += 1) {
            let a = Ze(s);
            if (o === null) {
              delete e[a];
              continue;
            }
            e[a] = o;
          }
        }
        return e;
      }
      copyStyle(e, n, r, i) {
        let { sourceAddress: o, targetAddress: s } = vS(e, n, r, i);
        this.setStyleId(s, this.getStyleId(o));
      }
      setStyle(e, n, r) {
        return typeof e == "number"
          ? this.cloneStyle(e, n, r)
          : this.cloneStyle(e, n ?? {});
      }
      setAlignment(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = ey(e, n, r),
          s = this.workbook.cloneStyle(this.getStyleId(i) ?? 0, {
            alignment: o,
            applyAlignment: o === null ? null : !0,
          });
        return (this.setStyleId(i, s), s);
      }
      setFont(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = ty(e, n, r),
          s = this.getStyleId(i) ?? 0,
          a = this.workbook.getStyle(s);
        if (!a) throw new y("Cell style not found");
        let l = this.workbook.cloneFont(a.fontId, o),
          u = this.workbook.cloneStyle(s, { fontId: l, applyFont: !0 });
        return (this.setStyleId(i, u), l);
      }
      setFill(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = ny(e, n, r),
          s = this.getStyleId(i) ?? 0,
          a = this.workbook.getStyle(s);
        if (!a) throw new y("Cell style not found");
        let l = this.workbook.cloneFill(a.fillId, o),
          u = this.workbook.cloneStyle(s, { fillId: l, applyFill: !0 });
        return (this.setStyleId(i, u), l);
      }
      setBackgroundColor(e, n, r) {
        let i = typeof e == "number" ? (r ?? null) : n,
          o =
            i === null
              ? { patternType: "none", fgColor: null, bgColor: null }
              : { patternType: "solid", fgColor: { rgb: i }, bgColor: null };
        return typeof e == "number"
          ? this.setFill(e, n, o)
          : this.setFill(e, o);
      }
      setBorder(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = ry(e, n, r),
          s = this.getStyleId(i) ?? 0,
          a = this.workbook.getStyle(s);
        if (!a) throw new y("Cell style not found");
        let l = this.workbook.cloneBorder(a.borderId, o),
          u = this.workbook.cloneStyle(s, { borderId: l, applyBorder: !0 });
        return (this.setStyleId(i, u), l);
      }
      setNumberFormat(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = typeof e == "number" ? (r ?? "") : n,
          s = this.getStyleId(i) ?? 0,
          a = this.workbook.ensureNumberFormat(o),
          l = this.workbook.cloneStyle(s, {
            numFmtId: a,
            applyNumberFormat: !0,
          });
        return (this.setStyleId(i, l), a);
      }
      cloneStyle(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = QS(e, n, r),
          s = this.workbook.cloneStyle(this.getStyleId(i) ?? 0, o);
        return (this.setStyleId(i, s), s);
      }
      rename(e) {
        this.workbook.renameSheet(this.name, e);
      }
      getFormula(e, n) {
        return typeof e == "number"
          ? this.readCellSnapshotByIndexes(e, n).formula
          : this.readCellSnapshot(Ce(e, n)).formula;
      }
      recalculate() {
        return hS(this.workbook, this);
      }
      recalculateCell(e, n) {
        let r = Ce(e, n);
        return mS(this.workbook, this, r);
      }
      get rowCount() {
        return this.getSheetIndex().usedBounds?.maxRow ?? 0;
      }
      get columnCount() {
        return this.getSheetIndex().usedBounds?.maxColumn ?? 0;
      }
      getHeaders(e = 1) {
        return (
          ae(e),
          this.getRow(e).map((n) => (typeof n == "string" ? n : ""))
        );
      }
      getRowStyleId(e) {
        return (ae(e), pl(this.getSheetIndex().rows.get(e)?.attributesSource));
      }
      getRowStyle(e) {
        let n = this.getRowStyleId(e);
        return n === null ? null : this.workbook.getStyle(n);
      }
      getRowHidden(e) {
        return (ae(e), gl(this.getSheetIndex().rows.get(e)?.attributesSource));
      }
      getRowHeight(e) {
        return (ae(e), zo(this.getSheetIndex().rows.get(e)?.attributesSource));
      }
      getRowHeights() {
        let e = {};
        for (let [n, r] of this.getSheetIndex().rows) {
          let i = zo(r.attributesSource);
          i !== null && (e[String(n)] = i);
        }
        return e;
      }
      getRow(e) {
        ae(e);
        let n = this.getSheetIndex().rows.get(e);
        if (!n || n.cells.length === 0) return [];
        let r = [],
          i = n.maxColumnNumber;
        for (let o = 1; o <= i; o += 1) r.push(this.getCell(e, o));
        return r;
      }
      getRowEntries(e) {
        return this.getPhysicalRowEntries(e).filter((n) => qf(n));
      }
      getPhysicalRowEntries(e) {
        ae(e);
        let n = this.getSheetIndex().rows.get(e);
        return n ? n.cells.map((r) => Oo(r)) : [];
      }
      getColumn(e) {
        let n = Qe(e),
          r = this.getSheetIndex(),
          i = r.rowNumbers
            .map((a) => r.rows.get(a)?.cellsByColumn[n])
            .filter((a) => a !== void 0);
        if (i.length === 0) return [];
        let o = [],
          s = i[i.length - 1].rowNumber;
        for (let a = 1; a <= s; a += 1) o.push(this.getCell(a, n));
        return o;
      }
      getColumnEntries(e) {
        return this.getPhysicalColumnEntries(e).filter((n) => qf(n));
      }
      getPhysicalColumnEntries(e) {
        let n = Qe(e),
          r = [],
          i = this.getSheetIndex();
        for (let o of i.rowNumbers) {
          let s = i.rows.get(o)?.cellsByColumn[n];
          s && r.push(Oo(s));
        }
        return r;
      }
      getRecords(e = 1) {
        let n = this.getRow(e),
          r = 0;
        for (let s = 0; s < n.length; s += 1) n[s] !== null && (r = s + 1);
        if (r === 0) return [];
        let i = [],
          o = this.getSheetIndex().rowNumbers.at(-1) ?? e;
        for (let s = e + 1; s <= o; s += 1) {
          let a = this.getRow(s);
          if (!a.some((c) => c !== null)) continue;
          let u = {};
          for (let c = 0; c < r; c += 1) {
            let d = n[c];
            typeof d != "string" || d.length === 0 || (u[d] = a[c] ?? null);
          }
          i.push(u);
        }
        return i;
      }
      getRecord(e, n = 1) {
        ae(e);
        let r = this.getRow(e);
        if (r.length === 0 || r.every((s) => s === null)) return null;
        let i = this.getRow(n),
          o = {};
        for (let s = 0; s < i.length; s += 1) {
          let a = i[s];
          typeof a != "string" || a.length === 0 || (o[a] = r[s] ?? null);
        }
        return o;
      }
      getRecordBy(e, n, r = 1) {
        let i = this.findRecordRow(e, n, r);
        return i === null ? null : this.getRecord(i, r);
      }
      findRecordBy(e, n, r = 1) {
        return this.getRecordBy(e, n, r);
      }
      toJson(e = 1) {
        return this.getRecords(e).map((n) => ({ ...n }));
      }
      fromJson(e, n = 1) {
        let r = iv(n),
          i = W1(e, r);
        if (r.mode === "append" || r.mode === "update" || r.mode === "upsert") {
          this.importRecords(i, r);
          return;
        }
        let o = r.headerOrder ?? _f(i);
        (o.length > 0 && this.setHeaders(o, r.headerRow),
          this.setRecords(i, r.headerRow));
      }
      toCsv(e = 1) {
        let n = M1(e),
          r = jo(this.getHeaders(n.headerRow));
        return r.length === 0
          ? ""
          : [
              ...(n.includeHeaders ? [r] : []),
              ...this.getRecords(n.headerRow).map((o) =>
                r.map((s) => F1(o[s] ?? null)),
              ),
            ]
              .map((o) => o.map((s) => $1(s)).join(","))
              .join(n.lineEnding);
      }
      fromCsv(e, n = 1) {
        let r = iv(n),
          i = U1(e);
        if (i.length === 0) return;
        let o = i[0].map((a) => (r.trimHeaders ? a.trim() : a)),
          s = i.slice(1).map((a) => {
            let l = {};
            for (let u = 0; u < o.length; u += 1) {
              let c = o[u];
              if (!c) continue;
              let d = a[u] ?? "",
                f = r.trimValues ? d.trim() : d;
              l[c] = r.inferTypes ? L1(f) : f.length === 0 ? null : f;
            }
            return l;
          });
        this.fromJson(s, { ...r, headerOrder: r.headerOrder ?? o });
      }
      exportRecords(e = {}) {
        let n = e.headerRow ?? 1;
        return (e.format ?? "json") === "csv" ? this.toCsv(e) : this.toJson(n);
      }
      importRecords(e, n = {}) {
        let r = n.headerRow ?? 1,
          i = n.mode ?? "replace",
          o = _f(e);
        if (i === "replace")
          return (
            this.fromJson(e, r),
            {
              headers: o.length > 0 ? o : jo(this.getHeaders(r)),
              imported: e.length,
              inserted: e.length,
              mode: i,
              rowCount: this.getRecords(r).length,
              updated: 0,
            }
          );
        if (i === "append")
          return (
            this.addRecords(e, r),
            {
              headers: jo(this.getHeaders(r)),
              imported: e.length,
              inserted: e.length,
              mode: i,
              rowCount: this.getRecords(r).length,
              updated: 0,
            }
          );
        let s = n.keyField;
        if (!s) throw new y(`importRecords with mode=${i} requires keyField`);
        if (i === "update") {
          let u = 0;
          return (
            this.batch((c) => {
              for (let d of e) c.updateRecordBy(s, d, r).updated && (u += 1);
            }),
            {
              headers: jo(this.getHeaders(r)),
              imported: e.length,
              inserted: 0,
              mode: i,
              rowCount: this.getRecords(r).length,
              updated: u,
            }
          );
        }
        let a = 0,
          l = 0;
        return (
          this.batch((u) => {
            for (let c of e)
              u.upsertRecord(s, c, r).inserted ? (a += 1) : (l += 1);
          }),
          {
            headers: jo(this.getHeaders(r)),
            imported: e.length,
            inserted: a,
            mode: i,
            rowCount: this.getRecords(r).length,
            updated: l,
          }
        );
      }
      syncRecords(e, n = {}) {
        return this.importRecords(e, {
          ...n,
          mode: n.mode ?? (n.keyField ? "upsert" : "replace"),
        });
      }
      getPrintArea() {
        return this.workbook.getDefinedName("_xlnm.Print_Area", this.name);
      }
      setPrintArea(e) {
        if (e === null)
          return (
            this.workbook.deleteDefinedName("_xlnm.Print_Area", this.name),
            null
          );
        let n = J(e);
        return (
          this.workbook.setDefinedName("_xlnm.Print_Area", n, {
            scope: this.name,
          }),
          n
        );
      }
      getPrintTitles() {
        let e = this.workbook.getDefinedName("_xlnm.Print_Titles", this.name);
        if (!e) return { columns: null, rows: null };
        let n = { columns: null, rows: null };
        for (let r of O1(e)) {
          let i = r.indexOf("!"),
            o = i === -1 ? r : r.slice(i + 1);
          B1(o) ? (n.rows = ov(o)) : V1(o) && (n.columns = sv(o));
        }
        return n;
      }
      setPrintTitles(e) {
        let n = e.rows === void 0 ? this.getPrintTitles().rows : e.rows,
          r = e.columns === void 0 ? this.getPrintTitles().columns : e.columns,
          i = [],
          o = {
            columns: r == null ? null : sv(r),
            rows: n == null ? null : ov(n),
          };
        return (
          n != null && i.push(`${il(this.name)}!${o.rows}`),
          r != null && i.push(`${il(this.name)}!${o.columns}`),
          i.length === 0
            ? (this.workbook.deleteDefinedName("_xlnm.Print_Titles", this.name),
              { columns: null, rows: null })
            : (this.workbook.setDefinedName("_xlnm.Print_Titles", i.join(","), {
                scope: this.name,
              }),
              o)
        );
      }
      getProtection() {
        return DS(this.getSheetIndex().xml);
      }
      protect(e = {}) {
        let n = this.getSheetIndex().xml,
          r = TS(n, e);
        return (r !== n && this.writeSheetXml(r), this.getProtection());
      }
      unprotect() {
        let e = this.getSheetIndex().xml,
          n = IS(e);
        n !== e && this.writeSheetXml(n);
      }
      getRange(e) {
        let { startRow: n, endRow: r, startColumn: i, endColumn: o } = ee(e),
          s = [];
        for (let a = n; a <= r; a += 1) {
          let l = [];
          for (let u = i; u <= o; u += 1) l.push(this.getCell(ne(a, u)));
          s.push(l);
        }
        return s;
      }
      setRangeStyle(e, n) {
        this.batch((r) => {
          zf(e, (i) => {
            r.setStyle(i, n);
          });
        });
      }
      setRangeNumberFormat(e, n) {
        this.batch((r) => {
          zf(e, (i) => {
            r.setNumberFormat(i, n);
          });
        });
      }
      setRangeBackgroundColor(e, n) {
        this.batch((r) => {
          zf(e, (i) => {
            r.setBackgroundColor(i, n);
          });
        });
      }
      copyRangeStyle(e, n) {
        let r = ee(e),
          i = ee(n),
          o = r.endRow - r.startRow,
          s = r.endColumn - r.startColumn,
          a = i.endRow - i.startRow,
          l = i.endColumn - i.startColumn;
        if (o !== a || s !== l)
          throw new y("Source and target ranges must have the same shape");
        this.batch((u) => {
          for (let c = 0; c <= o; c += 1)
            for (let d = 0; d <= s; d += 1)
              u.copyStyle(
                r.startRow + c,
                r.startColumn + d,
                i.startRow + c,
                i.startColumn + d,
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
        let e = this.getSheetIndex();
        for (let n of e.rowNumbers) {
          let r = e.rows.get(n);
          if (r) for (let i of r.cells) qf(i.snapshot) && (yield Oo(i));
        }
      }
      *iterPhysicalCellEntries() {
        let e = this.getSheetIndex();
        for (let n of e.rowNumbers) {
          let r = e.rows.get(n);
          if (r) for (let i of r.cells) yield Oo(i);
        }
      }
      getRangeRef() {
        return dl(this.getSheetIndex().usedBounds);
      }
      getPhysicalRangeRef() {
        return dl(this.getPhysicalBounds());
      }
      readWindow(e, n) {
        return (
          this.ensureReadableState(),
          n?.mode === "value"
            ? jy(this.workbook, this, e)
            : Hy(this.workbook, this, e)
        );
      }
      readValueWindow(e) {
        return this.readWindow(e, { mode: "value" });
      }
      *iterWindowCells(e) {
        for (let n of this.readWindow(e).cells) yield n;
      }
      *iterValueWindowCells(e) {
        for (let n of this.readValueWindow(e).cells) yield n;
      }
      *iterWindowRows(e) {
        let n = this.readWindow(e);
        if (!n.clampedRange) return;
        let { startRow: r, endRow: i } = ee(n.clampedRange),
          o = new Set(n.hiddenRows);
        for (let s = r; s <= i; s += 1)
          yield {
            alignment: n.rowAlignments[String(s)] ?? null,
            height: n.rowHeights[String(s)] ?? null,
            hidden: o.has(s),
            rowNumber: s,
            styleId: n.rowStyleIds[String(s)] ?? null,
          };
      }
      *iterWindowColumns(e) {
        let n = this.readWindow(e);
        if (!n.clampedRange) return;
        let { startColumn: r, endColumn: i } = ee(n.clampedRange),
          o = new Set(n.hiddenColumns);
        for (let s = r; s <= i; s += 1) {
          let a = Ze(s);
          yield {
            alignment: n.columnAlignments[a] ?? null,
            columnLabel: a,
            columnNumber: s,
            hidden: o.has(a),
            styleId: n.columnStyleIds[a] ?? null,
            width: n.columnWidths[a] ?? null,
          };
        }
      }
      getMergedRanges() {
        return _o(this.getSheetIndex().xml);
      }
      getAutoFilter() {
        return xS(this.getSheetIndex().xml);
      }
      getAutoFilterDefinition() {
        return Ao(this.getSheetIndex().xml);
      }
      getFreezePane() {
        return xi(this.getSheetIndex().xml);
      }
      getPhysicalBounds() {
        let e = this.getSheetIndex(),
          n = Number.POSITIVE_INFINITY,
          r = 0,
          i = Number.POSITIVE_INFINITY,
          o = 0,
          s = !1;
        for (let a of e.rowNumbers) {
          let l = e.rows.get(a);
          !l ||
            l.cells.length === 0 ||
            ((s = !0),
            (n = Math.min(n, a)),
            (r = Math.max(r, a)),
            (i = Math.min(
              i,
              l.cells[0]?.columnNumber ?? Number.POSITIVE_INFINITY,
            )),
            (o = Math.max(o, l.cells[l.cells.length - 1]?.columnNumber ?? 0)));
        }
        return s ? { minRow: n, maxRow: r, minColumn: i, maxColumn: o } : null;
      }
      getSelection() {
        return Wy(this.getSheetIndex().xml);
      }
      getDataValidations() {
        return ES(this.getSheetIndex().xml);
      }
      getDataValidation(e) {
        let n = et(e);
        return this.getDataValidations().find((r) => r.range === n) ?? null;
      }
      getTables(e) {
        let n = this.getTableReferences();
        return e?.includeAutoFilter !== !0
          ? BS(n, (r) => this.workbook.readEntryText(r))
          : n
              .map((r) => {
                let i = this.workbook.readEntryText(r.path),
                  o = Bo(i, r.path);
                return o ? { ...o, autoFilter: Ka(i) } : null;
              })
              .filter((r) => r !== null);
      }
      getTable(e) {
        let n = this.tryGetTable(e);
        if (!n) throw new y(`Table not found: ${e}`);
        return n;
      }
      tryGetTable(e) {
        if (!this.findTableReferenceByName(e)) return null;
        let r = () => {
          let i = this.findTableReferenceByName(e);
          if (!i) throw new y(`Table not found: ${e}`);
          let o = this.workbook.readEntryText(i.path),
            s = Bo(o, i.path);
          if (!s) throw new y(`Invalid table metadata: ${i.path}`);
          return { metadata: s, tableReference: i, tableXml: o };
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
          getAutoFilterDefinition: () => Ka(r().tableXml),
          setAutoFilterDefinition: (i) => {
            let { metadata: o, tableXml: s, tableReference: a } = r();
            if (J(i.range) !== o.range)
              throw new y(
                `Table autoFilter range must match table range: ${J(i.range)} !== ${o.range}`,
              );
            let l = Od(s, i);
            l !== s && this.workbook.writeEntryText(a.path, l);
          },
          setAutoFilterColumn: (i) => {
            let { tableXml: o, tableReference: s } = r(),
              a = Cw(o, i);
            a !== o && this.workbook.writeEntryText(s.path, a);
          },
          clearAutoFilterColumns: (i) => {
            let { tableXml: o, tableReference: s } = r(),
              a = xw(o, i);
            a !== o && this.workbook.writeEntryText(s.path, a);
          },
        };
      }
      getComments() {
        this.ensureReadableState();
        let e = Ko(
          this.workbook.readEntryText(this.path),
          this.path,
          this.readSheetRelationshipsXml(),
        );
        return !e.commentsPath ||
          !this.workbook.listEntries().includes(e.commentsPath)
          ? []
          : kl(this.workbook.readEntryText(e.commentsPath)).comments;
      }
      getComment(e) {
        let n = re(e);
        return this.getComments().find((r) => r.address === n) ?? null;
      }
      comment(e) {
        return this.getComment(e);
      }
      getCommentsInRange(e) {
        let { startRow: n, endRow: r, startColumn: i, endColumn: o } = ee(e);
        return Rl(this.getComments(), n, r, i, o);
      }
      getHyperlinks() {
        return MS(
          this.getSheetIndex().xml,
          WS(this.readSheetRelationshipsXml()),
        );
      }
      getHyperlink(e) {
        let n = re(e);
        return this.getHyperlinks().find((r) => r.address === n) ?? null;
      }
      hyperlink(e) {
        return this.getHyperlink(e);
      }
      setHyperlink(e, n, r = {}) {
        let i = re(e);
        r.text !== void 0 && this.setCell(i, r.text);
        let o = HS(
          this.getSheetIndex().xml,
          this.readSheetRelationshipsXml(),
          i,
          n,
          r,
        );
        (this.writeSheetXml(o.sheetXml),
          this.writeSheetRelationshipsXml(o.relationshipsXml));
      }
      removeHyperlink(e) {
        let n = re(e),
          r = this.getSheetIndex().xml,
          i = this.readSheetRelationshipsXml(),
          o = jS(r, i, n);
        (o.sheetXml !== r && this.writeSheetXml(o.sheetXml),
          o.relationshipsXml !== i &&
            this.writeSheetRelationshipsXml(o.relationshipsXml));
      }
      clearHyperlinks() {
        for (let e of this.getHyperlinks()) this.removeHyperlink(e.address);
      }
      setComment(e, n, r = {}) {
        let i = re(e),
          o = this.getSheetIndex().xml,
          s = o,
          a = this.readSheetRelationshipsXml(),
          l = this.readContentTypesXml(),
          u = this.workbook.listEntries(),
          c = Ko(o, this.path, a),
          d =
            c.commentsPath && u.includes(c.commentsPath)
              ? kl(this.workbook.readEntryText(c.commentsPath)).comments
              : [],
          f = d.find((S) => S.address === i) ?? null,
          m = [
            ...d.filter((S) => S.address !== i),
            {
              address: i,
              author: r.author ?? f?.author ?? d[0]?.author ?? "fastxlsx",
              text: n,
            },
          ].sort((S, b) => ln(S.address, b.address)),
          h = c.commentsPath;
        if (!h) {
          h = Pf(u);
          let S = Vn(a);
          ((a = Vo(a, S, yl, yi(this.path, h))), (l = ml(l, h, kf)));
        }
        let p = c.legacyDrawingRelationshipId,
          g = c.vmlPath;
        return (
          (!p || !g) &&
            ((p = c.legacyDrawingRelationshipId ?? Vn(a)),
            (g = c.vmlPath ?? Af(u)),
            (a = Xo(a, p, vl, yi(this.path, g))),
            (s = xf(s, p)),
            (l = Ef(l, "vml", Cf))),
          this.workbook.writeEntryText(h, Cl(m)),
          this.workbook.writeEntryText(g, xl(m)),
          s !== o && this.writeSheetXml(s),
          a !== this.readSheetRelationshipsXml() &&
            this.writeSheetRelationshipsXml(a),
          l !== this.readContentTypesXml() && this.writeContentTypesXml(l),
          {
            address: i,
            author: r.author ?? f?.author ?? d[0]?.author ?? "fastxlsx",
            text: n,
          }
        );
      }
      setComments(e) {
        return (
          this.clearComments(),
          e.map((n) =>
            this.setComment(n.address, n.text, { author: n.author ?? void 0 }),
          )
        );
      }
      removeComment(e) {
        let n = re(e),
          r = this.getSheetIndex().xml,
          i = this.readSheetRelationshipsXml(),
          o = Ko(r, this.path, i);
        if (
          !o.commentsPath ||
          !this.workbook.listEntries().includes(o.commentsPath)
        )
          return;
        let s = kl(this.workbook.readEntryText(o.commentsPath)).comments,
          a = s.filter((d) => d.address !== n);
        if (a.length === s.length) return;
        if (a.length > 0) {
          (this.workbook.writeEntryText(o.commentsPath, Cl(a)),
            o.vmlPath && this.workbook.writeEntryText(o.vmlPath, xl(a)));
          return;
        }
        let l = i,
          u = r,
          c = this.readContentTypesXml();
        (this.workbook.removeEntry(o.commentsPath),
          (c = qo(c, o.commentsPath)),
          o.commentsRelationshipId && (l = Gt(l, o.commentsRelationshipId)),
          o.vmlPath && this.workbook.removeEntry(o.vmlPath),
          o.vmlRelationshipId && (l = Gt(l, o.vmlRelationshipId)),
          (u = Rf(u)),
          u !== r && this.writeSheetXml(u),
          l !== i && this.writeSheetRelationshipsXml(l),
          c !== this.readContentTypesXml() && this.writeContentTypesXml(c));
      }
      clearComments() {
        for (let e of this.getComments()) this.removeComment(e.address);
      }
      setAutoFilter(e) {
        let n = J(e),
          r = Sw(this.getSheetIndex().xml, n);
        r !== this.getSheetIndex().xml && this.writeSheetXml(r);
      }
      setAutoFilterDefinition(e) {
        let n = Ud(this.getSheetIndex().xml, e);
        n !== this.getSheetIndex().xml && this.writeSheetXml(n);
      }
      setAutoFilterColumn(e) {
        let n = vw(this.getSheetIndex().xml, e);
        n !== this.getSheetIndex().xml && this.writeSheetXml(n);
      }
      clearAutoFilterColumns(e) {
        let n = kw(this.getSheetIndex().xml, e);
        n !== this.getSheetIndex().xml && this.writeSheetXml(n);
      }
      removeAutoFilter() {
        let e = RS(this.getSheetIndex().xml);
        e !== this.getSheetIndex().xml && this.writeSheetXml(e);
      }
      clearAutoFilter() {
        this.removeAutoFilter();
      }
      freezePane(e, n = 0) {
        yS(e, n);
        let r = Fy(this.getSheetIndex().xml, e, n);
        r !== this.getSheetIndex().xml && this.writeSheetXml(r);
      }
      unfreezePane() {
        let e = Ly(this.getSheetIndex().xml);
        e !== this.getSheetIndex().xml && this.writeSheetXml(e);
      }
      setSelection(e, n = e) {
        let r = re(e),
          i = et(n),
          o = $y(this.getSheetIndex().xml, r, i);
        o !== this.getSheetIndex().xml && this.writeSheetXml(o);
      }
      clearSelection() {
        let e = Uy(this.getSheetIndex().xml);
        e !== this.getSheetIndex().xml && this.writeSheetXml(e);
      }
      setDataValidation(e, n = {}) {
        let r = et(e),
          i = AS(this.getSheetIndex().xml, PS(r, n), r);
        i !== this.getSheetIndex().xml && this.writeSheetXml(i);
      }
      clearDataValidations() {
        for (let e of this.getDataValidations())
          this.removeDataValidation(e.range);
      }
      removeDataValidation(e) {
        let n = et(e),
          r = NS(this.getSheetIndex().xml, n);
        r !== this.getSheetIndex().xml && this.writeSheetXml(r);
      }
      addTable(e, n = {}) {
        let r = J(e),
          i = this.getTables(),
          o = n.name ?? qS(this.workbook.listEntries());
        if ((_S(o), i.some((c) => c.name === o || c.displayName === o)))
          throw new y(`Table already exists: ${o}`);
        let s = VS(this.workbook.listEntries()),
          a = XS(this.workbook.listEntries(), (c) =>
            this.workbook.readEntryText(c),
          ),
          l = Vn(this.readSheetRelationshipsXml()),
          u = zS(r, a, o, this.getRange(r)[0] ?? []);
        return (
          this.workbook.writeEntryText(s, u),
          this.writeSheetRelationshipsXml(
            Vo(this.readSheetRelationshipsXml(), l, OS, yi(this.path, s)),
          ),
          this.writeSheetXml(KS(this.getSheetIndex().xml, l)),
          this.writeContentTypesXml(ml(this.readContentTypesXml(), s, US)),
          { name: o, displayName: o, range: r, path: s }
        );
      }
      removeTable(e) {
        let n = mf(
          this.getTableReferences(),
          (r) => this.workbook.readEntryText(r),
          e,
        );
        if (!n) throw new y(`Table not found: ${e}`);
        (this.writeSheetXml(hf(this.getSheetIndex().xml, [n.relationshipId])),
          this.writeSheetRelationshipsXml(
            Gt(this.readSheetRelationshipsXml(), n.relationshipId),
          ),
          this.writeContentTypesXml(qo(this.readContentTypesXml(), n.path)),
          this.workbook.removeEntry(n.path));
      }
      insertRow(e, n = 1) {
        (ae(e), Uo(n));
        let r = this.getSheetIndex(),
          i = this.getComments(),
          o = r.xml,
          s = this.getMergedRanges().map((a) => Vw(a, e, n));
        ((o = Nl(r, (a) => _d(r.xml, a, this.name, 0, 0, e, n))),
          (o = un(o, s)),
          (o = To(o, 0, 0, e, n, "shift")),
          this.writeSheetXml(o),
          this.syncReferencedFormulasInOtherSheets((a) =>
            pi(a, this.name, 0, 0, e, n, !1),
          ),
          this.workbook.rewriteDefinedNamesForSheetStructure(
            this.name,
            0,
            0,
            e,
            n,
            "shift",
          ),
          this.updateTableReferences(0, 0, e, n, "shift"),
          i.length > 0 && this.writeComments(Nf(i, 0, 0, e, n)));
      }
      insertColumn(e, n = 1) {
        let r = Qe(e);
        Uo(n);
        let i = this.getSheetIndex(),
          o = this.getComments(),
          s = i.xml,
          a = this.getMergedRanges().map((l) => Bw(l, r, n));
        ((s = Nl(i, (l) =>
          l.selfClosing || l.cells.length === 0
            ? i.xml.slice(l.start, l.end)
            : _d(i.xml, l, this.name, r, n, 0, 0),
        )),
          (s = un(s, a)),
          (s = Sf(s, r, n, "shift")),
          (s = To(s, r, n, 0, 0, "shift")),
          this.writeSheetXml(s),
          this.syncReferencedFormulasInOtherSheets((l) =>
            pi(l, this.name, r, n, 0, 0, !1),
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
          o.length > 0 && this.writeComments(Nf(o, r, n, 0, 0)));
      }
      deleteRow(e, n = 1) {
        (ae(e), Uo(n));
        let r = this.getSheetIndex(),
          i = this.getComments(),
          o = e + n - 1,
          s = r.xml,
          a = this.getMergedRanges()
            .map((l) => qw(l, e, n))
            .filter((l) => l !== null);
        ((s = Nl(r, (l) =>
          l.rowNumber >= e && l.rowNumber <= o
            ? ""
            : Uw(r.xml, l, this.name, e, n),
        )),
          (s = un(s, a)),
          (s = To(s, 0, 0, e, n, "delete")),
          this.writeSheetXml(s),
          this.syncReferencedFormulasInOtherSheets((l) =>
            gi(l, this.name, 0, 0, e, n, !1),
          ),
          this.workbook.rewriteDefinedNamesForSheetStructure(
            this.name,
            0,
            0,
            e,
            n,
            "delete",
          ),
          this.updateTableReferences(0, 0, e, n, "delete"),
          i.length > 0 && this.writeComments(Df(i, 0, 0, e, n)));
      }
      deleteColumn(e, n = 1) {
        let r = Qe(e);
        Uo(n);
        let i = this.getSheetIndex(),
          o = this.getComments(),
          s = i.xml,
          a = this.getMergedRanges()
            .map((l) => Xw(l, r, n))
            .filter((l) => l !== null);
        ((s = Nl(i, (l) => Ow(i.xml, l, this.name, r, n))),
          (s = un(s, a)),
          (s = Sf(s, r, n, "delete")),
          (s = To(s, r, n, 0, 0, "delete")),
          this.writeSheetXml(s),
          this.syncReferencedFormulasInOtherSheets((l) =>
            gi(l, this.name, r, n, 0, 0, !1),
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
          o.length > 0 && this.writeComments(Df(o, r, n, 0, 0)));
      }
      sortRange(e, n) {
        let r = J(e),
          i = S1(r, n),
          o = this.getSheetIndex().xml,
          s = Ao(o),
          a = this.getTableReferences()
            .map((f) => {
              let m = this.workbook.readEntryText(f.path),
                h = Bo(m, f.path);
              return h
                ? {
                    autoFilter: Ka(m),
                    metadata: h,
                    tableReference: f,
                    tableXml: m,
                  }
                : null;
            })
            .filter((f) => f !== null);
        if (this.getComments().filter((f) => N1(f.address, i)).length > 0)
          throw new y(
            `sortRange does not yet support worksheet comments inside ${r}`,
          );
        let c = [
            ...i.sourceRows.map((f) =>
              y1(f, i, (m) => this.getCurrentCellWriteState(m)),
            ),
          ].sort((f, m) => v1(f, m, i.conditions)),
          d = new Map(c.map((f, m) => [f.rowNumber, i.dataStartRow + m]));
        this.batch(() => {
          for (let h = 0; h < c.length; h += 1) {
            let p = c[h],
              g = i.dataStartRow + h;
            for (let S = i.startColumn; S <= i.endColumn; S += 1) {
              let b = ne(g, S),
                w = p.cells.get(S);
              if (!w || !w.snapshot.exists || !w.cellXml) {
                this.getCurrentCellWriteState(b).snapshot.exists &&
                  this.stagePendingCellMutation(b, {
                    kind: "delete",
                    snapshot: Dl(),
                  });
                continue;
              }
              let v = x1(w.cellXml, p.rowNumber, g, S);
              this.stagePendingCellMutation(b, {
                attributesSource: Yo(v),
                kind: "set",
                snapshot: C1(w.snapshot, p.rowNumber, g),
                xml: v,
              });
            }
          }
          let f = o;
          ((f = un(
            f,
            _o(o).map((h) => Hf(h, i, d)),
          )),
            (f = E1(f, i, d)),
            (f = P1(f, i, d)));
          let m = { range: r, conditions: i.conditions.map((h) => ({ ...h })) };
          ((f =
            s && s.range === r
              ? Ud(f, { range: s.range, columns: s.columns, sortState: m })
              : yw(f, m)),
            f !== this.getSheetIndex(!1).xml && this.writeSheetXml(f));
          for (let h of a) {
            if (h.metadata.range !== r && h.autoFilter?.range !== r) continue;
            let p = Od(h.tableXml, {
              range: h.metadata.range,
              columns: h.autoFilter?.columns ?? [],
              sortState: m,
            });
            p !== h.tableXml &&
              this.workbook.writeEntryText(h.tableReference.path, p);
          }
        });
      }
      setCell(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = this.getCurrentCellWriteState(i),
          s = Dy(e, n, r),
          a = Ey(i, s, o.attributesSource);
        if (this.workbook.isBatching()) {
          this.stagePendingCellMutation(i, {
            attributesSource: Yo(a),
            kind: "set",
            snapshot: D1(s, o.snapshot.styleId),
            xml: a,
          });
          return;
        }
        this.writeCellXml(i, a);
      }
      setStyleId(e, n, r) {
        let i = Ce(e, typeof e == "number" ? n : void 0),
          o = iy(e, n, r),
          s = this.getCurrentCellWriteState(i),
          a = Py(i, o, s.attributesSource, s.cellXml);
        if (this.workbook.isBatching()) {
          this.stagePendingCellMutation(i, {
            attributesSource: Yo(a),
            kind: "set",
            snapshot: T1(s.snapshot, o),
            xml: a,
          });
          return;
        }
        this.writeCellXml(i, a);
      }
      setColumnStyleId(e, n) {
        let r = Qe(e);
        hl(n);
        let i = fy(this.getSheetIndex().xml, r, n);
        i !== this.getSheetIndex().xml && this.writeSheetXml(i);
      }
      setColumnHidden(e, n) {
        let r = Qe(e),
          i = this.getSheetIndex().xml,
          o = my(i, r, n);
        o !== i && this.writeSheetXml(o);
      }
      setColumnWidth(e, n) {
        let r = Qe(e);
        rv(n, "column width");
        let i = this.getSheetIndex().xml,
          o = hy(i, r, n);
        o !== i && this.writeSheetXml(o);
      }
      setColumnStyle(e, n) {
        return this.cloneColumnStyle(e, n);
      }
      cloneColumnStyle(e, n = {}) {
        let r = this.workbook.cloneStyle(this.getColumnStyleId(e) ?? 0, n);
        return (this.setColumnStyleId(e, r), r);
      }
      deleteCell(e, n) {
        let r = Ce(e, n);
        if (!this.getCurrentCellWriteState(r).snapshot.exists) return;
        if (this.workbook.isBatching()) {
          this.stagePendingCellMutation(r, { kind: "delete", snapshot: Dl() });
          return;
        }
        let o = this.getSheetIndex(),
          s = Io(o, r);
        if (!s) return;
        let a = o.rows.get(s.rowNumber);
        if (a && a.cells.length === 1) {
          let l = af(o.xml.slice(a.start, s.start) + o.xml.slice(s.end, a.end));
          this.writeSheetXml(o.xml.slice(0, a.start) + l + o.xml.slice(a.end));
          return;
        }
        this.writeSheetXml(o.xml.slice(0, s.start) + o.xml.slice(s.end));
      }
      setFormula(e, n, r, i = {}) {
        let o = Ce(e, typeof e == "number" ? n : void 0),
          s = this.getCurrentCellWriteState(o),
          { formula: a, formulaOptions: l } = Ty(e, n, r, i),
          u = l.cachedValue ?? null,
          c = Ay(o, a, u, s.attributesSource);
        if (this.workbook.isBatching()) {
          this.stagePendingCellMutation(o, {
            attributesSource: Yo(c),
            kind: "set",
            snapshot: Kf(a, u, s.snapshot.styleId),
            xml: c,
          });
          return;
        }
        this.writeCellXml(o, c);
      }
      applyRecalculatedFormulaValue(e, n, r) {
        let i = re(e),
          o = this.getCurrentCellWriteState(i);
        if (!o.cellXml || o.snapshot.formula === null)
          throw new y(`Cell is not a formula cell: ${i}`);
        let s = xy(i, o.cellXml, n, r?.text ?? null);
        if (this.workbook.isBatching()) {
          this.stagePendingCellMutation(i, {
            attributesSource: Yo(s),
            kind: "set",
            snapshot: Kf(o.snapshot.formula, n, o.snapshot.styleId, r),
            xml: s,
          });
          return;
        }
        this.writeCellXml(i, s);
      }
      getRevision() {
        return this.revision;
      }
      setHeaders(e, n = 1, r = 1) {
        (ae(n), On(r), this.setRow(n, e, r));
      }
      setRowStyleId(e, n) {
        (ae(e), hl(n));
        let r = this.getSheetIndex(),
          i = r.rows.get(e);
        if (!i) {
          if (n === null) return;
          let o = Ci(r, e);
          this.writeSheetXml(r.xml.slice(0, o) + dy(e, n) + r.xml.slice(o));
          return;
        }
        this.writeSheetXml(
          r.xml.slice(0, i.start) + cy(r.xml, i, n) + r.xml.slice(i.end),
        );
      }
      setRowHidden(e, n) {
        ae(e);
        let r = this.getSheetIndex(),
          i = r.rows.get(e);
        if (!i) {
          if (!n) return;
          let o = wf(e, { hidden: !0 });
          if (!o) return;
          let s = Ci(r, e);
          this.writeSheetXml(r.xml.slice(0, s) + o + r.xml.slice(s));
          return;
        }
        this.writeSheetXml(
          r.xml.slice(0, i.start) +
            bf(r.xml, i, { hidden: n }) +
            r.xml.slice(i.end),
        );
      }
      setRowHeight(e, n) {
        (ae(e), rv(n, "row height"));
        let r = this.getSheetIndex(),
          i = r.rows.get(e);
        if (!i) {
          if (n === null) return;
          let o = wf(e, { height: n });
          if (!o) return;
          let s = Ci(r, e);
          this.writeSheetXml(r.xml.slice(0, s) + o + r.xml.slice(s));
          return;
        }
        this.writeSheetXml(
          r.xml.slice(0, i.start) +
            bf(r.xml, i, { height: n }) +
            r.xml.slice(i.end),
        );
      }
      setRowStyle(e, n) {
        return this.cloneRowStyle(e, n);
      }
      cloneRowStyle(e, n = {}) {
        ae(e);
        let r = this.workbook.cloneStyle(this.getRowStyleId(e) ?? 0, n);
        return (this.setRowStyleId(e, r), r);
      }
      addMergedRange(e) {
        let n = J(e),
          r = this.getMergedRanges();
        r.includes(n) ||
          this.writeSheetXml(un(this.getSheetIndex().xml, [...r, n]));
      }
      removeMergedRange(e) {
        let n = J(e),
          r = this.getMergedRanges().filter((i) => i !== n);
        this.writeSheetXml(un(this.getSheetIndex().xml, r));
      }
      clearMergedRanges() {
        this.writeSheetXml(un(this.getSheetIndex().xml, []));
      }
      setRow(e, n, r = 1) {
        (ae(e), On(r));
        for (let i = 0; i < n.length; i += 1) this.setCell(ne(e, r + i), n[i]);
      }
      appendRow(e, n = 1) {
        On(n);
        let r = (this.getSheetIndex().rowNumbers.at(-1) ?? 0) + 1;
        return (this.setRow(r, e, n), r);
      }
      appendRows(e, n = 1) {
        On(n);
        let r = [],
          i = (this.getSheetIndex().rowNumbers.at(-1) ?? 0) + 1;
        for (let o of e) (this.setRow(i, o, n), r.push(i), (i += 1));
        return r;
      }
      setColumn(e, n, r = 1) {
        let i = Qe(e);
        ae(r);
        for (let o = 0; o < n.length; o += 1) this.setCell(ne(r + o, i), n[o]);
      }
      addRecord(e, n = 1) {
        if (Object.keys(e).length === 0) return;
        let r = this.resolveRecordHeaderMap(n, [e], !0),
          i = Math.max(
            n + 1,
            (this.getSheetIndex().rowNumbers.at(-1) ?? n) + 1,
          );
        this.writeRecordRow(i, e, r, !1);
      }
      appendRecord(e, n = 1) {
        this.addRecord(e, n);
      }
      addRecords(e, n = 1) {
        if (e.length === 0) return;
        let r = this.resolveRecordHeaderMap(n, e, !0),
          i = Math.max(
            n + 1,
            (this.getSheetIndex().rowNumbers.at(-1) ?? n) + 1,
          );
        for (let o of e) {
          if (Object.keys(o).length === 0) {
            i += 1;
            continue;
          }
          (this.writeRecordRow(i, o, r, !1), (i += 1));
        }
      }
      appendRecords(e, n = 1) {
        this.addRecords(e, n);
      }
      setRecord(e, n, r = 1) {
        if ((ae(e), Object.keys(n).length === 0)) return;
        let i = this.resolveRecordHeaderMap(r, [n], e > r);
        this.writeRecordRow(e, n, i, !1);
      }
      replaceRecord(e, n, r = 1) {
        if ((ae(e), Object.keys(n).length === 0)) return;
        let i = this.resolveRecordHeaderMap(r, [n], e > r);
        this.writeRecordRow(e, n, i, !0);
      }
      setRecords(e, n = 1) {
        let r = this.resolveRecordHeaderMap(n, e, !0),
          i = this.getSheetIndex().rowNumbers.filter(
            (a) => a > n && this.getRecord(a, n) !== null,
          ),
          o = [];
        for (let a = 0; a < e.length; a += 1) {
          let l = n + 1 + a;
          (this.writeRecordRow(l, e[a], r, !0), o.push(l));
        }
        let s = i.filter((a) => !o.includes(a));
        this.deleteRecords(s, n);
      }
      replaceRecords(e, n = 1) {
        this.setRecords(e, n);
      }
      updateRecordBy(e, n, r = 1, i = 1) {
        let o =
            typeof n == "object" &&
            n !== null &&
            !Array.isArray(n) &&
            r !== null &&
            typeof r == "number",
          s = o ? n : r,
          a = o ? r : i,
          l = o
            ? Object.hasOwn(s, e)
              ? (s[e] ?? null)
              : (() => {
                  throw new y(`Record is missing match field: ${e}`);
                })()
            : n,
          u = this.findRecordRow(e, l, a);
        return u === null
          ? { record: { ...s }, row: null, updated: !1 }
          : (this.setRecord(u, s, a),
            { record: { ...s }, row: u, updated: !0 });
      }
      upsertRecord(e, n, r = 1) {
        if (!Object.hasOwn(n, e))
          throw new y(`Record is missing match field: ${e}`);
        let i = this.findRecordRow(e, n[e] ?? null, r);
        if (i === null) {
          let o = Math.max(
            r + 1,
            (this.getSheetIndex().rowNumbers.at(-1) ?? r) + 1,
          );
          return (
            this.addRecord(n, r),
            { inserted: !0, record: { ...n }, row: o }
          );
        }
        return (
          this.replaceRecord(i, n, r),
          { inserted: !1, record: { ...n }, row: i }
        );
      }
      deleteRecord(e, n = 1) {
        if ((ae(e), ae(n), e <= n))
          throw new y(`Cannot delete header row: ${e}`);
        let r = this.getSheetIndex().rows.get(e);
        if (!r) return;
        let i =
          this.getSheetIndex().xml.slice(0, r.start) +
          this.getSheetIndex().xml.slice(r.end);
        this.writeSheetXml(i);
      }
      deleteRecords(e, n = 1) {
        ae(n);
        let r = [...new Set(e)];
        r.sort((i, o) => o - i);
        for (let i of r) this.deleteRecord(i, n);
      }
      deleteRecordBy(e, n, r = 1) {
        let i = this.findRecordRow(e, n, r);
        return i === null ? !1 : (this.deleteRecord(i, r), !0);
      }
      removeRecordBy(e, n, r = 1) {
        return this.deleteRecordBy(e, n, r);
      }
      readCellSnapshot(e) {
        let n = re(e);
        if (this.hasPendingCellMutations) {
          let i = this.pendingCellMutations.get(n);
          if (i) return i.snapshot;
        }
        let r = Io(this.getSheetIndex(!1), n);
        return Kd(r);
      }
      readCellSnapshotByIndexes(e, n) {
        if ((ae(e), n === void 0))
          throw new y(`Missing column index for row: ${e}`);
        let r = Qe(n);
        if (this.hasPendingCellMutations) {
          let o = this.pendingCellMutations.get(ne(e, r));
          if (o) return o.snapshot;
        }
        let i = this.getSheetIndex(!1).rows.get(e);
        return Kd(i?.cellsByColumn[r]);
      }
      getHeaderMap(e) {
        return (ae(e), GS(this.getRow(e)));
      }
      resolveRecordHeaderMap(e, n, r) {
        let i = this.getHeaderMap(e);
        if (i.size > 0 || !r || !I1(this.getRow(e))) return i;
        let o = _f(n);
        return o.length === 0
          ? i
          : (this.setHeaders(o, e), this.getHeaderMap(e));
      }
      findRecordRow(e, n, r) {
        ae(r);
        let i = this.getSheetIndex().rowNumbers.at(-1) ?? r;
        for (let o = r + 1; o <= i; o += 1) {
          let s = this.getRecord(o, r);
          if (s && Object.hasOwn(s, e) && s[e] === n) return o;
        }
        return null;
      }
      writeRecordRow(e, n, r, i) {
        JS(e, n, r, i, (o, s) => this.setCell(o, s));
      }
      setRange(e, n) {
        let r = re(e);
        if (n.length === 0) return;
        let i = n[0]?.length ?? 0;
        if (i === 0)
          throw new y("Range values must contain at least one column");
        for (let a of n)
          if (a.length !== i) throw new y("Range values must be rectangular");
        let { rowNumber: o, columnNumber: s } = be(r);
        for (let a = 0; a < n.length; a += 1) {
          let l = n[a];
          for (let u = 0; u < l.length; u += 1)
            this.setCell(ne(o + a, s + u), l[u]);
        }
      }
      getSheetIndex(e = !0) {
        return (
          e && this.ensureReadableState(),
          this.sheetIndex
            ? this.sheetIndex
            : ((this.sheetIndex = Er(
                this.workbook,
                this.workbook.readEntryText(this.path),
              )),
              this.sheetIndex)
        );
      }
      ensureReadableState() {
        this.hasPendingCellMutations && this.flushPendingCellMutations();
      }
      getCurrentCellWriteState(e) {
        if (this.hasPendingCellMutations) {
          let i = this.pendingCellMutations.get(e);
          if (i)
            return i.kind === "delete"
              ? { snapshot: i.snapshot }
              : {
                  attributesSource: i.attributesSource,
                  cellXml: i.xml,
                  snapshot: i.snapshot,
                };
        }
        let n = this.getSheetIndex(!1),
          r = Io(n, e);
        return r
          ? {
              attributesSource: r.attributesSource,
              cellXml: n.xml.slice(r.start, r.end),
              snapshot: r.snapshot,
            }
          : { snapshot: Dl() };
      }
      stagePendingCellMutation(e, n) {
        let { rowNumber: r, columnNumber: i } = be(e);
        (this.pendingCellMutations.set(e, {
          address: e,
          columnNumber: i,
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
        let e = this.getSheetIndex(!1),
          n = av(e, this.pendingCellMutations.values());
        (this.workbook.writeEntryText(this.path, n),
          (this.sheetIndex = Er(this.workbook, n)),
          this.pendingCellMutations.clear(),
          (this.hasPendingCellMutations = !1));
      }
      writeCellXml(e, n) {
        let r = this.getSheetIndex(),
          i = Io(r, e),
          o = i
            ? r.xml.slice(0, i.start) + n + r.xml.slice(i.end)
            : Ny(r, e, n);
        this.writeSheetXml(o);
      }
      syncReferencedFormulasInOtherSheets(e) {
        for (let n of this.workbook.getSheets())
          n.path !== this.path && n.rewriteFormulaTexts(e);
      }
      rewriteFormulaTexts(e) {
        let n = this.getSheetIndex().xml,
          r = !1,
          i = yt(n, "f", (o) => {
            let s = K(o.innerXml ?? ""),
              a = e(s);
            return a === s
              ? o.source
              : ((r = !0), me("f", $(o.attributesSource), z(a)));
          });
        r && this.writeSheetXml(i);
      }
      getTableReferences() {
        return Sy(
          this.getSheetIndex().xml,
          this.path,
          this.workbook.listEntries(),
          (e) => this.workbook.readEntryText(e),
        );
      }
      findTableReferenceByName(e) {
        return mf(
          this.getTableReferences(),
          (n) => this.workbook.readEntryText(n),
          e,
        );
      }
      readSheetRelationshipsXml() {
        let e = Sl(this.path);
        return this.workbook.listEntries().includes(e)
          ? this.workbook.readEntryText(e)
          : wy;
      }
      writeSheetRelationshipsXml(e) {
        this.workbook.writeEntryText(Sl(this.path), e);
      }
      writeComments(e) {
        let n = this.getSheetIndex().xml,
          r = this.readSheetRelationshipsXml(),
          i = this.workbook.listEntries(),
          o = Ko(n, this.path, r),
          s = [...e].sort((m, h) => ln(m.address, h.address));
        if (s.length === 0) {
          if (!o.commentsPath || !i.includes(o.commentsPath)) return;
          let m = r,
            h = n,
            p = this.readContentTypesXml();
          (this.workbook.removeEntry(o.commentsPath),
            (p = qo(p, o.commentsPath)),
            o.commentsRelationshipId && (m = Gt(m, o.commentsRelationshipId)),
            o.vmlPath && this.workbook.removeEntry(o.vmlPath),
            o.vmlRelationshipId && (m = Gt(m, o.vmlRelationshipId)),
            (h = Rf(h)),
            h !== n && this.writeSheetXml(h),
            m !== r && this.writeSheetRelationshipsXml(m),
            p !== this.readContentTypesXml() && this.writeContentTypesXml(p));
          return;
        }
        let a = n,
          l = r,
          u = this.readContentTypesXml(),
          c = o.commentsPath;
        if (!c) {
          c = Pf(i);
          let m = Vn(l);
          ((l = Vo(l, m, yl, yi(this.path, c))), (u = ml(u, c, kf)));
        }
        let d = o.legacyDrawingRelationshipId,
          f = o.vmlPath;
        ((!d || !f) &&
          ((d = o.legacyDrawingRelationshipId ?? Vn(l)),
          (f = o.vmlPath ?? Af(i)),
          (l = Xo(l, d, vl, yi(this.path, f))),
          (a = xf(a, d)),
          (u = Ef(u, "vml", Cf))),
          this.workbook.writeEntryText(c, Cl(s)),
          this.workbook.writeEntryText(f, xl(s)),
          a !== n && this.writeSheetXml(a),
          l !== r && this.writeSheetRelationshipsXml(l),
          u !== this.readContentTypesXml() && this.writeContentTypesXml(u));
      }
      readContentTypesXml() {
        return this.workbook.readEntryText("[Content_Types].xml");
      }
      writeContentTypesXml(e) {
        this.workbook.writeEntryText("[Content_Types].xml", e);
      }
      updateTableReferences(e, n, r, i, o) {
        let s = (d) => (o === "shift" ? mi(d, e, n, r, i) : hi(d, e, n, r, i)),
          a = [];
        for (let d of this.getTableReferences()) {
          let f = this.workbook.readEntryText(d.path),
            m = yy(f, s, e, n, o);
          if (m === null) {
            a.push(d);
            continue;
          }
          m !== f && this.workbook.writeEntryText(d.path, m);
        }
        if (a.length === 0) return;
        let l = a.map((d) => d.relationshipId),
          u = hf(this.getSheetIndex().xml, l);
        (u !== this.getSheetIndex().xml && this.writeSheetXml(u),
          this.writeSheetRelationshipsXml(
            l.reduce((d, f) => Gt(d, f), this.readSheetRelationshipsXml()),
          ));
        let c = this.readContentTypesXml();
        for (let d of a)
          ((c = qo(c, d.path)), this.workbook.removeEntry(d.path));
        this.writeContentTypesXml(c);
      }
      writeSheetXml(e) {
        let n = Er(this.workbook, e);
        if (this.workbook.isBatching()) {
          (this.workbook.writeEntryText(this.path, e),
            (this.sheetIndex = n),
            (this.hasPendingBatchWrite = !0),
            this.workbook.markSheetDirty(this),
            (this.revision += 1));
          return;
        }
        let r = cl(n);
        (this.workbook.writeEntryText(this.path, r),
          (this.sheetIndex = r === e ? n : Er(this.workbook, r)),
          (this.revision += 1));
      }
      finalizeBatchWrite() {
        if (this.hasPendingCellMutations) {
          let n = this.getSheetIndex(!1),
            r = [...this.pendingCellMutations.values()],
            i = av(n, r),
            o = w1(n, r),
            s = cl({ xml: i, usedBounds: o });
          (this.workbook.writeEntryText(this.path, s),
            Fd(this.workbook, this.path, s, n, r),
            (this.sheetIndex = void 0),
            this.pendingCellMutations.clear(),
            (this.hasPendingCellMutations = !1),
            (this.hasPendingBatchWrite = !1),
            (this.revision += 1));
          return;
        }
        if (!this.hasPendingBatchWrite || !this.sheetIndex) return;
        let e = cl(this.sheetIndex);
        (this.workbook.writeEntryText(this.path, e),
          Fd(this.workbook, this.path, e, this.sheetIndex),
          (this.sheetIndex =
            e === this.sheetIndex.xml ? this.sheetIndex : void 0),
          (this.hasPendingBatchWrite = !1),
          (this.revision += 1));
      }
    };
  });
function uv(t, e) {
  return L(t, "definedName")
    .filter((n) => n.innerXml !== null)
    .map((n) => {
      let r = k(n, "localSheetId"),
        i = r === void 0 ? null : Number(r);
      return {
        hidden: k(n, "hidden") === "1",
        name: k(n, "name") ?? "",
        scope: i === null ? null : (e[i]?.name ?? null),
        value: K(n.innerXml ?? ""),
      };
    })
    .filter((n) => n.name.length > 0);
}
function Il(t, e) {
  return `<definedName${t ? ` ${t}` : ""}>${z(e)}</definedName>`;
}
function jf(t, e) {
  let n = W(t);
  return `<definedName${n ? ` ${n}` : ""}>${z(e)}</definedName>`;
}
function zn(t, e) {
  let n = A(t, "definedNames");
  if (!n || n.innerXml === null) return { changed: !1, workbookXml: t };
  let r = [],
    i = !1;
  for (let o of L(n.innerXml, "definedName")) {
    let s = e(o);
    (s !== o.source && (i = !0), s.length > 0 && r.push(s));
  }
  return i
    ? r.length === 0
      ? { changed: !0, workbookXml: t.slice(0, n.start) + t.slice(n.end) }
      : {
          changed: !0,
          workbookXml: z1(t, n, `<definedNames>${r.join("")}</definedNames>`),
        }
    : { changed: !1, workbookXml: t };
}
function cv(t, e, n) {
  let r = [["name", t]];
  return (
    n !== null && r.push(["localSheetId", String(n)]),
    `<definedName ${W(r)}>${z(e)}</definedName>`
  );
}
function dv(t, e) {
  let n = A(t, "definedNames");
  if (n) {
    let r = n.end - 15;
    return t.slice(0, r) + e + t.slice(r);
  }
  return K1(t, "workbook", `<definedNames>${e}</definedNames>`);
}
function fv(t, e, n) {
  return zn(t, (r) => {
    let i = k(r, "name"),
      o = k(r, "localSheetId"),
      s = o === void 0 ? null : Number(o);
    return i === e && s === n ? "" : r.source;
  }).workbookXml;
}
function z1(t, e, n) {
  return t.slice(0, e.start) + n + t.slice(e.end);
}
function K1(t, e, n) {
  let r = `</${e}>`,
    i = t.indexOf(r);
  if (i === -1) throw new y(`Missing closing tag: ${r}`);
  return t.slice(0, i) + n + t.slice(i);
}
var Yf = C(() => {
  ue();
  xe();
  fe();
});
function mv(t) {
  let e = 1;
  for (let n of L(t, "sheet")) {
    let r = k(n, "sheetId");
    r !== void 0 && (e = Math.max(e, Number(r) + 1));
  }
  return e;
}
function hv(t) {
  let e = 1;
  for (let n of L(t, "Relationship")) {
    let r = k(n, "Id");
    r?.startsWith("rId") && (e = Math.max(e, Number(r.slice(3)) + 1));
  }
  return `rId${e}`;
}
function pv(t, e) {
  let n = 1,
    r = t ? `${t}/worksheets/` : "worksheets/";
  for (let i of e) {
    let o = i.match(new RegExp(`^${Ae(r)}sheet(\\d+)\\.xml$`));
    o && (n = Math.max(n, Number(o[1]) + 1));
  }
  return `${r}sheet${n}.xml`;
}
function gv(t, e) {
  return t && e.startsWith(`${t}/`) ? e.slice(t.length + 1) : e;
}
function Ml(t, e, n) {
  let r = `</${e}>`,
    i = t.indexOf(r);
  if (i === -1) throw new y(`Missing closing tag: ${r}`);
  return t.slice(0, i) + n + t.slice(i);
}
function bv(t, e, n, r) {
  let i = Zf(t, (o) => {
    let s = $(o.attributesSource),
      a = s.findIndex(([u]) => u === "r:id");
    if (a === -1 || s[a]?.[1] !== e) return o.source;
    let l = s.map(([u, c]) => (u === "name" ? [u, r] : [u, c]));
    return kv(l);
  }).workbookXml;
  return zn(i, (o) => {
    let s = K(o.innerXml ?? ""),
      a = Qa(s, n, r);
    return a === s ? o.source : Il(o.attributesSource, a);
  }).workbookXml;
}
function wv(t, e, n) {
  let r = A(t, "sheets");
  if (!r || r.innerXml === null) throw new y("Workbook is missing <sheets>");
  let i = new Map();
  for (let c of L(r.innerXml, "sheet")) {
    let d = k(c, "r:id");
    d && i.set(d, c.source);
  }
  let o = n
      .map((c) => {
        let d = i.get(c.relationshipId);
        if (!d)
          throw new y(`Sheet relationship not found: ${c.relationshipId}`);
        return d;
      })
      .join(""),
    s = H1(e, n),
    a = Jf(t, r, `<sheets>${o}</sheets>`),
    l = s.get(Gf(t, e.length)),
    u = zn(a, (c) => {
      let d = $(c.attributesSource),
        f = d.findIndex(([p]) => p === "localSheetId");
      if (f === -1) return c.source;
      let m = d[f]?.[1];
      if (m === void 0) return c.source;
      let h = s.get(Number(m));
      return h === void 0
        ? c.source
        : ((d[f] = ["localSheetId", String(h)]), jf(d, K(c.innerXml ?? "")));
    }).workbookXml;
  return l !== void 0 ? Cv(u, l) : u;
}
function Wl(t, e) {
  for (let n of L(t, "sheet")) {
    if (k(n, "r:id") !== e) continue;
    let r = k(n, "state");
    return r === "hidden" || r === "veryHidden" ? r : "visible";
  }
  throw new y(`Sheet relationship not found: ${e}`);
}
function Sv(t, e, n) {
  let r = Zf(t, (i) => {
    let o = $(i.attributesSource),
      s = o.findIndex(([u]) => u === "r:id");
    if (s === -1 || o[s]?.[1] !== e) return i.source;
    let a = o.filter(([u]) => u !== "state"),
      l = n === "visible" ? a : [...a, ["state", n]];
    return kv(l);
  });
  if (!r.changed) throw new y(`Sheet relationship not found: ${e}`);
  return r.workbookXml;
}
function Gf(t, e) {
  let n = A(t, "workbookView"),
    r = n ? k(n, "activeTab") : void 0,
    i = r === void 0 ? 0 : Number(r);
  return !Number.isInteger(i) || i < 0 || i >= e ? 0 : i;
}
function yv(t, e) {
  return Cv(t, e);
}
function vv(t, e, n, r) {
  let i = Zf(t, (o) => (k(o, "r:id") === e ? "" : o.source)).workbookXml;
  return zn(i, (o) => {
    let s = $(o.attributesSource),
      a = s.findIndex(([d]) => d === "localSheetId"),
      l = a === -1 ? void 0 : s[a]?.[1];
    if (l !== void 0) {
      let d = Number(l);
      if (d === r) return "";
      d > r && (s[a] = ["localSheetId", String(d - 1)]);
    }
    let u = K(o.innerXml ?? ""),
      c = Za(u, n);
    return c === u && l === void 0 ? o.source : jf(s, c);
  }).workbookXml;
}
function H1(t, e) {
  let n = new Map();
  e.forEach((i, o) => {
    n.set(i.relationshipId, o);
  });
  let r = new Map();
  return (
    t.forEach((i, o) => {
      let s = n.get(i.relationshipId);
      s !== void 0 && r.set(o, s);
    }),
    r
  );
}
function j1(t) {
  return t.innerXml === null
    ? t.end
    : t.end - t.innerXml.length - `</${t.tagName}>`.length;
}
function Jf(t, e, n) {
  return t.slice(0, e.start) + n + t.slice(e.end);
}
function Y1(t, e, n, r) {
  let i = j1(e);
  return t.slice(0, i + n.start) + r + t.slice(i + n.end);
}
function kv(t) {
  return `<sheet ${W(t)}/>`;
}
function Zf(t, e) {
  let n = A(t, "sheets");
  if (!n || n.innerXml === null) return { changed: !1, workbookXml: t };
  let r = [],
    i = !1;
  for (let o of L(n.innerXml, "sheet")) {
    let s = e(o);
    (s !== o.source && (i = !0), s.length > 0 && r.push(s));
  }
  return i
    ? { changed: !0, workbookXml: Jf(t, n, `<sheets>${r.join("")}</sheets>`) }
    : { changed: !1, workbookXml: t };
}
function Cv(t, e) {
  let n = `<workbookView activeTab="${e}"/>`,
    r = A(t, "bookViews");
  if (!r) {
    let l = A(t, "sheets");
    return l
      ? t.slice(0, l.start) + `<bookViews>${n}</bookViews>` + t.slice(l.start)
      : t;
  }
  let i = r.innerXml === null ? null : A(r.innerXml, "workbookView");
  if (!i) return Jf(t, r, `<bookViews>${n}</bookViews>`);
  let o = $(i.attributesSource),
    s = o.findIndex(([l]) => l === "activeTab");
  s === -1
    ? o.push(["activeTab", String(e)])
    : (o[s] = ["activeTab", String(e)]);
  let a = W(o);
  return Y1(t, r, i, `<workbookView${a ? ` ${a}` : ""}/>`);
}
var xv = C(() => {
  bi();
  ue();
  Yf();
  xe();
  fe();
});
function Jo(t) {
  if (t.length === 0 || t.length > 31 || /[\\/*?:[\]]/.test(t))
    throw new y(`Invalid sheet name: ${t}`);
}
function Ke(t) {
  if (!Number.isInteger(t) || t < 0) throw new y(`Invalid style id: ${t}`);
}
function Qf(t) {
  (Fl(t.numFmtId, "numFmtId"),
    Fl(t.fontId, "fontId"),
    Fl(t.fillId, "fillId"),
    Fl(t.borderId, "borderId"),
    Ct(t.xfId, "xfId"),
    Se(t.quotePrefix, "quotePrefix"),
    Se(t.pivotButton, "pivotButton"),
    Se(t.applyNumberFormat, "applyNumberFormat"),
    Se(t.applyFont, "applyFont"),
    Se(t.applyFill, "applyFill"),
    Se(t.applyBorder, "applyBorder"),
    Se(t.applyAlignment, "applyAlignment"),
    Se(t.applyProtection, "applyProtection"),
    t.alignment !== void 0 && t.alignment !== null && Z1(t.alignment));
}
function em(t) {
  (Se(t.bold, "bold"),
    Se(t.italic, "italic"),
    $t(t.underline, "underline"),
    Se(t.strike, "strike"),
    Se(t.outline, "outline"),
    Se(t.shadow, "shadow"),
    Se(t.condense, "condense"),
    Se(t.extend, "extend"),
    $l(t.size, "size"),
    $t(t.name, "name"),
    Ct(t.family, "family"),
    Ct(t.charset, "charset"),
    $t(t.scheme, "scheme"),
    $t(t.vertAlign, "vertAlign"),
    t.color !== void 0 && t.color !== null && G1(t.color));
}
function tm(t) {
  ($t(t.patternType, "patternType"),
    t.fgColor !== void 0 && t.fgColor !== null && Rv(t.fgColor, "fgColor"),
    t.bgColor !== void 0 && t.bgColor !== null && Rv(t.bgColor, "bgColor"));
}
function nm(t) {
  (Se(t.diagonalUp, "diagonalUp"),
    Se(t.diagonalDown, "diagonalDown"),
    Se(t.outline, "outline"),
    Mr(t.left, "left"),
    Mr(t.right, "right"),
    Mr(t.top, "top"),
    Mr(t.bottom, "bottom"),
    Mr(t.diagonal, "diagonal"),
    Mr(t.vertical, "vertical"),
    Mr(t.horizontal, "horizontal"));
}
function Ll(t) {
  if (t.length === 0) throw new y("Invalid format code: empty");
}
function Ev(t) {
  if (!/^[A-Za-z_\\][A-Za-z0-9_.\\]*$/.test(t))
    throw new y(`Invalid defined name: ${t}`);
}
function rm(t) {
  if (t !== "visible" && t !== "hidden" && t !== "veryHidden")
    throw new y(`Invalid sheet visibility: ${t}`);
}
function Pv(t, e) {
  if (!Number.isInteger(t) || t < 0 || t >= e)
    throw new y(`Invalid sheet index: ${t}`);
}
function G1(t) {
  ($t(t.rgb, "color.rgb"),
    Ct(t.theme, "color.theme"),
    Ct(t.indexed, "color.indexed"),
    Se(t.auto, "color.auto"),
    $l(t.tint, "color.tint"));
}
function Rv(t, e) {
  ($t(t.rgb, `${e}.rgb`),
    Ct(t.theme, `${e}.theme`),
    Ct(t.indexed, `${e}.indexed`),
    Se(t.auto, `${e}.auto`),
    $l(t.tint, `${e}.tint`));
}
function Mr(t, e) {
  t != null &&
    ($t(t.style, `${e}.style`),
    t.color !== void 0 && t.color !== null && J1(t.color, `${e}.color`));
}
function J1(t, e) {
  ($t(t.rgb, `${e}.rgb`),
    Ct(t.theme, `${e}.theme`),
    Ct(t.indexed, `${e}.indexed`),
    Se(t.auto, `${e}.auto`),
    $l(t.tint, `${e}.tint`));
}
function Z1(t) {
  ($t(t.horizontal, "alignment.horizontal"),
    $t(t.vertical, "alignment.vertical"),
    Ct(t.textRotation, "alignment.textRotation"),
    Se(t.wrapText, "alignment.wrapText"),
    Se(t.shrinkToFit, "alignment.shrinkToFit"),
    Ct(t.indent, "alignment.indent"),
    Ct(t.relativeIndent, "alignment.relativeIndent"),
    Se(t.justifyLastLine, "alignment.justifyLastLine"),
    Ct(t.readingOrder, "alignment.readingOrder"));
}
function Fl(t, e) {
  if (t !== void 0 && (!Number.isInteger(t) || t < 0))
    throw new y(`Invalid ${e}: ${t}`);
}
function Ct(t, e) {
  if (t != null && (!Number.isInteger(t) || t < 0))
    throw new y(`Invalid ${e}: ${t}`);
}
function $l(t, e) {
  if (t != null && !Number.isFinite(t)) throw new y(`Invalid ${e}: ${t}`);
}
function Se(t, e) {
  if (t != null && typeof t != "boolean")
    throw new y(`Invalid ${e}: ${String(t)}`);
}
function $t(t, e) {
  if (t != null && typeof t != "string")
    throw new y(`Invalid ${e}: ${String(t)}`);
}
var Av = C(() => {
  ue();
});
function Wr(t, e, n) {
  let r = A(t, e);
  if (!r || r.innerXml === null) throw new y(`${n} is missing <${e}>`);
  return r;
}
function Nv(t, e) {
  return Zo(t, "fonts", e);
}
function Dv(t, e) {
  return Zo(t, "fills", e);
}
function Tv(t, e) {
  return Zo(t, "borders", e);
}
function Iv(t, e, n) {
  return Ol(t, "fonts", e, n, `Font not found: ${e}`);
}
function Mv(t, e, n) {
  return Ol(t, "fills", e, n, `Fill not found: ${e}`);
}
function Wv(t, e, n) {
  return Ol(t, "borders", e, n, `Border not found: ${e}`);
}
function Ul(t, e, n) {
  let r = `<numFmt numFmtId="${e}" formatCode="${z(n)}"/>`,
    i = A(t, "numFmts");
  if (!i || i.innerXml === null) {
    let a = A(t, "fonts");
    if (!a) throw new y("styles.xml is missing <fonts>");
    return (
      t.slice(0, a.start) +
      `<numFmts count="1">${r}</numFmts>` +
      t.slice(a.start)
    );
  }
  let s = L(i.innerXml, "numFmt").find((a) => Number(k(a, "numFmtId")) === e);
  if (s) {
    let a = i.innerXml.slice(0, s.start) + r + i.innerXml.slice(s.end);
    return ol(t, i, im("numFmts", i.attributesSource, a));
  }
  return Zo(t, "numFmts", r);
}
function Fv(t, e) {
  return Zo(t, "cellXfs", e);
}
function Lv(t, e, n) {
  return Ol(t, "cellXfs", e, n, `Style not found: ${e}`);
}
function im(t, e, n) {
  let r = $(e),
    i = L(n, $v(t)).length,
    o = Q1(r, "count", String(i)),
    s = W(o);
  return `<${t}${s ? ` ${s}` : ""}>${n}</${t}>`;
}
function $v(t) {
  if (t === "borders") return "border";
  if (t === "fonts") return "font";
  if (t === "fills") return "fill";
  if (t === "cellXfs") return "xf";
  if (t === "numFmts") return "numFmt";
  throw new y(`Unsupported styles container: <${t}>`);
}
function Zo(t, e, n) {
  let r = Wr(t, e, "styles.xml"),
    i = r.innerXml,
    o = i.match(/\s*$/)?.[0] ?? "",
    s = i.slice(0, i.length - o.length),
    a = o.match(/\n([ \t]*)$/),
    l = a
      ? `
${a[1]}  `
      : "",
    u = `${s}${l}${n}${o}`,
    c = im(e, r.attributesSource, u);
  return ol(t, r, c);
}
function Ol(t, e, n, r, i) {
  let o = Wr(t, e, "styles.xml"),
    a = L(o.innerXml, $v(e))[n];
  if (!a) throw new y(i);
  let l = o.innerXml.slice(0, a.start) + r + o.innerXml.slice(a.end),
    u = im(e, o.attributesSource, l);
  return ol(t, o, u);
}
function Q1(t, e, n) {
  let r = [],
    i = !1;
  for (let [o, s] of t) {
    if (o !== e) {
      r.push([o, s]);
      continue;
    }
    ((i = !0), n !== null && r.push([o, n]));
  }
  return (!i && n !== null && r.push([e, n]), r);
}
var om = C(() => {
  ue();
  xe();
  fe();
  sl();
});
function sm(t, e) {
  let n = eI(t.attributes, e),
    r = tI(t.alignmentAttributes, e.alignment),
    o = (r ? ct("alignment", r) : "") + t.extraChildrenXml,
    s = W(n);
  return o.length === 0
    ? `<xf${s ? ` ${s}` : ""}/>`
    : `<xf${s ? ` ${s}` : ""}>${o}</xf>`;
}
function am(t, e) {
  let n = sI(t.definition, e),
    r = nI(n) + t.extraChildrenXml;
  return r.length === 0 ? "<font/>" : `<font>${r}</font>`;
}
function lm(t, e) {
  let n = aI(t.definition, e),
    r = rI(n) + t.extraChildrenXml;
  return r.length === 0 ? "<fill/>" : `<fill>${r}</fill>`;
}
function um(t, e) {
  let n = lI(t.definition, e),
    r = oI(n),
    i = W(r),
    o = iI(n) + t.extraChildrenXml;
  return o.length === 0
    ? `<border${i ? ` ${i}` : ""}/>`
    : `<border${i ? ` ${i}` : ""}>${o}</border>`;
}
function Vv(t) {
  return t
    ? { ...t, alignment: t.alignment ? { ...t.alignment } : null }
    : null;
}
function Xv(t) {
  return t ? { ...t, color: t.color ? { ...t.color } : null } : null;
}
function qv(t) {
  return t
    ? {
        ...t,
        fgColor: t.fgColor ? { ...t.fgColor } : null,
        bgColor: t.bgColor ? { ...t.bgColor } : null,
      }
    : null;
}
function _v(t) {
  return t
    ? {
        left: Kn(t.left),
        right: Kn(t.right),
        top: Kn(t.top),
        bottom: Kn(t.bottom),
        diagonal: Kn(t.diagonal),
        vertical: Kn(t.vertical),
        horizontal: Kn(t.horizontal),
        diagonalUp: t.diagonalUp,
        diagonalDown: t.diagonalDown,
        outline: t.outline,
      }
    : null;
}
function cm(t) {
  let e = 164;
  for (let n of t.keys()) e = Math.max(e, n + 1);
  return e;
}
function eI(t, e) {
  let n = [...t];
  return (
    (n = Bl(n, "numFmtId", e.numFmtId)),
    (n = Bl(n, "fontId", e.fontId)),
    (n = Bl(n, "fillId", e.fillId)),
    (n = Bl(n, "borderId", e.borderId)),
    (n = Qo(n, "xfId", e.xfId)),
    (n = Ut(n, "quotePrefix", e.quotePrefix)),
    (n = Ut(n, "pivotButton", e.pivotButton)),
    (n = Ut(n, "applyNumberFormat", e.applyNumberFormat)),
    (n = Ut(n, "applyFont", e.applyFont)),
    (n = Ut(n, "applyFill", e.applyFill)),
    (n = Ut(n, "applyBorder", e.applyBorder)),
    (n = Ut(n, "applyAlignment", e.applyAlignment)),
    (n = Ut(n, "applyProtection", e.applyProtection)),
    n
  );
}
function tI(t, e) {
  if (e === void 0) return t ? [...t] : null;
  if (e === null) return null;
  let n = t ? [...t] : [];
  return (
    (n = Bv(n, "horizontal", e.horizontal)),
    (n = Bv(n, "vertical", e.vertical)),
    (n = Qo(n, "textRotation", e.textRotation)),
    (n = Ut(n, "wrapText", e.wrapText)),
    (n = Ut(n, "shrinkToFit", e.shrinkToFit)),
    (n = Qo(n, "indent", e.indent)),
    (n = Qo(n, "relativeIndent", e.relativeIndent)),
    (n = Ut(n, "justifyLastLine", e.justifyLastLine)),
    (n = Qo(n, "readingOrder", e.readingOrder)),
    n.length === 0 ? null : n
  );
}
function ct(t, e) {
  let n = W(e);
  return `<${t}${n ? ` ${n}` : ""}/>`;
}
function nI(t) {
  let e = [];
  return (
    t.bold && e.push("<b/>"),
    t.italic && e.push("<i/>"),
    t.underline !== null &&
      e.push(
        t.underline === "single" ? "<u/>" : ct("u", [["val", t.underline]]),
      ),
    t.strike && e.push("<strike/>"),
    t.outline && e.push("<outline/>"),
    t.shadow && e.push("<shadow/>"),
    t.condense && e.push("<condense/>"),
    t.extend && e.push("<extend/>"),
    t.color && e.push(ct("color", cI(t.color))),
    t.size !== null && e.push(ct("sz", [["val", String(t.size)]])),
    t.name !== null && e.push(ct("name", [["val", t.name]])),
    t.family !== null && e.push(ct("family", [["val", String(t.family)]])),
    t.charset !== null && e.push(ct("charset", [["val", String(t.charset)]])),
    t.scheme !== null && e.push(ct("scheme", [["val", t.scheme]])),
    t.vertAlign !== null && e.push(ct("vertAlign", [["val", t.vertAlign]])),
    e.join("")
  );
}
function rI(t) {
  if (t.patternType === null && t.fgColor === null && t.bgColor === null)
    return "";
  let e = t.patternType === null ? [] : [["patternType", t.patternType]],
    n =
      (t.fgColor ? ct("fgColor", Ov(t.fgColor)) : "") +
      (t.bgColor ? ct("bgColor", Ov(t.bgColor)) : "");
  if (n.length === 0) return ct("patternFill", e);
  let r = W(e);
  return `<patternFill${r ? ` ${r}` : ""}>${n}</patternFill>`;
}
function iI(t) {
  return [
    Fr("left", t.left),
    Fr("right", t.right),
    Fr("top", t.top),
    Fr("bottom", t.bottom),
    Fr("diagonal", t.diagonal),
    Fr("vertical", t.vertical),
    Fr("horizontal", t.horizontal),
  ].join("");
}
function oI(t) {
  let e = [];
  return (
    t.diagonalUp !== null && e.push(["diagonalUp", t.diagonalUp ? "1" : "0"]),
    t.diagonalDown !== null &&
      e.push(["diagonalDown", t.diagonalDown ? "1" : "0"]),
    t.outline !== null && e.push(["outline", t.outline ? "1" : "0"]),
    e
  );
}
function Fr(t, e) {
  if (e === null) return "";
  let n = [];
  e.style !== null && n.push(["style", e.style]);
  let r = e.color ? ct("color", fI(e.color)) : "";
  if (r.length === 0) return ct(t, n);
  let i = W(n);
  return `<${t}${i ? ` ${i}` : ""}>${r}</${t}>`;
}
function sI(t, e) {
  return {
    bold: e.bold === void 0 ? t.bold : e.bold,
    italic: e.italic === void 0 ? t.italic : e.italic,
    underline: e.underline === void 0 ? t.underline : e.underline,
    strike: e.strike === void 0 ? t.strike : e.strike,
    outline: e.outline === void 0 ? t.outline : e.outline,
    shadow: e.shadow === void 0 ? t.shadow : e.shadow,
    condense: e.condense === void 0 ? t.condense : e.condense,
    extend: e.extend === void 0 ? t.extend : e.extend,
    size: e.size === void 0 ? t.size : e.size,
    name: e.name === void 0 ? t.name : e.name,
    family: e.family === void 0 ? t.family : e.family,
    charset: e.charset === void 0 ? t.charset : e.charset,
    scheme: e.scheme === void 0 ? t.scheme : e.scheme,
    vertAlign: e.vertAlign === void 0 ? t.vertAlign : e.vertAlign,
    color: uI(t.color, e.color),
  };
}
function aI(t, e) {
  return {
    patternType: e.patternType === void 0 ? t.patternType : e.patternType,
    fgColor: Uv(t.fgColor, e.fgColor),
    bgColor: Uv(t.bgColor, e.bgColor),
  };
}
function lI(t, e) {
  return {
    left: Lr(t.left, e.left),
    right: Lr(t.right, e.right),
    top: Lr(t.top, e.top),
    bottom: Lr(t.bottom, e.bottom),
    diagonal: Lr(t.diagonal, e.diagonal),
    vertical: Lr(t.vertical, e.vertical),
    horizontal: Lr(t.horizontal, e.horizontal),
    diagonalUp: e.diagonalUp === void 0 ? t.diagonalUp : e.diagonalUp,
    diagonalDown: e.diagonalDown === void 0 ? t.diagonalDown : e.diagonalDown,
    outline: e.outline === void 0 ? t.outline : e.outline,
  };
}
function uI(t, e) {
  if (e === void 0) return t ? { ...t } : null;
  if (e === null) return null;
  let n = t ? { ...t } : {};
  return (
    tt(n, "rgb", e.rgb),
    tt(n, "theme", e.theme),
    tt(n, "indexed", e.indexed),
    tt(n, "auto", e.auto),
    tt(n, "tint", e.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function cI(t) {
  let e = [];
  return (
    t.rgb !== void 0 && e.push(["rgb", t.rgb]),
    t.theme !== void 0 && e.push(["theme", String(t.theme)]),
    t.indexed !== void 0 && e.push(["indexed", String(t.indexed)]),
    t.auto !== void 0 && e.push(["auto", t.auto ? "1" : "0"]),
    t.tint !== void 0 && e.push(["tint", String(t.tint)]),
    e
  );
}
function Uv(t, e) {
  if (e === void 0) return t ? { ...t } : null;
  if (e === null) return null;
  let n = t ? { ...t } : {};
  return (
    tt(n, "rgb", e.rgb),
    tt(n, "theme", e.theme),
    tt(n, "indexed", e.indexed),
    tt(n, "auto", e.auto),
    tt(n, "tint", e.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function Lr(t, e) {
  return e === void 0
    ? Kn(t)
    : e === null
      ? null
      : {
          style: e.style === void 0 ? (t?.style ?? null) : e.style,
          color: dI(t?.color ?? null, e.color),
        };
}
function dI(t, e) {
  if (e === void 0) return t ? { ...t } : null;
  if (e === null) return null;
  let n = t ? { ...t } : {};
  return (
    tt(n, "rgb", e.rgb),
    tt(n, "theme", e.theme),
    tt(n, "indexed", e.indexed),
    tt(n, "auto", e.auto),
    tt(n, "tint", e.tint),
    Object.keys(n).length === 0 ? null : n
  );
}
function Ov(t) {
  let e = [];
  return (
    t.rgb !== void 0 && e.push(["rgb", t.rgb]),
    t.theme !== void 0 && e.push(["theme", String(t.theme)]),
    t.indexed !== void 0 && e.push(["indexed", String(t.indexed)]),
    t.auto !== void 0 && e.push(["auto", t.auto ? "1" : "0"]),
    t.tint !== void 0 && e.push(["tint", String(t.tint)]),
    e
  );
}
function fI(t) {
  let e = [];
  return (
    t.rgb !== void 0 && e.push(["rgb", t.rgb]),
    t.theme !== void 0 && e.push(["theme", String(t.theme)]),
    t.indexed !== void 0 && e.push(["indexed", String(t.indexed)]),
    t.auto !== void 0 && e.push(["auto", t.auto ? "1" : "0"]),
    t.tint !== void 0 && e.push(["tint", String(t.tint)]),
    e
  );
}
function tt(t, e, n) {
  if (n !== void 0) {
    if (n === null) {
      delete t[e];
      return;
    }
    t[e] = n;
  }
}
function Kn(t) {
  return t ? { style: t.style, color: t.color ? { ...t.color } : null } : null;
}
function Vl(t, e, n) {
  let r = [],
    i = !1;
  for (let [o, s] of t) {
    if (o !== e) {
      r.push([o, s]);
      continue;
    }
    ((i = !0), n !== null && r.push([o, n]));
  }
  return (!i && n !== null && r.push([e, n]), r);
}
function Bl(t, e, n) {
  return n === void 0 ? t : Vl(t, e, String(n));
}
function Qo(t, e, n) {
  return n === void 0 ? t : Vl(t, e, n === null ? null : String(n));
}
function Ut(t, e, n) {
  return n === void 0 ? t : Vl(t, e, n === null ? null : n ? "1" : "0");
}
function Bv(t, e, n) {
  return n === void 0 ? t : Vl(t, e, n);
}
var zv = C(() => {
  fe();
});
function jv(t, e) {
  let n = Wr(e, "borders", "styles.xml"),
    r = Wr(e, "fonts", "styles.xml"),
    i = Wr(e, "fills", "styles.xml"),
    o = Wr(e, "cellXfs", "styles.xml");
  return {
    path: t,
    xml: e,
    borders: L(n.innerXml, "border").map((s) => hI(s.source)),
    fills: L(i.innerXml, "fill").map((s) => pI(s.source)),
    fonts: L(r.innerXml, "font").map((s) => gI(s.source)),
    numberFormats: mI(e),
    cellXfs: L(o.innerXml, "xf").map((s) =>
      bI(s.attributesSource, s.innerXml ?? ""),
    ),
  };
}
function mI(t) {
  let e = new Map(),
    n = A(t, "numFmts");
  if (!n || n.innerXml === null) return e;
  for (let r of L(n.innerXml, "numFmt")) {
    let i = k(r, "numFmtId"),
      o = k(r, "formatCode");
    i === void 0 || o === void 0 || e.set(Number(i), K(o));
  }
  return e;
}
function hI(t) {
  let e = A(t, "border"),
    n = $(e?.attributesSource ?? ""),
    r = e?.innerXml ?? "",
    [i, o] = ye(r, "left");
  r = o;
  let [s, a] = ye(r, "right");
  r = a;
  let [l, u] = ye(r, "top");
  r = u;
  let [c, d] = ye(r, "bottom");
  r = d;
  let [f, m] = ye(r, "diagonal");
  r = m;
  let [h, p] = ye(r, "vertical");
  r = p;
  let [g, S] = ye(r, "horizontal");
  return (
    (r = S),
    {
      definition: {
        left: $r(i?.source ?? null),
        right: $r(s?.source ?? null),
        top: $r(l?.source ?? null),
        bottom: $r(c?.source ?? null),
        diagonal: $r(f?.source ?? null),
        vertical: $r(h?.source ?? null),
        horizontal: $r(g?.source ?? null),
        diagonalUp: Ot(n, "diagonalUp"),
        diagonalDown: Ot(n, "diagonalDown"),
        outline: Ot(n, "outline"),
      },
      extraChildrenXml: /\S/.test(r) ? r : "",
    }
  );
}
function pI(t) {
  let n = A(t, "fill")?.innerXml ?? "",
    [r, i] = ye(n, "patternFill");
  if (!r) return { definition: SI(), extraChildrenXml: /\S/.test(n) ? n : "" };
  let o = $(r.attributesSource),
    s = r.innerXml ?? "",
    a = A(s, "fgColor"),
    l = A(s, "bgColor");
  return {
    definition: {
      patternType: xt(o, "patternType") ?? null,
      fgColor: Kv(a?.source ?? null),
      bgColor: Kv(l?.source ?? null),
    },
    extraChildrenXml: /\S/.test(i) ? i : "",
  };
}
function gI(t) {
  let r = A(t, "font")?.innerXml ?? "",
    [i, o] = ye(r, "b");
  r = o;
  let [s, a] = ye(r, "i");
  r = a;
  let [l, u] = ye(r, "u");
  r = u;
  let [c, d] = ye(r, "strike");
  r = d;
  let [f, m] = ye(r, "outline");
  r = m;
  let [h, p] = ye(r, "shadow");
  r = p;
  let [g, S] = ye(r, "condense");
  r = S;
  let [b, w] = ye(r, "extend");
  r = w;
  let [v, x] = ye(r, "color");
  r = x;
  let [P, N] = ye(r, "sz");
  r = N;
  let [E, D] = ye(r, "name");
  r = D;
  let [_, q] = ye(r, "family");
  r = q;
  let [R, T] = ye(r, "charset");
  r = T;
  let [U, X] = ye(r, "scheme");
  r = X;
  let [O, F] = ye(r, "vertAlign");
  return (
    (r = F),
    {
      definition: {
        bold: i ? !0 : null,
        italic: s ? !0 : null,
        underline: yI(l?.source ?? null),
        strike: c ? !0 : null,
        outline: f ? !0 : null,
        shadow: h ? !0 : null,
        condense: g ? !0 : null,
        extend: b ? !0 : null,
        size: dm(P?.source ?? null),
        name: fm(E?.source ?? null),
        family: dm(_?.source ?? null),
        charset: dm(R?.source ?? null),
        scheme: fm(U?.source ?? null),
        vertAlign: fm(O?.source ?? null),
        color: vI(v?.source ?? null),
      },
      extraChildrenXml: /\S/.test(r) ? r : "",
    }
  );
}
function bI(t, e) {
  let n = $(t),
    [r, i] = ye(e, "alignment"),
    o = r ? $(r.attributesSource) : null;
  return {
    alignmentAttributes: o,
    attributes: n,
    definition: {
      numFmtId: Xl(n, "numFmtId", 0),
      fontId: Xl(n, "fontId", 0),
      fillId: Xl(n, "fillId", 0),
      borderId: Xl(n, "borderId", 0),
      xfId: CI(n, "xfId"),
      quotePrefix: Ot(n, "quotePrefix"),
      pivotButton: Ot(n, "pivotButton"),
      applyNumberFormat: Ot(n, "applyNumberFormat"),
      applyFont: Ot(n, "applyFont"),
      applyFill: Ot(n, "applyFill"),
      applyBorder: Ot(n, "applyBorder"),
      applyAlignment: Ot(n, "applyAlignment"),
      applyProtection: Ot(n, "applyProtection"),
      alignment: o ? wI(o) : null,
    },
    extraChildrenXml: i,
  };
}
function wI(t) {
  let e = {};
  return (
    Hv(e, "horizontal", xt(t, "horizontal")),
    Hv(e, "vertical", xt(t, "vertical")),
    ql(e, "textRotation", xt(t, "textRotation")),
    mm(e, "wrapText", xt(t, "wrapText")),
    mm(e, "shrinkToFit", xt(t, "shrinkToFit")),
    ql(e, "indent", xt(t, "indent")),
    ql(e, "relativeIndent", xt(t, "relativeIndent")),
    mm(e, "justifyLastLine", xt(t, "justifyLastLine")),
    ql(e, "readingOrder", xt(t, "readingOrder")),
    e
  );
}
function SI() {
  return { patternType: null, fgColor: null, bgColor: null };
}
function xt(t, e) {
  return t.find(([n]) => n === e)?.[1];
}
function ye(t, e) {
  let n = A(t, e);
  return n ? [n, t.slice(0, n.start) + t.slice(n.end)] : [null, t];
}
function dm(t) {
  if (!t) return null;
  let e = de(t, "val");
  return e === void 0 ? null : Number(e);
}
function fm(t) {
  return t ? (de(t, "val") ?? null) : null;
}
function yI(t) {
  return t ? (de(t, "val") ?? "single") : null;
}
function vI(t) {
  if (!t) return null;
  let e = {},
    n = de(t, "rgb"),
    r = de(t, "theme"),
    i = de(t, "indexed"),
    o = de(t, "auto"),
    s = de(t, "tint");
  return (
    n !== void 0 && (e.rgb = n),
    r !== void 0 && (e.theme = Number(r)),
    i !== void 0 && (e.indexed = Number(i)),
    o !== void 0 && (e.auto = o === "1" || o === "true"),
    s !== void 0 && (e.tint = Number(s)),
    Object.keys(e).length === 0 ? null : e
  );
}
function Kv(t) {
  if (!t) return null;
  let e = {},
    n = de(t, "rgb"),
    r = de(t, "theme"),
    i = de(t, "indexed"),
    o = de(t, "auto"),
    s = de(t, "tint");
  return (
    n !== void 0 && (e.rgb = n),
    r !== void 0 && (e.theme = Number(r)),
    i !== void 0 && (e.indexed = Number(i)),
    o !== void 0 && (e.auto = o === "1" || o === "true"),
    s !== void 0 && (e.tint = Number(s)),
    Object.keys(e).length === 0 ? null : e
  );
}
function $r(t) {
  if (!t) return null;
  let e = de(t, "style") ?? null,
    n = A(t, "color"),
    r = kI(n?.source ?? null);
  return { style: e, color: r };
}
function kI(t) {
  if (!t) return null;
  let e = {},
    n = de(t, "rgb"),
    r = de(t, "theme"),
    i = de(t, "indexed"),
    o = de(t, "auto"),
    s = de(t, "tint");
  return (
    n !== void 0 && (e.rgb = n),
    r !== void 0 && (e.theme = Number(r)),
    i !== void 0 && (e.indexed = Number(i)),
    o !== void 0 && (e.auto = o === "1" || o === "true"),
    s !== void 0 && (e.tint = Number(s)),
    Object.keys(e).length === 0 ? null : e
  );
}
function Xl(t, e, n) {
  let r = xt(t, e);
  return r === void 0 ? n : Number(r);
}
function CI(t, e) {
  let n = xt(t, e);
  return n === void 0 ? null : Number(n);
}
function Ot(t, e) {
  let n = xt(t, e);
  return n === void 0 ? null : n === "1" || n === "true";
}
function Hv(t, e, n) {
  n !== void 0 && (t[e] = n);
}
function ql(t, e, n) {
  n !== void 0 && (t[e] = Number(n));
}
function mm(t, e, n) {
  n !== void 0 && (t[e] = n === "1" || n === "true");
}
var hm = C(() => {
  fe();
  xe();
  om();
});
function Yv(t, e, n, r) {
  if (t) return t;
  let i = e.sharedStringsPath;
  return !i || !n(i) ? [] : hw(r(i));
}
function Gv(t, e, n, r) {
  if (t !== void 0) return t;
  let i = e.stylesPath;
  return !i || !n(i) ? null : jv(i, r(i));
}
function Jv(t, e) {
  let n = t.indexOf(e);
  n !== -1 && t.splice(n, 1);
}
function pm(t, e) {
  return !!(t && (t.workbookPath === e || t.workbookRelsPath === e));
}
function gm(t, e) {
  return !!(
    t &&
    (t.stylesPath === e || t.workbookPath === e || t.workbookRelsPath === e)
  );
}
function _l(t, e) {
  return !!(t && t.sharedStringsPath === e);
}
var Zv = C(() => {
  Ba();
  hm();
});
function bm(t) {
  let e = II(t.createdAt ?? new Date()),
    n = t.creator ?? "fastxlsx",
    r = t.lastModifiedBy ?? n;
  return [
    Hn("_rels/.rels", RI()),
    Hn("[Content_Types].xml", EI()),
    Hn("docProps/app.xml", PI(t.sheetName)),
    Hn("docProps/core.xml", AI(e, n, r)),
    Hn("xl/_rels/workbook.xml.rels", NI()),
    Hn("xl/styles.xml", DI()),
    Hn("xl/workbook.xml", TI(t.sheetName)),
    Hn("xl/worksheets/sheet1.xml", rl()),
  ];
}
function Hn(t, e) {
  return { path: t, data: xI.encode(e) };
}
function RI() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
}
function EI() {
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
function PI(t) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>fastxlsx</Application>
  <HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>1</vt:i4></vt:variant></vt:vector></HeadingPairs>
  <TitlesOfParts><vt:vector size="1" baseType="lpstr"><vt:lpstr>${z(t)}</vt:lpstr></vt:vector></TitlesOfParts>
</Properties>`;
}
function AI(t, e, n) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:creator>${z(e)}</dc:creator>
  <cp:lastModifiedBy>${z(n)}</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${t}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${t}</dcterms:modified>
</cp:coreProperties>`;
}
function NI() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
}
function DI() {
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
function TI(t) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${z(t)}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;
}
function II(t) {
  return t.toISOString().replace(/\.\d{3}Z$/, "Z");
}
var xI,
  Qv = C(() => {
    fe();
    Lo();
    xI = new TextEncoder();
  });
function jI(t, e) {
  return qI(t, { i: 2 }, e && e.out, e && e.dictionary);
}
function tk(t, e) {
  if (e) {
    for (var n = new Me(t.length), r = 0; r < t.length; ++r)
      n[r] = t.charCodeAt(r);
    return n;
  }
  if (ek) return ek.encode(t);
  for (
    var i = t.length,
      o = new Me(t.length + (t.length >> 1)),
      s = 0,
      a = function (c) {
        o[s++] = c;
      },
      r = 0;
    r < i;
    ++r
  ) {
    if (s + 5 > o.length) {
      var l = new Me(s + 8 + ((i - r) << 1));
      (l.set(o), (o = l));
    }
    var u = t.charCodeAt(r);
    u < 128 || e
      ? a(u)
      : u < 2048
        ? (a(192 | (u >> 6)), a(128 | (u & 63)))
        : u > 55295 && u < 57344
          ? ((u = (65536 + (u & 1047552)) | (t.charCodeAt(++r) & 1023)),
            a(240 | (u >> 18)),
            a(128 | ((u >> 12) & 63)),
            a(128 | ((u >> 6) & 63)),
            a(128 | (u & 63)))
          : (a(224 | (u >> 12)), a(128 | ((u >> 6) & 63)), a(128 | (u & 63)));
  }
  return Kl(o, 0, s);
}
function JI(t, e) {
  if (e) {
    for (var n = "", r = 0; r < t.length; r += 16384)
      n += String.fromCharCode.apply(null, t.subarray(r, r + 16384));
    return n;
  } else {
    if (km) return km.decode(t);
    var i = GI(t),
      o = i.s,
      n = i.r;
    return (n.length && Ie(8), o);
  }
}
function mk(t, e) {
  for (var n = {}, r = t.length - 22; Vt(t, r) != 101010256; --r)
    (!r || t.length - r > 65558) && Ie(13);
  var i = Jt(t, r + 8);
  if (!i) return {};
  var o = Vt(t, r + 16),
    s = o == 4294967295 || i == 65535;
  if (s) {
    var a = Vt(t, r - 12);
    ((s = Vt(t, a) == 101075792),
      s && ((i = Vt(t, a + 32)), (o = Vt(t, a + 48))));
  }
  for (var l = e && e.filter, u = 0; u < i; ++u) {
    var c = QI(t, o, s),
      d = c[0],
      f = c[1],
      m = c[2],
      h = c[3],
      p = c[4],
      g = c[5],
      S = ZI(t, g);
    ((o = p),
      (!l || l({ name: h, size: f, originalSize: m, compression: d })) &&
        (d
          ? d == 8
            ? (n[h] = jI(t.subarray(S, S + f), { out: new Me(m) }))
            : Ie(14, "unknown compression type " + d)
          : (n[h] = Kl(t, S, S + f))));
  }
  return n;
}
var rk,
  MI,
  WI,
  Me,
  Ei,
  FI,
  ik,
  ok,
  LI,
  sk,
  ak,
  lk,
  $I,
  uk,
  UI,
  b2,
  vm,
  fn,
  oe,
  es,
  ts,
  oe,
  oe,
  oe,
  oe,
  ck,
  oe,
  OI,
  BI,
  wm,
  Bt,
  Sm,
  VI,
  Kl,
  XI,
  Ie,
  qI,
  _I,
  zI,
  KI,
  HI,
  Jt,
  Vt,
  ym,
  Re,
  ek,
  km,
  YI,
  GI,
  ZI,
  QI,
  eM,
  zl,
  nk,
  tM,
  dk,
  fk,
  hk = C(() => {
    ((rk = require("module")), (MI = (0, rk.createRequire)("/")));
    try {
      WI = MI("worker_threads").Worker;
    } catch {}
    ((Me = Uint8Array),
      (Ei = Uint16Array),
      (FI = Int32Array),
      (ik = new Me([
        0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4,
        5, 5, 5, 5, 0, 0, 0, 0,
      ])),
      (ok = new Me([
        0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10,
        10, 11, 11, 12, 12, 13, 13, 0, 0,
      ])),
      (LI = new Me([
        16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
      ])),
      (sk = function (t, e) {
        for (var n = new Ei(31), r = 0; r < 31; ++r) n[r] = e += 1 << t[r - 1];
        for (var i = new FI(n[30]), r = 1; r < 30; ++r)
          for (var o = n[r]; o < n[r + 1]; ++o) i[o] = ((o - n[r]) << 5) | r;
        return { b: n, r: i };
      }),
      (ak = sk(ik, 2)),
      (lk = ak.b),
      ($I = ak.r));
    ((lk[28] = 258), ($I[258] = 28));
    ((uk = sk(ok, 0)), (UI = uk.b), (b2 = uk.r), (vm = new Ei(32768)));
    for (oe = 0; oe < 32768; ++oe)
      ((fn = ((oe & 43690) >> 1) | ((oe & 21845) << 1)),
        (fn = ((fn & 52428) >> 2) | ((fn & 13107) << 2)),
        (fn = ((fn & 61680) >> 4) | ((fn & 3855) << 4)),
        (vm[oe] = (((fn & 65280) >> 8) | ((fn & 255) << 8)) >> 1));
    ((es = function (t, e, n) {
      for (var r = t.length, i = 0, o = new Ei(e); i < r; ++i)
        t[i] && ++o[t[i] - 1];
      var s = new Ei(e);
      for (i = 1; i < e; ++i) s[i] = (s[i - 1] + o[i - 1]) << 1;
      var a;
      if (n) {
        a = new Ei(1 << e);
        var l = 15 - e;
        for (i = 0; i < r; ++i)
          if (t[i])
            for (
              var u = (i << 4) | t[i],
                c = e - t[i],
                d = s[t[i] - 1]++ << c,
                f = d | ((1 << c) - 1);
              d <= f;
              ++d
            )
              a[vm[d] >> l] = u;
      } else
        for (a = new Ei(r), i = 0; i < r; ++i)
          t[i] && (a[i] = vm[s[t[i] - 1]++] >> (15 - t[i]));
      return a;
    }),
      (ts = new Me(288)));
    for (oe = 0; oe < 144; ++oe) ts[oe] = 8;
    for (oe = 144; oe < 256; ++oe) ts[oe] = 9;
    for (oe = 256; oe < 280; ++oe) ts[oe] = 7;
    for (oe = 280; oe < 288; ++oe) ts[oe] = 8;
    ck = new Me(32);
    for (oe = 0; oe < 32; ++oe) ck[oe] = 5;
    ((OI = es(ts, 9, 1)),
      (BI = es(ck, 5, 1)),
      (wm = function (t) {
        for (var e = t[0], n = 1; n < t.length; ++n) t[n] > e && (e = t[n]);
        return e;
      }),
      (Bt = function (t, e, n) {
        var r = (e / 8) | 0;
        return ((t[r] | (t[r + 1] << 8)) >> (e & 7)) & n;
      }),
      (Sm = function (t, e) {
        var n = (e / 8) | 0;
        return (t[n] | (t[n + 1] << 8) | (t[n + 2] << 16)) >> (e & 7);
      }),
      (VI = function (t) {
        return ((t + 7) / 8) | 0;
      }),
      (Kl = function (t, e, n) {
        return (
          (e == null || e < 0) && (e = 0),
          (n == null || n > t.length) && (n = t.length),
          new Me(t.subarray(e, n))
        );
      }),
      (XI = [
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
      ]),
      (Ie = function (t, e, n) {
        var r = new Error(e || XI[t]);
        if (
          ((r.code = t),
          Error.captureStackTrace && Error.captureStackTrace(r, Ie),
          !n)
        )
          throw r;
        return r;
      }),
      (qI = function (t, e, n, r) {
        var i = t.length,
          o = r ? r.length : 0;
        if (!i || (e.f && !e.l)) return n || new Me(0);
        var s = !n,
          a = s || e.i != 2,
          l = e.i;
        s && (n = new Me(i * 3));
        var u = function (Yg) {
            var Gg = n.length;
            if (Yg > Gg) {
              var Jg = new Me(Math.max(Gg * 2, Yg));
              (Jg.set(n), (n = Jg));
            }
          },
          c = e.f || 0,
          d = e.p || 0,
          f = e.b || 0,
          m = e.l,
          h = e.d,
          p = e.m,
          g = e.n,
          S = i * 8;
        do {
          if (!m) {
            c = Bt(t, d, 1);
            var b = Bt(t, d + 1, 3);
            if (((d += 3), b))
              if (b == 1) ((m = OI), (h = BI), (p = 9), (g = 5));
              else if (b == 2) {
                var P = Bt(t, d, 31) + 257,
                  N = Bt(t, d + 10, 15) + 4,
                  E = P + Bt(t, d + 5, 31) + 1;
                d += 14;
                for (var D = new Me(E), _ = new Me(19), q = 0; q < N; ++q)
                  _[LI[q]] = Bt(t, d + q * 3, 7);
                d += N * 3;
                for (
                  var R = wm(_), T = (1 << R) - 1, U = es(_, R, 1), q = 0;
                  q < E;
                ) {
                  var X = U[Bt(t, d, T)];
                  d += X & 15;
                  var w = X >> 4;
                  if (w < 16) D[q++] = w;
                  else {
                    var O = 0,
                      F = 0;
                    for (
                      w == 16
                        ? ((F = 3 + Bt(t, d, 3)), (d += 2), (O = D[q - 1]))
                        : w == 17
                          ? ((F = 3 + Bt(t, d, 7)), (d += 3))
                          : w == 18 && ((F = 11 + Bt(t, d, 127)), (d += 7));
                      F--;
                    )
                      D[q++] = O;
                  }
                }
                var B = D.subarray(0, P),
                  V = D.subarray(P);
                ((p = wm(B)),
                  (g = wm(V)),
                  (m = es(B, p, 1)),
                  (h = es(V, g, 1)));
              } else Ie(1);
            else {
              var w = VI(d) + 4,
                v = t[w - 4] | (t[w - 3] << 8),
                x = w + v;
              if (x > i) {
                l && Ie(0);
                break;
              }
              (a && u(f + v),
                n.set(t.subarray(w, x), f),
                (e.b = f += v),
                (e.p = d = x * 8),
                (e.f = c));
              continue;
            }
            if (d > S) {
              l && Ie(0);
              break;
            }
          }
          a && u(f + 131072);
          for (var se = (1 << p) - 1, Ee = (1 << g) - 1, Ye = d; ; Ye = d) {
            var O = m[Sm(t, d) & se],
              pt = O >> 4;
            if (((d += O & 15), d > S)) {
              l && Ie(0);
              break;
            }
            if ((O || Ie(2), pt < 256)) n[f++] = pt;
            else if (pt == 256) {
              ((Ye = d), (m = null));
              break;
            } else {
              var dr = pt - 254;
              if (pt > 264) {
                var q = pt - 257,
                  An = ik[q];
                ((dr = Bt(t, d, (1 << An) - 1) + lk[q]), (d += An));
              }
              var fr = h[Sm(t, d) & Ee],
                wd = fr >> 4;
              (fr || Ie(3), (d += fr & 15));
              var V = UI[wd];
              if (wd > 3) {
                var An = ok[wd];
                ((V += Sm(t, d) & ((1 << An) - 1)), (d += An));
              }
              if (d > S) {
                l && Ie(0);
                break;
              }
              a && u(f + 131072);
              var Hg = f + dr;
              if (f < V) {
                var jg = o - V,
                  KN = Math.min(V, Hg);
                for (jg + f < 0 && Ie(3); f < KN; ++f) n[f] = r[jg + f];
              }
              for (; f < Hg; ++f) n[f] = n[f - V];
            }
          }
          ((e.l = m),
            (e.p = Ye),
            (e.b = f),
            (e.f = c),
            m && ((c = 1), (e.m = p), (e.d = h), (e.n = g)));
        } while (!c);
        return f != n.length && s ? Kl(n, 0, f) : n.subarray(0, f);
      }),
      (_I = new Me(0)),
      (zI = (function () {
        for (var t = new Int32Array(256), e = 0; e < 256; ++e) {
          for (var n = e, r = 9; --r;) n = (n & 1 && -306674912) ^ (n >>> 1);
          t[e] = n;
        }
        return t;
      })()),
      (KI = function () {
        var t = -1;
        return {
          p: function (e) {
            for (var n = t, r = 0; r < e.length; ++r)
              n = zI[(n & 255) ^ e[r]] ^ (n >>> 8);
            t = n;
          },
          d: function () {
            return ~t;
          },
        };
      }),
      (HI = function (t, e) {
        var n = {};
        for (var r in t) n[r] = t[r];
        for (var r in e) n[r] = e[r];
        return n;
      }),
      (Jt = function (t, e) {
        return t[e] | (t[e + 1] << 8);
      }),
      (Vt = function (t, e) {
        return (
          (t[e] | (t[e + 1] << 8) | (t[e + 2] << 16) | (t[e + 3] << 24)) >>> 0
        );
      }),
      (ym = function (t, e) {
        return Vt(t, e) + Vt(t, e + 4) * 4294967296;
      }),
      (Re = function (t, e, n) {
        for (; n; ++e) ((t[e] = n), (n >>>= 8));
      }));
    ((ek = typeof TextEncoder < "u" && new TextEncoder()),
      (km = typeof TextDecoder < "u" && new TextDecoder()),
      (YI = 0));
    try {
      (km.decode(_I, { stream: !0 }), (YI = 1));
    } catch {}
    GI = function (t) {
      for (var e = "", n = 0; ;) {
        var r = t[n++],
          i = (r > 127) + (r > 223) + (r > 239);
        if (n + i > t.length) return { s: e, r: Kl(t, n - 1) };
        i
          ? i == 3
            ? ((r =
                (((r & 15) << 18) |
                  ((t[n++] & 63) << 12) |
                  ((t[n++] & 63) << 6) |
                  (t[n++] & 63)) -
                65536),
              (e += String.fromCharCode(55296 | (r >> 10), 56320 | (r & 1023))))
            : i & 1
              ? (e += String.fromCharCode(((r & 31) << 6) | (t[n++] & 63)))
              : (e += String.fromCharCode(
                  ((r & 15) << 12) | ((t[n++] & 63) << 6) | (t[n++] & 63),
                ))
          : (e += String.fromCharCode(r));
      }
    };
    ((ZI = function (t, e) {
      return e + 30 + Jt(t, e + 26) + Jt(t, e + 28);
    }),
      (QI = function (t, e, n) {
        var r = Jt(t, e + 28),
          i = JI(t.subarray(e + 46, e + 46 + r), !(Jt(t, e + 8) & 2048)),
          o = e + 46 + r,
          s = Vt(t, e + 20),
          a =
            n && s == 4294967295 ? eM(t, o) : [s, Vt(t, e + 24), Vt(t, e + 42)],
          l = a[0],
          u = a[1],
          c = a[2];
        return [Jt(t, e + 10), l, u, i, o + Jt(t, e + 30) + Jt(t, e + 32), c];
      }),
      (eM = function (t, e) {
        for (; Jt(t, e) != 1; e += 4 + Jt(t, e + 2));
        return [ym(t, e + 12), ym(t, e + 4), ym(t, e + 20)];
      }),
      (zl = function (t) {
        var e = 0;
        if (t)
          for (var n in t) {
            var r = t[n].length;
            (r > 65535 && Ie(9), (e += r + 4));
          }
        return e;
      }),
      (nk = function (t, e, n, r, i, o, s, a) {
        var l = r.length,
          u = n.extra,
          c = a && a.length,
          d = zl(u);
        (Re(t, e, s != null ? 33639248 : 67324752),
          (e += 4),
          s != null && ((t[e++] = 20), (t[e++] = n.os)),
          (t[e] = 20),
          (e += 2),
          (t[e++] = (n.flag << 1) | (o < 0 && 8)),
          (t[e++] = i && 8),
          (t[e++] = n.compression & 255),
          (t[e++] = n.compression >> 8));
        var f = new Date(n.mtime == null ? Date.now() : n.mtime),
          m = f.getFullYear() - 1980;
        if (
          ((m < 0 || m > 119) && Ie(10),
          Re(
            t,
            e,
            (m << 25) |
              ((f.getMonth() + 1) << 21) |
              (f.getDate() << 16) |
              (f.getHours() << 11) |
              (f.getMinutes() << 5) |
              (f.getSeconds() >> 1),
          ),
          (e += 4),
          o != -1 &&
            (Re(t, e, n.crc),
            Re(t, e + 4, o < 0 ? -o - 2 : o),
            Re(t, e + 8, n.size)),
          Re(t, e + 12, l),
          Re(t, e + 14, d),
          (e += 16),
          s != null &&
            (Re(t, e, c), Re(t, e + 6, n.attrs), Re(t, e + 10, s), (e += 14)),
          t.set(r, e),
          (e += l),
          d)
        )
          for (var h in u) {
            var p = u[h],
              g = p.length;
            (Re(t, e, +h), Re(t, e + 2, g), t.set(p, e + 4), (e += 4 + g));
          }
        return (c && (t.set(a, e), (e += c)), e);
      }),
      (tM = function (t, e, n, r, i) {
        (Re(t, e, 101010256),
          Re(t, e + 8, n),
          Re(t, e + 10, n),
          Re(t, e + 12, r),
          Re(t, e + 16, i));
      }),
      (dk = (function () {
        function t(e) {
          ((this.filename = e),
            (this.c = KI()),
            (this.size = 0),
            (this.compression = 0));
        }
        return (
          (t.prototype.process = function (e, n) {
            this.ondata(null, e, n);
          }),
          (t.prototype.push = function (e, n) {
            (this.ondata || Ie(5),
              this.c.p(e),
              (this.size += e.length),
              n && (this.crc = this.c.d()),
              this.process(e, n || !1));
          }),
          t
        );
      })()),
      (fk = (function () {
        function t(e) {
          ((this.ondata = e), (this.u = []), (this.d = 1));
        }
        return (
          (t.prototype.add = function (e) {
            var n = this;
            if ((this.ondata || Ie(5), this.d & 2))
              this.ondata(Ie(4 + (this.d & 1) * 8, 0, 1), null, !1);
            else {
              var r = tk(e.filename),
                i = r.length,
                o = e.comment,
                s = o && tk(o),
                a = i != e.filename.length || (s && o.length != s.length),
                l = i + zl(e.extra) + 30;
              i > 65535 && this.ondata(Ie(11, 0, 1), null, !1);
              var u = new Me(l);
              nk(u, 0, e, r, a, -1);
              var c = [u],
                d = function () {
                  for (var g = 0, S = c; g < S.length; g++) {
                    var b = S[g];
                    n.ondata(null, b, !1);
                  }
                  c = [];
                },
                f = this.d;
              this.d = 0;
              var m = this.u.length,
                h = HI(e, {
                  f: r,
                  u: a,
                  o: s,
                  t: function () {
                    e.terminate && e.terminate();
                  },
                  r: function () {
                    if ((d(), f)) {
                      var g = n.u[m + 1];
                      g ? g.r() : (n.d = 1);
                    }
                    f = 1;
                  },
                }),
                p = 0;
              ((e.ondata = function (g, S, b) {
                if (g) (n.ondata(g, S, b), n.terminate());
                else if (((p += S.length), c.push(S), b)) {
                  var w = new Me(16);
                  (Re(w, 0, 134695760),
                    Re(w, 4, e.crc),
                    Re(w, 8, p),
                    Re(w, 12, e.size),
                    c.push(w),
                    (h.c = p),
                    (h.b = l + p + 16),
                    (h.crc = e.crc),
                    (h.size = e.size),
                    f && h.r(),
                    (f = 1));
                } else f && d();
              }),
                this.u.push(h));
            }
          }),
          (t.prototype.end = function () {
            var e = this;
            if (this.d & 2) {
              this.ondata(Ie(4 + (this.d & 1) * 8, 0, 1), null, !0);
              return;
            }
            (this.d
              ? this.e()
              : this.u.push({
                  r: function () {
                    e.d & 1 && (e.u.splice(-1, 1), e.e());
                  },
                  t: function () {},
                }),
              (this.d = 3));
          }),
          (t.prototype.e = function () {
            for (
              var e = 0, n = 0, r = 0, i = 0, o = this.u;
              i < o.length;
              i++
            ) {
              var s = o[i];
              r += 46 + s.f.length + zl(s.extra) + (s.o ? s.o.length : 0);
            }
            for (var a = new Me(r + 22), l = 0, u = this.u; l < u.length; l++) {
              var s = u[l];
              (nk(a, e, s, s.f, s.u, -s.c - 2, n, s.o),
                (e += 46 + s.f.length + zl(s.extra) + (s.o ? s.o.length : 0)),
                (n += s.b));
            }
            (tM(a, e, this.u.length, r, n),
              this.ondata(null, a, !0),
              (this.d = 2));
          }),
          (t.prototype.terminate = function () {
            for (var e = 0, n = this.u; e < n.length; e++) {
              var r = n[e];
              r.t();
            }
            this.d = 2;
          }),
          t
        );
      })()));
  });
async function nM(t) {
  let e = await (await import("node:fs/promises")).readdir(t),
    n = [];
  for (let r of e) {
    let i = (0, ns.join)(t, r),
      o = await (await import("node:fs/promises")).stat(i);
    n.push({ name: r, isDirectory: o.isDirectory() });
  }
  return (n.sort((r, i) => r.name.localeCompare(i.name)), n);
}
var Ur,
  ns,
  pk,
  Cm,
  Pi,
  gk = C(() => {
    ((Ur = require("node:fs/promises")),
      (ns = require("node:path")),
      (pk = require("node:zlib")));
    hk();
    ((Cm = class extends dk {
      compression = 8;
      process(e, n) {
        this.ondata(null, (0, pk.deflateRawSync)(e, { level: 6 }), n);
      }
    }),
      (Pi = class {
        async readArchive(e) {
          let n = await (0, Ur.readFile)(e);
          return this.readArchiveData(new Uint8Array(n));
        }
        async writeArchive(e, n) {
          let r = (0, ns.dirname)(e);
          (r !== "." && (await (0, Ur.mkdir)(r, { recursive: !0 })),
            await (0, Ur.writeFile)(e, this.writeArchiveData(n)));
        }
        readArchiveData(e) {
          let n = mk(e instanceof Uint8Array ? e : new Uint8Array(e));
          return Object.keys(n)
            .sort((r, i) => r.localeCompare(i))
            .map((r) => ({ path: r, data: n[r] }));
        }
        writeArchiveData(e) {
          let n = new Map();
          for (let l of e) n.set(l.path, l.data);
          let r = [],
            i = 0,
            o = new fk((l, u) => {
              if (l) throw l;
              (r.push(u), (i += u.length));
            });
          for (let [l, u] of n) {
            let c = new Cm(l);
            (o.add(c), c.push(u, !0));
          }
          o.end();
          let s = new Uint8Array(i),
            a = 0;
          for (let l of r) (s.set(l, a), (a += l.length));
          return s;
        }
        async readDirectoryEntries(e, n = e) {
          let r = [],
            i = [e];
          for (; i.length > 0;) {
            let o = i.pop();
            if (!o) continue;
            let s = await nM(o);
            for (let a of s) {
              let l = (0, ns.join)(o, a.name);
              if (a.isDirectory) {
                i.push(l);
                continue;
              }
              let u = l.slice(n.length + 1).replaceAll("\\", "/");
              r.push({ path: u, data: await (0, Ur.readFile)(l) });
            }
          }
          return (r.sort((o, s) => o.path.localeCompare(s.path)), r);
        }
      }));
  });
function bk(t, e) {
  let n = e("_rels/.rels"),
    i = (xm(n, /\/officeDocument$/) ?? "xl/workbook.xml").replace(/^\/+/, ""),
    o = dn(i),
    s = `${o}/_rels/${vi(i)}.rels`,
    a = e(i),
    l = e(s),
    u = rM(l, o),
    c = iM(t, a, u),
    d = xm(l, /\/sharedStrings$/, o),
    f = xm(l, /\/styles$/, o);
  return {
    workbookDir: o,
    workbookPath: i,
    workbookRelsPath: s,
    sharedStringsPath: d,
    stylesPath: f,
    sheets: c,
  };
}
function rM(t, e) {
  let n = new Map();
  for (let r of L(t, "Relationship")) {
    if (!r.selfClosing) continue;
    let i = k(r, "Id"),
      o = k(r, "Target");
    !i || !o || n.set(i, _n(e, o));
  }
  return n;
}
function iM(t, e, n) {
  let r = [];
  for (let i of L(e, "sheet")) {
    let o = k(i, "name"),
      s = k(i, "r:id");
    if (!o || !s) continue;
    let a = n.get(s);
    a && r.push(new Go(t, { name: o, path: a, relationshipId: s }));
  }
  return r;
}
function xm(t, e, n = "") {
  for (let r of L(t, "Relationship")) {
    if (!r.selfClosing) continue;
    let i = k(r, "Type"),
      o = k(r, "Target");
    if (!(!i || !o || !e.test(i))) return n ? _n(n, o) : o.replace(/^\/+/, "");
  }
}
var wk = C(() => {
  Tl();
  ki();
  xe();
});
function uM(t) {
  let e = t && t.length > 0 ? t : ["Sheet1"];
  return e.map((n, r) => {
    let i =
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
    Jo(i.name);
    let o = i.visibility ?? "visible";
    if ((rm(o), r > 0 && e.some((s, a) => a < r && nS(cM(s), i.name))))
      throw new y(`Sheet already exists: ${i.name}`);
    return { ...i, visibility: o };
  });
}
function cM(t) {
  return typeof t == "string" ? t : t.name;
}
function dM(t) {
  if (t < 1) return "A1";
  let e = t,
    n = "";
  for (; e > 0;) {
    let r = (e - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (e = Math.floor((e - 1) / 26)));
  }
  return `${n}1`;
}
var oM,
  sM,
  aM,
  lM,
  Hl,
  $e,
  Rm = C(() => {
    Oa();
    ue();
    sf();
    Tl();
    bi();
    Ba();
    Yf();
    xv();
    Lo();
    ef();
    Av();
    om();
    zv();
    Zv();
    hm();
    Qv();
    Xf();
    sl();
    gk();
    wk();
    ki();
    xe();
    fe();
    ((oM = new TextDecoder()),
      (sM = new TextEncoder()),
      (aM =
        "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"),
      (lM =
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet"),
      (Hl = new Map([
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
      ])),
      ($e = class t {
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
        constructor(e, n = new Pi(), r = {}) {
          ((this.adapter = n),
            (this.entries = new Map()),
            (this.entryOrder = []));
          let i = r.cloneEntryData ?? !0;
          for (let o of e)
            (this.entryOrder.push(o.path),
              this.entries.set(o.path, i ? new Uint8Array(o.data) : o.data));
        }
        static async open(e) {
          let n = new Pi(),
            r = await n.readArchive(e);
          return new t(r, n, { cloneEntryData: !1 });
        }
        static fromUint8Array(e) {
          let n = new Pi();
          return new t(n.readArchiveData(e), n, { cloneEntryData: !1 });
        }
        static fromArrayBuffer(e) {
          return t.fromUint8Array(new Uint8Array(e));
        }
        static fromEntries(e) {
          return new t(e);
        }
        static create(e = "Sheet1") {
          if (typeof e == "string") return (Jo(e), new t(bm({ sheetName: e })));
          let n = e,
            r = uM(n.sheets);
          if (r.length === 0)
            throw new y("Workbook.create requires at least one sheet");
          if (r.every((s) => s.visibility !== "visible"))
            throw new y("Workbook.create requires at least one visible sheet");
          let i = n.author ?? "fastxlsx",
            o = new t(
              bm({
                createdAt: n.createdAt,
                creator: i,
                lastModifiedBy: n.modifiedBy ?? i,
                sheetName: r[0].name,
              }),
            );
          return (
            o.batch((s) => {
              for (let l = 1; l < r.length; l += 1) s.addSheet(r[l].name);
              for (let l of r) {
                let u = s.getSheet(l.name);
                if (
                  (l.headers &&
                    l.headers.length > 0 &&
                    (u.setHeaders(l.headers),
                    l.headerStyle &&
                      u.setRangeStyle(
                        `A1:${dM(l.headers.length)}`,
                        l.headerStyle,
                      )),
                  l.records && l.records.length > 0 && u.addRecords(l.records),
                  l.columnWidths)
                )
                  for (let [c, d] of Object.entries(l.columnWidths))
                    u.setColumnWidth(c, d);
                if (l.rowHeights)
                  for (let [c, d] of Object.entries(l.rowHeights)) {
                    let f = Number(c);
                    if (!Number.isInteger(f) || f < 1)
                      throw new y(`Invalid row number: ${c}`);
                    u.setRowHeight(f, d);
                  }
                if (l.rangeStyles)
                  for (let c of l.rangeStyles)
                    (c.patch && u.setRangeStyle(c.range, c.patch),
                      c.numberFormat !== void 0 &&
                        u.setRangeNumberFormat(c.range, c.numberFormat),
                      c.backgroundColor !== void 0 &&
                        u.setRangeBackgroundColor(c.range, c.backgroundColor));
                if (
                  (l.frozenPane &&
                    u.freezePane(
                      l.frozenPane.columnCount,
                      l.frozenPane.rowCount ?? 0,
                    ),
                  l.printArea !== void 0 && u.setPrintArea(l.printArea),
                  l.printTitles !== void 0 && u.setPrintTitles(l.printTitles),
                  l.comments)
                )
                  for (let c of l.comments)
                    u.setComment(c.address, c.text, {
                      author: c.author ?? void 0,
                    });
              }
              for (let l of r)
                l.visibility !== "visible" &&
                  s.setSheetVisibility(l.name, l.visibility);
              let a =
                n.activeSheet ?? r.find((l) => l.visibility === "visible").name;
              s.setActiveSheet(a);
            }),
            o
          );
        }
        listEntries() {
          return [...this.entryOrder];
        }
        createConfigSheet(e, n = {}) {
          let r = this.addSheet(e),
            i = n.headerRow ?? 1,
            o = n.headers ?? ["Key", "Value"];
          return (
            r.setHeaders(o, i),
            n.records && n.records.length > 0 && r.addRecords(n.records, i),
            r
          );
        }
        createTableSheet(e, n = {}) {
          let r = this.addSheet(e),
            i = n.headerRow ?? 1;
          return (
            n.headers && n.headers.length > 0 && r.setHeaders(n.headers, i),
            n.records &&
              n.records.length > 0 &&
              r.importRecords(n.records, {
                headerRow: i,
                mode: n.headers && n.headers.length > 0 ? "append" : "replace",
              }),
            r
          );
        }
        getSheets() {
          return [...this.getWorkbookContext().sheets];
        }
        batch(e) {
          this.batchDepth += 1;
          try {
            return e(this);
          } finally {
            if (((this.batchDepth -= 1), this.batchDepth === 0)) {
              for (let n of this.batchedSheets) n.finalizeBatchWrite();
              this.batchedSheets.clear();
            }
          }
        }
        recalculate() {
          return pS(this);
        }
        getSheetNames() {
          return this.getWorkbookContext().sheets.map((e) => e.name);
        }
        getSheet(e) {
          return Nr(this.getWorkbookContext().sheets, e);
        }
        hasSheet(e) {
          return this.tryGetSheet(e) !== null;
        }
        tryGetSheet(e) {
          return wi(this.getWorkbookContext().sheets, e);
        }
        getActiveSheet() {
          let e = this.getWorkbookContext(),
            n = Gf(this.readEntryText(e.workbookPath), e.sheets.length);
          return e.sheets[n] ?? e.sheets[0];
        }
        getSheetReadVersion(e) {
          this.flushBatchedSheets();
          let n = this.getSheet(e);
          return JSON.stringify([
            n.path,
            this.sheetReadRevisions.get(n.path) ?? 0,
            this.sharedReadRevision,
          ]);
        }
        getManifest() {
          return Ky(this);
        }
        readSheetWindow(e, n, r) {
          let i = this.getSheet(e);
          return r?.mode === "value"
            ? i.readWindow(n, { mode: "value" })
            : i.readWindow(n);
        }
        readSheetValueWindow(e, n) {
          return this.getSheet(e).readValueWindow(n);
        }
        getStyle(e) {
          return (
            Ke(e),
            Vv(this.getStylesCache()?.cellXfs[e]?.definition ?? null)
          );
        }
        getNumberFormat(e) {
          Ke(e);
          let r = this.getStylesCache()?.numberFormats.get(e);
          if (r !== void 0) return { builtin: !1, code: r, numFmtId: e };
          let i = Hl.get(e);
          return i !== void 0 ? { builtin: !0, code: i, numFmtId: e } : null;
        }
        getFont(e) {
          return (
            Ke(e),
            Xv(this.getStylesCache()?.fonts[e]?.definition ?? null)
          );
        }
        getFill(e) {
          return (
            Ke(e),
            qv(this.getStylesCache()?.fills[e]?.definition ?? null)
          );
        }
        getBorder(e) {
          return (
            Ke(e),
            _v(this.getStylesCache()?.borders[e]?.definition ?? null)
          );
        }
        updateNumberFormat(e, n) {
          (Ke(e), Ll(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          if (!r.numberFormats.has(e))
            throw Hl.has(e)
              ? new y(`Cannot update builtin number format: ${e}`)
              : new y(`Number format not found: ${e}`);
          this.writeEntryText(r.path, Ul(r.xml, e, n));
        }
        cloneNumberFormat(e, n) {
          (Ke(e), n !== void 0 && Ll(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = n ?? r.numberFormats.get(e) ?? Hl.get(e);
          if (i === void 0) throw new y(`Number format not found: ${e}`);
          let o = cm(r.numberFormats);
          return (this.writeEntryText(r.path, Ul(r.xml, o, i)), o);
        }
        ensureNumberFormat(e) {
          Ll(e);
          for (let [i, o] of Hl) if (o === e) return i;
          let n = this.getStylesCache();
          if (!n) throw new y("Workbook styles.xml not found");
          for (let [i, o] of n.numberFormats) if (o === e) return i;
          let r = cm(n.numberFormats);
          return (this.writeEntryText(n.path, Ul(n.xml, r, e)), r);
        }
        updateFont(e, n) {
          (Ke(e), em(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.fonts[e];
          if (!i) throw new y(`Font not found: ${e}`);
          this.writeEntryText(r.path, Iv(r.xml, e, am(i, n)));
        }
        cloneFont(e, n = {}) {
          (Ke(e), em(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.fonts[e];
          if (!i) throw new y(`Font not found: ${e}`);
          let o = r.fonts.length;
          return (this.writeEntryText(r.path, Nv(r.xml, am(i, n))), o);
        }
        updateFill(e, n) {
          (Ke(e), tm(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.fills[e];
          if (!i) throw new y(`Fill not found: ${e}`);
          this.writeEntryText(r.path, Mv(r.xml, e, lm(i, n)));
        }
        cloneFill(e, n = {}) {
          (Ke(e), tm(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.fills[e];
          if (!i) throw new y(`Fill not found: ${e}`);
          let o = r.fills.length;
          return (this.writeEntryText(r.path, Dv(r.xml, lm(i, n))), o);
        }
        updateBorder(e, n) {
          (Ke(e), nm(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.borders[e];
          if (!i) throw new y(`Border not found: ${e}`);
          this.writeEntryText(r.path, Wv(r.xml, e, um(i, n)));
        }
        cloneBorder(e, n = {}) {
          (Ke(e), nm(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.borders[e];
          if (!i) throw new y(`Border not found: ${e}`);
          let o = r.borders.length;
          return (this.writeEntryText(r.path, Tv(r.xml, um(i, n))), o);
        }
        updateStyle(e, n) {
          (Ke(e), Qf(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.cellXfs[e];
          if (!i) throw new y(`Style not found: ${e}`);
          this.writeEntryText(r.path, Lv(r.xml, e, sm(i, n)));
        }
        cloneStyle(e, n = {}) {
          (Ke(e), Qf(n));
          let r = this.getStylesCache();
          if (!r) throw new y("Workbook styles.xml not found");
          let i = r.cellXfs[e];
          if (!i) throw new y(`Style not found: ${e}`);
          let o = r.cellXfs.length;
          return (this.writeEntryText(r.path, Fv(r.xml, sm(i, n))), o);
        }
        setActiveSheet(e) {
          let n = this.getWorkbookContext(),
            r = Ar(n.sheets, e);
          if (r === -1) throw new y(`Sheet not found: ${e}`);
          if (this.getSheetVisibility(e) !== "visible")
            throw new y(`Cannot activate hidden sheet: ${e}`);
          let i = n.workbookPath;
          return (
            this.writeEntryText(i, yv(this.readEntryText(i), r)),
            this.getSheet(e)
          );
        }
        getSheetVisibility(e) {
          let n = this.getWorkbookContext(),
            r = Nr(n.sheets, e);
          return Wl(this.readEntryText(n.workbookPath), r.relationshipId);
        }
        setSheetVisibility(e, n) {
          rm(n);
          let r = this.getWorkbookContext(),
            i = Nr(r.sheets, e),
            o = r.workbookPath,
            s = this.readEntryText(o),
            a = Wl(s, i.relationshipId);
          if (a === n) return;
          let l = rS(s, r.sheets, Wl);
          if (a === "visible" && n !== "visible" && l === 1)
            throw new y("Workbook must contain at least one visible sheet");
          this.writeEntryText(o, Sv(s, i.relationshipId, n));
        }
        getDefinedNames() {
          let e = this.getWorkbookContext();
          return uv(this.readEntryText(e.workbookPath), e.sheets);
        }
        getDefinedName(e, n) {
          let r =
            n === void 0
              ? null
              : (wi(this.getWorkbookContext().sheets, n)?.name ?? n);
          return (
            this.getDefinedNames().find((o) => o.name === e && o.scope === r)
              ?.value ?? null
          );
        }
        setDefinedName(e, n, r = {}) {
          Ev(e);
          let i = this.getWorkbookContext(),
            o = Qd(i.sheets, r.scope ?? null),
            s = i.workbookPath,
            a = this.readEntryText(s),
            l = cv(e, n, o),
            u = zn(a, (c) => {
              let d = k(c, "name"),
                f = k(c, "localSheetId"),
                m = f === void 0 ? null : Number(f);
              return d === e && m === o ? l : c.source;
            });
          if (u.changed) {
            this.writeEntryText(s, u.workbookXml);
            return;
          }
          this.writeEntryText(s, dv(a, l));
        }
        deleteDefinedName(e, n) {
          let r = this.getWorkbookContext(),
            i = Qd(r.sheets, n ?? null),
            o = r.workbookPath,
            s = this.readEntryText(o),
            a = fv(s, e, i);
          a !== s && this.writeEntryText(o, a);
        }
        renameSheet(e, n) {
          Jo(n);
          let r = this.getWorkbookContext(),
            i = Nr(r.sheets, e),
            o = i.name;
          if (e === n) return i;
          let s = wi(r.sheets, n);
          if (s && s.relationshipId !== i.relationshipId)
            throw new y(`Sheet already exists: ${n}`);
          for (let l of r.sheets)
            (this.rewriteSheetFormulaTexts(l.path, (u) => Qa(u, o, n)),
              this.rewriteSheetHyperlinkLocations(l.path, o, n));
          let a = this.readEntryText(r.workbookPath);
          return (
            this.writeEntryText(r.workbookPath, bv(a, i.relationshipId, o, n)),
            this.rewriteAppSheetNames(
              r.sheets.map((l) =>
                l.relationshipId === i.relationshipId ? n : l.name,
              ),
            ),
            (i.name = n),
            i
          );
        }
        moveSheet(e, n) {
          let r = this.getWorkbookContext(),
            i = Ar(r.sheets, e);
          if ((Nr(r.sheets, e), Pv(n, r.sheets.length), i === n))
            return r.sheets[i];
          let o = [...r.sheets],
            [s] = o.splice(i, 1);
          o.splice(n, 0, s);
          let a = r.workbookPath,
            l = this.readEntryText(a);
          return (
            this.writeEntryText(a, wv(l, r.sheets, o)),
            this.rewriteAppSheetNames(o.map((u) => u.name)),
            this.getSheet(e)
          );
        }
        addSheet(e) {
          Jo(e);
          let n = this.getWorkbookContext();
          if (wi(n.sheets, e)) throw new y(`Sheet already exists: ${e}`);
          let r = this.readEntryText(n.workbookPath),
            i = this.readEntryText(n.workbookRelsPath),
            o = mv(r),
            s = hv(i),
            a = pv(n.workbookDir, this.entryOrder),
            l = gv(n.workbookDir, a),
            u = this.readEntryText("[Content_Types].xml");
          return (
            this.writeEntryText(a, rl()),
            this.writeEntryText(
              n.workbookPath,
              Ml(
                r,
                "sheets",
                `<sheet name="${z(e)}" sheetId="${o}" r:id="${s}"/>`,
              ),
            ),
            this.writeEntryText(
              n.workbookRelsPath,
              Ml(
                i,
                "Relationships",
                `<Relationship Id="${s}" Type="${lM}" Target="${z(l)}"/>`,
              ),
            ),
            this.writeEntryText(
              "[Content_Types].xml",
              Ml(
                u,
                "Types",
                `<Override PartName="/${z(a)}" ContentType="${aM}"/>`,
              ),
            ),
            this.rewriteAppSheetNames([...n.sheets.map((c) => c.name), e]),
            this.getSheet(e)
          );
        }
        deleteSheet(e) {
          let n = this.getWorkbookContext();
          if (n.sheets.length === 1)
            throw new y("Cannot delete the last sheet");
          let r = Ar(n.sheets, e),
            i = Nr(n.sheets, e);
          if (r === -1) throw new y(`Sheet not found: ${e}`);
          let o = this.readEntryText(n.workbookPath),
            s = this.readEntryText(n.workbookRelsPath),
            a = this.readEntryText("[Content_Types].xml");
          for (let u of n.sheets)
            u.path !== i.path &&
              this.rewriteSheetFormulaTexts(u.path, (c) => Za(c, i.name));
          (this.writeEntryText(
            n.workbookPath,
            vv(o, i.relationshipId, i.name, r),
          ),
            this.writeEntryText(n.workbookRelsPath, Qw(s, i.relationshipId)),
            this.writeEntryText("[Content_Types].xml", eS(a, i.path)),
            this.rewriteAppSheetNames(
              n.sheets
                .filter((u) => u.relationshipId !== i.relationshipId)
                .map((u) => u.name),
            ),
            this.removeEntry(i.path));
          let l = `${dn(i.path)}/_rels/${vi(i.path)}.rels`;
          this.entries.has(l) && this.removeEntry(l);
        }
        async save(e) {
          await this.adapter.writeArchive(e, this.getEntriesView());
        }
        toUint8Array() {
          return this.adapter.writeArchiveData(this.getEntriesView());
        }
        toEntries() {
          return (
            this.flushBatchedSheets(),
            this.entryOrder.map((e) => {
              let n = this.entries.get(e);
              if (!n) throw new y(`Entry missing from map: ${e}`);
              return { path: e, data: new Uint8Array(n) };
            })
          );
        }
        *getEntriesView() {
          this.flushBatchedSheets();
          for (let e of this.entryOrder) {
            let n = this.entries.get(e);
            if (!n) throw new y(`Entry missing from map: ${e}`);
            yield { path: e, data: n };
          }
        }
        flushBatchedSheets() {
          for (let e of this.batchedSheets) e.finalizeBatchWrite();
        }
        getWorkbookContext() {
          return this.workbookContext
            ? this.workbookContext
            : ((this.workbookContext = bk(this, (e) => this.readEntryText(e))),
              this.workbookContext);
        }
        readSharedStrings() {
          return [...this.getSharedStringsCache()];
        }
        getSharedString(e) {
          return this.getSharedStringsCache()[e] ?? null;
        }
        getSharedStringsCache() {
          return (
            (this.sharedStringsCache = Yv(
              this.sharedStringsCache,
              this.getWorkbookContext(),
              (e) => this.entries.has(e),
              (e) => this.readEntryText(e),
            )),
            this.sharedStringsCache
          );
        }
        getStylesCache() {
          return (
            (this.stylesCache = Gv(
              this.stylesCache,
              this.getWorkbookContext(),
              (e) => this.entries.has(e),
              (e) => this.readEntryText(e),
            )),
            this.stylesCache
          );
        }
        rewriteDefinedNamesForSheetStructure(e, n, r, i, o, s) {
          let a = this.getWorkbookContext(),
            l = Ar(a.sheets, e);
          if (l === -1) return;
          let u = this.readEntryText(a.workbookPath),
            c = zn(u, (d) => {
              let f = k(d, "localSheetId"),
                m = f !== void 0 && Number(f) === l,
                h = K(d.innerXml ?? ""),
                p =
                  s === "shift"
                    ? pi(h, e, n, r, i, o, m)
                    : gi(h, e, n, r, i, o, m);
              return p === h ? d.source : Il(d.attributesSource, p);
            });
          c.changed && this.writeEntryText(a.workbookPath, c.workbookXml);
        }
        rewriteSheetFormulaTexts(e, n) {
          let r = iS(this.readEntryText(e), n);
          r.changed && this.writeEntryText(e, r.sheetXml);
        }
        rewriteSheetHyperlinkLocations(e, n, r) {
          let i = oS(this.readEntryText(e), n, r);
          i.changed && this.writeEntryText(e, i.sheetXml);
        }
        rewriteAppSheetNames(e) {
          let n = "docProps/app.xml";
          if (!this.entries.has(n)) return;
          let r = this.readEntryText(n),
            i = tS(r, e);
          i !== r && this.writeEntryText(n, i);
        }
        readEntryText(e) {
          let n = this.entries.get(e);
          if (!n) throw new y(`Entry not found: ${e}`);
          return oM.decode(n);
        }
        invalidateEntryReadState(e) {
          this.readRevision += 1;
          let n = this.workbookContext;
          (n?.sheets.some((r) => r.path === e)
            ? this.sheetReadRevisions.set(e, this.readRevision)
            : (this.sharedReadRevision = this.readRevision),
            dw(this, e, !n || _l(n, e) || e.endsWith(".rels")));
        }
        writeEntryText(e, n) {
          (this.invalidateEntryReadState(e),
            this.entries.has(e) || this.entryOrder.push(e),
            _l(this.workbookContext, e) && (this.sharedStringsCache = void 0),
            gm(this.workbookContext, e) && (this.stylesCache = void 0),
            pm(this.workbookContext, e) && (this.workbookContext = void 0),
            this.entries.set(e, sM.encode(n)),
            Uf(this));
        }
        removeEntry(e) {
          this.entries.delete(e) &&
            (this.invalidateEntryReadState(e),
            Jv(this.entryOrder, e),
            _l(this.workbookContext, e) && (this.sharedStringsCache = void 0),
            gm(this.workbookContext, e) && (this.stylesCache = void 0),
            (pm(this.workbookContext, e) ||
              this.workbookContext?.sharedStringsPath === e) &&
              (this.workbookContext = void 0),
            Uf(this));
        }
        isBatching() {
          return this.batchDepth > 0;
        }
        markSheetDirty(e) {
          this.batchedSheets.add(e);
        }
      }));
  });
var Sk = C(() => {
  Rm();
});
var yk = C(() => {
  Wd();
  Tl();
  Sk();
  Rm();
});
var rs = C(() => {
  "use strict";
  yk();
});
function fM(t) {
  if (t)
    return [
      { label: t.label, value: t.value, titleValue: t.titleValue },
      ...(t.extraFacts ?? []).map((e) => ({
        label: e.label,
        value: e.value,
        titleValue: e.titleValue,
      })),
    ];
}
async function Ai(t) {
  if (typeof t == "string") {
    let u = await (0, jl.stat)(t);
    return {
      kind: "file-path",
      filePath: t,
      metadata: {
        filePath: t,
        fileName: vk.basename(t),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: !1,
      },
    };
  }
  if (t.scheme === "file") {
    let u = await (0, jl.stat)(t.fsPath);
    return {
      kind: "file-path",
      filePath: t.fsPath,
      metadata: {
        filePath: Wn(t),
        fileName: Te(t),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: Ge(t),
      },
    };
  }
  let e = Te(t),
    n = Wn(t),
    r = await Ma(t),
    i = t.scheme === "git" ? decodeURIComponent(t.path) : void 0,
    o = i ? await (0, jl.stat)(i).catch(() => {}) : void 0,
    s = o ? void 0 : (Ia(t) ?? `${t.scheme.toUpperCase()} resource`),
    a = {
      filePath: n,
      fileName: e,
      fileSize: 0,
      modifiedTime: o?.mtime.toISOString() ?? new Date().toISOString(),
      modifiedTimeLabel: s,
      detailLabel: r?.label,
      detailValue: r?.value,
      detailFacts: fM(r),
      titleDetail: r?.titleValue,
      isReadonly: Ge(t),
    };
  if (Wa(t))
    return {
      kind: "empty",
      metadata: {
        ...a,
        fileSize: 0,
        modifiedTime: new Date(0).toISOString(),
        syntheticEmptyWorkbook: !0,
      },
    };
  let l = (await Fa(t)) ?? (await kk.workspace.fs.readFile(t));
  return {
    kind: "archive",
    data: l,
    metadata: { ...a, fileSize: l.byteLength },
  };
}
var jl,
  vk,
  kk,
  Yl = C(() => {
    "use strict";
    ((jl = require("node:fs/promises")),
      (vk = M(require("node:path"), 1)),
      (kk = M(require("vscode"), 1)));
    lt();
  });
function Pk() {
  return new Jl();
}
function Ak(t) {
  return t instanceof Jl;
}
function Zl(t) {
  if (t?.aborted) throw Pk();
}
function mM(t) {
  let r = (t.trim().length > 0 ? t : "workbook.xlsx").replace(
    /[<>:"/\\|?*\u0000-\u001f]+/g,
    "_",
  );
  return isExcelWorkbookPath(r) ? r : `${r}.xlsx`;
}
async function hM(t, e) {
  if (t.kind === "file-path")
    return {
      workbookPath: t.filePath,
      metadata: t.metadata,
      cleanup: async () => {},
    };
  let n = await (0, Or.mkdtemp)(Gl.join(xk.tmpdir(), "xlsx-diff-worker-")),
    r = Gl.join(n, mM(t.metadata.fileName));
  try {
    return (
      t.kind === "archive"
        ? await (0, Or.writeFile)(r, t.data)
        : await $e.create(t.sheetName ?? "Sheet1").save(r),
      Zl(e),
      {
        workbookPath: r,
        metadata: t.metadata,
        cleanup: async () => {
          await (0, Or.rm)(n, { recursive: !0, force: !0 });
        },
      }
    );
  } catch (i) {
    throw (await (0, Or.rm)(n, { recursive: !0, force: !0 }), i);
  }
}
function Ck(t, e) {
  return { ...t, ...e };
}
async function is(t, e) {
  Zl(e);
  let n = await Ai(t);
  return (Zl(e), hM(n, e));
}
function pM() {
  return (0, Rk.pathToFileURL)(
    Gl.join(__dirname, "workers", "diff-load-worker.cjs"),
  );
}
async function Nk(t, e, n, r) {
  let [i, o] = await Promise.all([is(t, r), is(e, r)]),
    s = async () => {
      await Promise.all([i.cleanup(), o.cleanup()]);
    },
    a,
    l;
  try {
    Zl(r);
    let u = {
        leftWorkbookPath: i.workbookPath,
        rightWorkbookPath: o.workbookPath,
        compareFormula: n,
      },
      c = await new Promise((d, f) => {
        let m = !1;
        a = new Ek.Worker(pM());
        let h = (p) => {
          m || ((m = !0), r && l && r.removeEventListener("abort", l), p());
        };
        ((l = () => {
          (a?.terminate(), h(() => f(Pk())));
        }),
          r?.addEventListener("abort", l, { once: !0 }),
          a.on("message", (p) => {
            if (p.kind === "error") {
              h(() =>
                f(Object.assign(new Error(p.message), { stack: p.stack })),
              );
              return;
            }
            h(() => d(p.result));
          }),
          a.on("error", (p) => {
            h(() => f(p));
          }),
          a.on("exit", (p) => {
            m ||
              p === 0 ||
              h(() => f(new Error(`Diff load worker exited with code ${p}`)));
          }),
          a.postMessage(u));
      });
    return {
      ...c,
      diffModel: {
        ...c.diffModel,
        left: Ck(c.diffModel.left, i.metadata),
        right: Ck(c.diffModel.right, o.metadata),
      },
    };
  } finally {
    (r && l && r.removeEventListener("abort", l),
      a && (await a.terminate().catch(() => {})),
      await s());
  }
}
var Or,
  xk,
  Gl,
  Rk,
  Ek,
  Jl,
  Em = C(() => {
    "use strict";
    ((Or = require("node:fs/promises")),
      (xk = M(require("node:os"), 1)),
      (Gl = M(require("node:path"), 1)),
      (Rk = require("node:url")),
      (Ek = require("node:worker_threads")));
    rs();
    Yl();
    Jl = class extends Error {
      constructor() {
        (super("Diff load cancelled"), (this.name = "DiffLoadCancelledError"));
      }
    };
  });
function Am(t) {
  return t instanceof Error && t.name === "AbortError";
}
function Ni() {
  return Object.assign(new Error("Diff request cancelled"), {
    name: "AbortError",
  });
}
function gM(t) {
  let e = Dk.get(t);
  return (e || ((e = new Pm(t)), Dk.set(t, e)), e);
}
var Tk,
  Ik,
  Di,
  Pm,
  Dk,
  Ql,
  Mk = C(() => {
    "use strict";
    ((Tk = require("node:crypto")), (Ik = require("node:worker_threads")));
    mr();
    Em();
    Di = class extends Error {
      constructor(n, r = !1, i = []) {
        super(n);
        this.requiresReload = r;
        this.persistedPaths = i;
      }
      requiresReload;
      persistedPaths;
    };
    ((Pm = class {
      constructor(e) {
        this.workerPath = e;
      }
      workerPath;
      worker;
      retiring = Promise.resolve();
      queue = Promise.resolve();
      sequence = 0;
      clients = new Set();
      retain(e) {
        this.clients.add(e);
      }
      request(e, n) {
        let r = this.queue.then(() =>
          this.dispatch({ ...e, id: ++this.sequence }, n),
        );
        return ((this.queue = r.catch(() => {})), r);
      }
      async release(e, n) {
        try {
          await this.request(n);
        } finally {
          (this.clients.delete(e),
            this.clients.size ||
              (await this.queue, this.clients.size || (await this.stop())));
        }
      }
      stop() {
        let e = this.worker;
        return (
          (this.worker = void 0),
          (this.retiring = e?.terminate() ?? this.retiring),
          this.retiring
        );
      }
      async dispatch(e, n) {
        if ((await this.retiring, n?.aborted)) throw Ni();
        if (e.command.kind === "close" && !this.worker)
          return { kind: "closed" };
        if (!this.worker) {
          let o = new Ik.Worker(this.workerPath, {
            resourceLimits: {
              maxOldGenerationSizeMb: 1024,
              maxYoungGenerationSizeMb: 128,
            },
          });
          ((this.worker = o),
            o.on("error", () => {
              this.worker === o && this.stop();
            }),
            o.on("exit", () => {
              this.worker === o && (this.worker = void 0);
            }));
        }
        let r = this.worker,
          i = e.command.kind === "save";
        return new Promise((o, s) => {
          let a = !1,
            l = (h, p) => {
              a ||
                ((a = !0),
                clearTimeout(m),
                n?.removeEventListener("abort", d),
                r.off("message", f),
                r.off("error", u),
                r.off("exit", c),
                h ? s(h) : o(p));
            },
            u = (h) => {
              (this.worker === r && this.stop(),
                l(
                  new Di(
                    i
                      ? `Save worker interrupted; the disk result is uncertain. Reload before retrying. ${h.message}`
                      : `Comparison worker interrupted. Reload to recover. ${h.message}`,
                    i,
                  ),
                ));
            },
            c = (h) => u(new Error(`Worker exited with code ${h}`)),
            d = () => {
              i || (this.worker === r && this.stop(), l(Ni()));
            },
            f = (h) => {
              h.id === e.id &&
                ("error" in h
                  ? l(
                      new Di(
                        h.error.message,
                        h.error.requiresReload,
                        h.error.persistedPaths,
                      ),
                    )
                  : l(void 0, h.result));
            },
            m = setTimeout(
              () => u(new Error("Worker request timed out")),
              i ? 3e5 : 12e4,
            );
          (r.on("message", f),
            r.once("error", u),
            r.once("exit", c),
            n?.addEventListener("abort", d, { once: !0 }));
          try {
            r.postMessage(e);
          } catch (h) {
            u(h instanceof Error ? h : new Error(String(h)));
          }
        });
      }
    }),
      (Dk = new Map()));
    Ql = class t {
      constructor(e, n, r) {
        this.broker = e;
        this.inputs = n;
        ((this.sources = n.map((i, o) => ({
          path: i.workbookPath,
          metadata: i.metadata,
          writable: r[o].scheme === "file" && i.metadata.isReadonly !== !0,
          local: r[o].scheme === "file",
        }))),
          e.retain(this.id));
      }
      broker;
      inputs;
      id = (0, Tk.randomUUID)();
      disposed = !1;
      disposal;
      version;
      compareFormula = !1;
      sources;
      static async create(e, n, r, i) {
        let o = await Promise.allSettled([is(e, i), is(n, i)]),
          s = o.find((a) => a.status === "rejected");
        if (s?.status === "rejected" || i?.aborted)
          throw (
            await Promise.all(
              o.map((a) =>
                a.status === "fulfilled" ? a.value.cleanup() : void 0,
              ),
            ),
            s?.status === "rejected" ? s.reason : Ni()
          );
        return new t(
          gM(r),
          o.map((a) => a.value),
          [e, n],
        );
      }
      request(e) {
        return {
          sessionId: this.id,
          sources: this.sources,
          compareFormula: this.compareFormula,
          language: ho(),
          expectedVersion: this.version,
          command: e,
        };
      }
      async load(e, n, r) {
        return (
          (this.compareFormula = e),
          this.view({ kind: "load", sheetKey: n }, r)
        );
      }
      async view(e, n) {
        if (this.disposed) throw Ni();
        let r = await this.broker.request(this.request(e), n);
        if (this.disposed || n?.aborted) throw Ni();
        if (r.kind !== "view") throw new Error("Unexpected worker response");
        return ((this.version = r.version), r);
      }
      async save(e) {
        if (this.disposed) throw Ni();
        let n = await this.broker.request(this.request(e));
        if (n.kind !== "saved")
          throw new Error("Unexpected worker save response");
        return ((this.version = n.version), n);
      }
      dispose() {
        return this.disposal
          ? this.disposal
          : ((this.disposed = !0),
            (this.disposal = this.broker
              .release(this.id, this.request({ kind: "close" }))
              .catch(() => {})
              .finally(async () => {
                await Promise.all(this.inputs.map((e) => e.cleanup()));
              })),
            this.disposal);
      }
    };
  });
async function Fk(t) {
  let e = await (0, Wk.stat)(t);
  return { size: e.size, mtimeMs: e.mtimeMs, ctimeMs: e.ctimeMs, ino: e.ino };
}
function Lk(t, e) {
  return (
    t.size === e.size &&
    t.mtimeMs === e.mtimeMs &&
    t.ctimeMs === e.ctimeMs &&
    t.ino === e.ino
  );
}
var Wk,
  $k = C(() => {
    "use strict";
    Wk = require("node:fs/promises");
  });
var eu,
  Uk = C(() => {
    "use strict";
    eu = class {
      sequence = 0;
      pending;
      get waiting() {
        return this.pending !== void 0;
      }
      get requestId() {
        return this.sequence;
      }
      async capture(e, n = 15e3) {
        if (this.pending)
          throw new Error("Save preparation already in progress");
        let r = ++this.sequence,
          i;
        try {
          return await new Promise((o, s) => {
            ((this.pending = { id: r, resolve: o, reject: s }),
              (i = setTimeout(
                () =>
                  this.cancel(
                    new Error(
                      "Save preparation timed out; no file was written",
                    ),
                  ),
                n,
              )),
              Promise.resolve(e(r)).then(
                (a) => {
                  !a &&
                    this.pending?.id === r &&
                    this.cancel(
                      new Error("Editor closed before save preparation"),
                    );
                },
                (a) => {
                  this.pending?.id === r && this.cancel(a);
                },
              ));
          });
        } finally {
          (clearTimeout(i), this.clear(r));
        }
      }
      clear(e) {
        this.pending?.id === e && (this.pending = void 0);
      }
      accept(e, n) {
        if (this.pending?.id !== e) return !1;
        let r = this.pending;
        return ((this.pending = void 0), r.resolve(n), !0);
      }
      cancel(e = new Error("Editor closed before saving")) {
        let n = this.pending;
        ((this.pending = void 0), n?.reject(e));
      }
    };
  });
function tu(t) {
  Ok = t;
}
function Ti() {
  return Ok;
}
var Ok,
  os = C(() => {
    "use strict";
    Ok = !1;
  });
function Z(t, e) {
  return `${t}:${e}`;
}
function Br(t) {
  let e = t,
    n = "";
  for (; e > 0;) {
    let r = (e - 1) % 26;
    ((n = String.fromCharCode(65 + r) + n), (e = Math.floor((e - 1) / 26)));
  }
  return n;
}
function jn(t) {
  let e = t.trim().toUpperCase();
  if (!/^[A-Z]+$/.test(e)) return null;
  let n = 0;
  for (let r of e) n = n * 26 + (r.charCodeAt(0) - 64);
  return n;
}
function he(t, e) {
  return `${Br(e)}${t}`;
}
function ss(t) {
  let e = t.trim().toUpperCase().replaceAll("$", ""),
    n = /^([A-Z]+)(\d+)$/.exec(e);
  if (!n) return null;
  let r = jn(n[1]),
    i = Number(n[2]);
  return r === null || !Number.isInteger(i) || i < 1
    ? null
    : { rowNumber: i, columnNumber: r };
}
function nu(t) {
  let [e, n = e] = t.split(":", 2),
    r = ss(e),
    i = ss(n);
  return !r || !i
    ? null
    : {
        startRow: Math.min(r.rowNumber, i.rowNumber),
        endRow: Math.max(r.rowNumber, i.rowNumber),
        startColumn: Math.min(r.columnNumber, i.columnNumber),
        endColumn: Math.max(r.columnNumber, i.columnNumber),
      };
}
function Bk(t) {
  return `${he(t.startRow, t.startColumn)}:${he(t.endRow, t.endColumn)}`;
}
function as(t) {
  return t.replace(
    /\r\n?/g,
    `
`,
  );
}
function Vk(t, e) {
  return e != null || (t != null && t !== "");
}
var Ue = C(() => {
  "use strict";
});
function Nm(t) {
  let e = t[0] === 255 && t[1] === 254,
    n = t[0] === 254 && t[1] === 255,
    r = t[0] === 239 && t[1] === 187 && t[2] === 191,
    i = e ? "utf-16le" : n ? "utf-16be" : "utf-8",
    o;
  try {
    o = new TextDecoder(i, { fatal: !0 }).decode(t);
  } catch {
    throw new Error("CSV must use UTF-8 or BOM-marked UTF-16 encoding.");
  }
  if (o.includes("\0"))
    throw new Error(
      "CSV contains NUL characters. Use UTF-8 or BOM-marked UTF-16 text.",
    );
  let s = [],
    a = [],
    l = "",
    u = !1,
    c = !1,
    d,
    f = !1;
  for (let m = 0; m < o.length; m += 1) {
    let h = o[m];
    if (((f = !1), u)) {
      h === '"'
        ? o[m + 1] === '"'
          ? ((l += '"'), (m += 1))
          : ((u = !1), (c = !0))
        : (l += h);
      continue;
    }
    if (h === ",") (a.push(l), (l = ""), (c = !1));
    else if (
      h === "\r" ||
      h ===
        `
`
    ) {
      let p =
        h === "\r" &&
        o[m + 1] ===
          `
`
          ? `\r
`
          : h;
      ((d ??= p),
        p ===
          `\r
` && (m += 1),
        a.push(l),
        s.push(a),
        (a = []),
        (l = ""),
        (c = !1),
        (f = !0));
    } else if (h === '"' && l === "" && !c) u = !0;
    else {
      if (h === '"' || c)
        throw new Error(`Invalid CSV quoting near character ${m + 1}.`);
      l += h;
    }
  }
  if (u) throw new Error("Invalid CSV: unterminated quoted field.");
  return (
    !f && o.length > 0 && (a.push(l), s.push(a)),
    {
      rows: s,
      encoding: i,
      bom: e || n || r,
      lineEnding:
        d ??
        `\r
`,
      finalLineEnding: f,
    }
  );
}
function Xk(t) {
  let e =
    t.rows
      .map((r) =>
        (r.length ? r : [""])
          .map((i, o) =>
            /[",\r\n]/.test(i) || (i === "" && o === 0 && r.length <= 1)
              ? `"${i.replace(/"/g, '""')}"`
              : i,
          )
          .join(","),
      )
      .join(t.lineEnding) +
    (t.finalLineEnding && t.rows.length > 0 ? t.lineEnding : "");
  if (t.encoding === "utf-8")
    return new TextEncoder().encode((t.bom ? "\uFEFF" : "") + e);
  let n = Buffer.from((t.bom ? "\uFEFF" : "") + e, "utf16le");
  return t.encoding === "utf-16be" ? n.swap16() : n;
}
function Rt(t) {
  return /\.csv$/i.test(t);
}
var Vr = C(() => {
  "use strict";
});
function qk(t) {
  let e = [];
  for (let n of t) {
    let r = e[e.length - 1];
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
      let i = "rowNumber" in r ? r.rowNumber : r.columnNumber,
        o = "rowNumber" in n ? n.rowNumber : n.columnNumber,
        s = n.type === "insertRow" || n.type === "insertColumn";
      if (Number.isSafeInteger(i) && i > 0 && o === i + (s ? r.count : 0)) {
        r.count += n.count;
        continue;
      }
    }
    e.push({ ...n });
  }
  return e;
}
var _k = C(() => {
  "use strict";
});
var ou = {};
Le(ou, {
  CSV_SHEET_NAME: () => Nt,
  loadCsvWorkbook: () => bM,
  writeCsvWorkbookEdits: () => wM,
});
async function bM(t) {
  let e = typeof t == "string" ? Kk.Uri.file(t) : t;
  if (e.scheme !== "file")
    throw new Error("CSV editing is only supported for local files.");
  let [n, r] = await Promise.all([
      (0, mn.readFile)(e.fsPath),
      (0, mn.stat)(e.fsPath),
    ]),
    i = Nm(n),
    o = {},
    s = 1;
  return (
    i.rows.forEach((a, l) => {
      ((s = Math.max(s, a.length)),
        a.forEach((u, c) => {
          if (u === "") return;
          let d = l + 1,
            f = c + 1,
            m = Z(d, f);
          o[m] = {
            key: m,
            rowNumber: d,
            columnNumber: f,
            address: he(d, f),
            displayValue: u,
            formula: null,
            styleId: null,
          };
        }));
    }),
    {
      format: "csv",
      filePath: e.fsPath,
      fileName: iu.basename(e.fsPath),
      fileSize: r.size,
      modifiedTime: r.mtime.toISOString(),
      isReadonly: Ge(e),
      definedNames: [],
      sheets: [
        {
          name: Nt,
          rowCount: Math.max(1, i.rows.length),
          columnCount: s,
          visibility: "visible",
          mergedRanges: [],
          cells: o,
          signature: (0, zk.createHash)("sha256").update(n).digest("hex"),
        },
      ],
    }
  );
}
function ru(t, e) {
  if (!Number.isInteger(t) || t < 1 || t > e)
    throw new Error(`CSV coordinate must be between 1 and ${e}.`);
}
async function wM(t, e, n) {
  if (t.scheme !== "file" || e.scheme !== "file")
    throw new Error("CSV editing is only supported for local files.");
  if (!Rt(e.fsPath))
    throw new Error(
      "Save CSV files with a .csv extension. Format conversion is not supported.",
    );
  if ((n.viewEdits?.length ?? 0) > 0 || (n.commentEdits?.length ?? 0) > 0)
    throw new Error(
      "CSV cannot store workbook formatting, filters, view settings, or comments.",
    );
  let r = await (0, mn.readFile)(t.fsPath),
    i = Nm(r);
  i.rows.length === 0 && n.sheetEdits.length > 0 && i.rows.push([""]);
  for (let a of n.sheetEdits) {
    if (a.sheetName !== Nt) throw new Error("CSV has one sheet: Sheet1.");
    if (
      a.type === "addSheet" ||
      a.type === "deleteSheet" ||
      a.type === "renameSheet"
    )
      throw new Error("CSV cannot add, delete, or rename sheets.");
    let l = a.type === "insertRow" || a.type === "deleteRow",
      u = "rowNumber" in a ? a.rowNumber : a.columnNumber;
    if (
      (ru(u, l ? 1048576 : 16384),
      ru(a.count, l ? 1048576 : 16384),
      a.type === "insertRow")
    ) {
      let c = i.rows.reduce((d, f) => Math.max(d, f.length), 1);
      for (; i.rows.length < u - 1;) i.rows.push([""]);
      i.rows = [
        ...i.rows.slice(0, u - 1),
        ...Array.from({ length: a.count }, () => Array(c).fill("")),
        ...i.rows.slice(u - 1),
      ];
    } else if (a.type === "deleteRow") i.rows.splice(u - 1, a.count);
    else
      for (let c of i.rows)
        if (a.type === "insertColumn") {
          for (; c.length < u - 1;) c.push("");
          c.splice(u - 1, 0, ...Array(a.count).fill(""));
        } else c.splice(u - 1, a.count);
  }
  for (let a of n.cellEdits) {
    if (a.sheetName !== Nt) throw new Error("CSV has one sheet: Sheet1.");
    for (
      ru(a.rowNumber, 1048576), ru(a.columnNumber, 16384);
      i.rows.length < a.rowNumber;
    )
      i.rows.push([""]);
    let l = i.rows[a.rowNumber - 1];
    for (; l.length < a.columnNumber;) l.push("");
    l[a.columnNumber - 1] = a.value;
  }
  let o = n.cellEdits.length > 0 || n.sheetEdits.length > 0,
    s = o ? Xk(i) : r;
  (!o && t.toString() === e.toString()) ||
    (await (0, mn.mkdir)(iu.dirname(e.fsPath), { recursive: !0 }),
    await (0, mn.writeFile)(e.fsPath, s));
}
var mn,
  zk,
  iu,
  Kk,
  Nt,
  Ii = C(() => {
    "use strict";
    ((mn = require("node:fs/promises")),
      (zk = require("node:crypto")),
      (iu = M(require("node:path"), 1)),
      (Kk = M(require("vscode"), 1)));
    Ue();
    lt();
    Vr();
    Nt = "Sheet1";
  });
var Tm = {};
Le(Tm, {
  applyWorkbookEdits: () => Yk,
  writeCellValues: () => kM,
  writeCellValuesToDestination: () => jk,
  writeWorkbookEditsToDestination: () => Wi,
});
function SM(t) {
  if (t === void 0) return "undefined";
  if (
    t === null ||
    typeof t == "number" ||
    typeof t == "boolean" ||
    typeof t == "bigint"
  )
    return String(t);
  if (typeof t == "string") return JSON.stringify(t);
  try {
    return JSON.stringify(t) ?? String(t);
  } catch {
    return String(t);
  }
}
function yM() {
  let t = globalThis.performance;
  return typeof t?.now != "function" ? null : Number(t.now().toFixed(2));
}
function hn(t, e = {}) {
  let n = new Date(),
    r = Object.entries({
      time: n.toISOString(),
      epochMs: n.getTime(),
      perfNowMs: yM(),
      ...e,
    }).map(([i, o]) => `${i}=${SM(o)}`);
  console.info(`[xlsx-editor][core] ${t} ${r.join(" ")}`);
}
async function su(t) {
  try {
    return (await (0, Mi.stat)(t)).size;
  } catch {
    return null;
  }
}
function Dm(t, e) {
  return e && e.length > 0 ? [...e] : Object.keys(t ?? {});
}
function vM(t, e) {
  let n = Bk(e.range),
    r = t?.range === n ? t.columns : [];
  return {
    range: n,
    columns: r,
    sortState: e.sort
      ? {
          range: n,
          conditions: [
            {
              columnNumber: e.sort.columnNumber,
              descending: e.sort.direction === "desc",
            },
          ],
        }
      : null,
  };
}
async function kM(t, e) {
  await jk(t, t, e);
}
async function jk(t, e, n) {
  await Wi(t, e, {
    cellEdits: n,
    sheetEdits: [],
    viewEdits: [],
    commentEdits: [],
  });
}
async function Wi(t, e, n, r) {
  if (Rt(t.path)) {
    let { writeCsvWorkbookEdits: u } = await Promise.resolve().then(
      () => (Ii(), ou),
    );
    await u(t, e, n);
    return;
  }
  if (!isExcelWorkbookPath(e.path))
    throw new Error("Save Excel workbooks with an .xlsx or .xltx extension.");
  if (isExcelWorkbookPath(t.path)) assertSameExcelExtension(t.path, e.path);
  let i = performance.now(),
    o = t.fsPath === e.fsPath;
  if (
    (hn("writeWorkbookEdits:start", {
      sourcePath: t.fsPath,
      destinationPath: e.fsPath,
      samePath: o,
      cellEditCount: n.cellEdits.length,
      sheetEditCount: n.sheetEdits.length,
      viewEditCount: n.viewEdits?.length ?? 0,
      commentEditCount: n.commentEdits?.length ?? 0,
    }),
    t.scheme !== "file" || e.scheme !== "file")
  )
    throw new Error("Cell editing is only supported for local files.");
  if ((await (0, Mi.mkdir)(Hk.dirname(e.fsPath), { recursive: !0 }), !o)) {
    let u = performance.now();
    (await (0, Mi.copyFile)(t.fsPath, e.fsPath),
      hn("writeWorkbookEdits:copied", {
        durationMs: Number((performance.now() - u).toFixed(2)),
        destinationSizeBytes: await su(e.fsPath),
      }));
  }
  if (
    n.cellEdits.length === 0 &&
    n.sheetEdits.length === 0 &&
    (n.viewEdits?.length ?? 0) === 0 &&
    (n.commentEdits?.length ?? 0) === 0
  ) {
    hn("writeWorkbookEdits:no-op", {
      durationMs: Number((performance.now() - i).toFixed(2)),
      destinationSizeBytes: await su(e.fsPath),
    });
    return;
  }
  let s = performance.now(),
    a = await $e.open(e.fsPath);
  (hn("writeWorkbookEdits:opened", {
    durationMs: Number((performance.now() - s).toFixed(2)),
    sourceSizeBytes: await su(e.fsPath),
  }),
    Yk(a, n));
  let l = performance.now();
  (await a.save(e.fsPath),
    hn("writeWorkbookEdits:saved", {
      durationMs: Number((performance.now() - l).toFixed(2)),
      destinationSizeBytes: await su(e.fsPath),
    }),
    hn("writeWorkbookEdits:done", {
      durationMs: Number((performance.now() - i).toFixed(2)),
    }),
    r?.(a));
}
function Yk(t, e) {
  let n = performance.now();
  (t.batch((r) => {
    for (let s of e.sheetEdits) {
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
    let i = new Map(),
      o = (s) => {
        let a = i.get(s);
        if (a) return a;
        let l = r.getSheet(s);
        return (i.set(s, l), l);
      };
    for (let s of qk(e.sheetEdits)) {
      if (s.type === "insertRow") {
        o(s.sheetName).insertRow(s.rowNumber, s.count);
        continue;
      }
      if (s.type === "deleteRow") {
        o(s.sheetName).deleteRow(s.rowNumber, s.count);
        continue;
      }
      if (s.type === "insertColumn") {
        o(s.sheetName).insertColumn(s.columnNumber, s.count);
        continue;
      }
      s.type === "deleteColumn" &&
        o(s.sheetName).deleteColumn(s.columnNumber, s.count);
    }
    for (let s of e.cellEdits) {
      let a = o(s.sheetName),
        l = he(s.rowNumber, s.columnNumber);
      a.cell(l).setValue(s.value);
    }
    for (let s of e.commentEdits ?? []) {
      let a = o(s.sheetName),
        l = he(s.rowNumber, s.columnNumber);
      if (s.text === null) {
        a.removeComment(l);
        continue;
      }
      a.setComment(l, s.text, { author: s.author ?? void 0 });
    }
    for (let s of e.viewEdits ?? []) {
      let a = o(s.sheetName),
        l = performance.now(),
        u = Dm(s.cellAlignments, s.dirtyCellAlignmentKeys),
        c = Dm(s.rowAlignments, s.dirtyRowAlignmentKeys),
        d = Dm(s.columnAlignments, s.dirtyColumnAlignmentKeys);
      (hn("writeWorkbookEdits:viewEdit:start", {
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
        appliedColumnAlignmentKeyCount: d.length,
      }),
        s.autoFilter === null
          ? a.removeAutoFilter()
          : s.autoFilter &&
            a.setAutoFilterDefinition(
              vM(a.getAutoFilterDefinition(), s.autoFilter),
            ),
        !s.freezePane ||
        (s.freezePane.columnCount === 0 && s.freezePane.rowCount === 0)
          ? a.unfreezePane()
          : a.freezePane(s.freezePane.columnCount, s.freezePane.rowCount));
      for (let f = 0; f < (s.columnWidths?.length ?? 0); f += 1)
        a.setColumnWidth(f + 1, s.columnWidths?.[f] ?? null);
      for (let [f, m] of Object.entries(s.rowHeights ?? {}))
        a.setRowHeight(Number(f), m ?? null);
      for (let f of d) {
        let m = s.columnAlignments?.[f] ?? null,
          h = Number(f);
        Number.isInteger(h) &&
          a.setColumnStyle(Number(f), {
            applyAlignment: m ? !0 : null,
            alignment: m,
          });
      }
      for (let f of c) {
        let m = s.rowAlignments?.[f] ?? null,
          h = Number(f);
        Number.isInteger(h) &&
          a.setRowStyle(h, { applyAlignment: m ? !0 : null, alignment: m });
      }
      for (let f of u) {
        let m = s.cellAlignments?.[f] ?? null,
          [h, p] = f.split(":"),
          g = Number(h),
          S = Number(p);
        !Number.isInteger(g) || !Number.isInteger(S) || a.setAlignment(g, S, m);
      }
      hn("writeWorkbookEdits:viewEdit:done", {
        sheetName: s.sheetName,
        durationMs: Number((performance.now() - l).toFixed(2)),
        appliedCellAlignmentKeyCount: u.length,
        appliedRowAlignmentKeyCount: c.length,
        appliedColumnAlignmentKeyCount: d.length,
      });
    }
  }),
    hn("writeWorkbookEdits:applied", {
      durationMs: Number((performance.now() - n).toFixed(2)),
    }));
}
var Mi,
  Hk,
  au = C(() => {
    "use strict";
    ((Mi = require("node:fs/promises")), (Hk = M(require("node:path"), 1)));
    Ue();
    rs();
    Vr();
    _k();
  });
function Oe(t) {
  return !!t && typeof t == "object";
}
function Gk(t) {
  return typeof t == "number" || t === null;
}
function CM(t) {
  return typeof t == "string" || t === null;
}
function xM(t) {
  return (
    Oe(t) &&
    typeof t.startRow == "number" &&
    typeof t.endRow == "number" &&
    typeof t.startColumn == "number" &&
    typeof t.endColumn == "number"
  );
}
function RM(t) {
  return (
    Oe(t) &&
    typeof t.isRegexp == "boolean" &&
    typeof t.matchCase == "boolean" &&
    typeof t.wholeWord == "boolean"
  );
}
function EM(t) {
  return (
    Oe(t) &&
    typeof t.sheetKey == "string" &&
    (t.side === "left" || t.side === "right") &&
    typeof t.rowNumber == "number" &&
    typeof t.columnNumber == "number" &&
    typeof t.value == "string"
  );
}
function PM(t) {
  return (
    Oe(t) &&
    typeof t.sheetKey == "string" &&
    (t.side === "left" || t.side === "right") &&
    typeof t.rowNumber == "number"
  );
}
function AM(t) {
  return (
    Oe(t) && typeof t.columnNumber == "number" && typeof t.value == "string"
  );
}
function NM(t) {
  return (
    Oe(t) &&
    typeof t.sheetKey == "string" &&
    (t.side === "left" || t.side === "right") &&
    typeof t.alignedRowNumber == "number" &&
    typeof t.sourceRowNumber == "number" &&
    Array.isArray(t.cells) &&
    t.cells.every(AM)
  );
}
function DM(t) {
  return (
    Oe(t) &&
    typeof t.sheetKey == "string" &&
    (t.side === "left" || t.side === "right") &&
    typeof t.columnNumber == "number"
  );
}
function TM(t) {
  return Oe(t) && typeof t.rowNumber == "number" && typeof t.value == "string";
}
function IM(t) {
  return (
    Oe(t) &&
    typeof t.sheetKey == "string" &&
    (t.side === "left" || t.side === "right") &&
    typeof t.alignedColumnNumber == "number" &&
    typeof t.sourceColumnNumber == "number" &&
    Array.isArray(t.cells) &&
    t.cells.every(TM)
  );
}
function MM(t) {
  return Array.isArray(t) && t.every((e) => Number.isInteger(e) && e >= 1);
}
function pn(t, e, n) {
  return { type: "session:status", view: t, status: { kind: e, message: n } };
}
function Jk(t, e) {
  return { type: "session:init", view: "editor", payload: t, options: e };
}
function ls(t) {
  return { type: "session:patch", view: "editor", patches: t };
}
function Zk(t, e) {
  return { type: "session:init", view: "diff", payload: t, options: e };
}
function us(t) {
  return { type: "session:patch", view: "diff", patches: t };
}
function Qk(t, e) {
  return { type: "session:init", view: "merge", payload: t, options: e };
}
function eC(t) {
  return { type: "session:patch", view: "merge", patches: t };
}
function tC(t) {
  if (!Oe(t) || typeof t.type != "string") return !1;
  switch (t.type) {
    case "ready":
    case "addSheet":
    case "requestSave":
    case "undoSheetEdit":
    case "redoSheetEdit":
    case "reload":
      return !0;
    case "setSheet":
    case "deleteSheet":
    case "renameSheet":
      return typeof t.sheetKey == "string";
    case "requestActiveSheetData":
      return (
        typeof t.sheetKey == "string" &&
        (t.mode === "window" || t.mode === "full") &&
        (t.range === void 0 || xM(t.range))
      );
    case "insertRow":
    case "deleteRow":
    case "promptRowHeight":
      return typeof t.rowNumber == "number";
    case "setRowHeight":
      return typeof t.rowNumber == "number" && Gk(t.height);
    case "insertColumn":
    case "deleteColumn":
    case "promptColumnWidth":
      return typeof t.columnNumber == "number";
    case "setColumnWidth":
      return typeof t.columnNumber == "number" && Gk(t.width);
    case "setAlignment":
      return (
        (t.target === "cell" ||
          t.target === "row" ||
          t.target === "column" ||
          t.target === "range") &&
        Oe(t.selection) &&
        Oe(t.alignment) &&
        (t.perfTraceId === void 0 || typeof t.perfTraceId == "string")
      );
    case "search":
      return (
        typeof t.query == "string" &&
        (t.direction === "next" || t.direction === "prev") &&
        RM(t.options) &&
        (t.scope === "sheet" || t.scope === "selection") &&
        (t.selectionRange === void 0 || Oe(t.selectionRange))
      );
    case "gotoCell":
      return typeof t.reference == "string";
    case "selectCell":
    case "deleteComment":
      return (
        typeof t.rowNumber == "number" && typeof t.columnNumber == "number"
      );
    case "saveComment":
      return (
        typeof t.rowNumber == "number" &&
        typeof t.columnNumber == "number" &&
        CM(t.text)
      );
    case "setPendingEdits":
      return Array.isArray(t.edits);
    case "setFilterState":
      return (
        typeof t.sheetKey == "string" &&
        (t.filterState === null || Oe(t.filterState))
      );
    case "reportPerf":
      return (
        typeof t.event == "string" && (t.details === void 0 || Oe(t.details))
      );
    case "pendingEditStateChanged":
      return typeof t.hasPendingEdits == "boolean";
    case "toggleViewLock":
      return typeof t.rowCount == "number" && typeof t.columnCount == "number";
    default:
      return !1;
  }
}
function Im(t) {
  if (!Oe(t) || typeof t.type != "string") return !1;
  switch (t.type) {
    case "savePrepared":
      return (
        Number.isSafeInteger(t.requestId) &&
        Im({ type: "pendingStateChanged", pendingState: t.pendingState })
      );
    case "ready":
    case "swap":
    case "reload":
      return !0;
    case "setSheet":
      return typeof t.sheetKey == "string";
    case "requestActiveSheetData":
      return (
        typeof t.sheetKey == "string" &&
        MM(t.rowNumbers) &&
        typeof t.startColumn == "number" &&
        Number.isInteger(t.startColumn) &&
        t.startColumn >= 1 &&
        typeof t.endColumn == "number" &&
        Number.isInteger(t.endColumn) &&
        t.endColumn >= t.startColumn
      );
    case "saveEdits":
      return (
        Array.isArray(t.edits) &&
        t.edits.every(EM) &&
        (t.rowDeletes === void 0 ||
          (Array.isArray(t.rowDeletes) && t.rowDeletes.every(PM))) &&
        (t.rowInserts === void 0 ||
          (Array.isArray(t.rowInserts) && t.rowInserts.every(NM))) &&
        (t.columnDeletes === void 0 ||
          (Array.isArray(t.columnDeletes) && t.columnDeletes.every(DM))) &&
        (t.columnInserts === void 0 ||
          (Array.isArray(t.columnInserts) && t.columnInserts.every(IM)))
      );
    case "pendingStateChanged":
      return (
        Oe(t.pendingState) &&
        Array.isArray(t.pendingState.edits) &&
        Array.isArray(t.pendingState.rowDeletes) &&
        Array.isArray(t.pendingState.rowInserts) &&
        Array.isArray(t.pendingState.columnDeletes) &&
        Array.isArray(t.pendingState.columnInserts)
      );
    default:
      return !1;
  }
}
function nC(t) {
  return Oe(t) && (t.type === "ready" || t.type === "reload");
}
var cs = C(() => {
  "use strict";
});
function lu(t) {
  return [t.key, t.type ?? "", t.label].join(`
`);
}
var Mm = C(() => {
  "use strict";
});
function WM() {
  return j().workbook.untitledSheet;
}
function Wm(t) {
  return t.titleDetail ? `${t.fileName} (${t.titleDetail})` : t.fileName;
}
function rC(t) {
  return t.syntheticEmptyWorkbook === !0;
}
function iC(t) {
  return !!(
    t &&
    t.name === "Sheet1" &&
    t.rowCount === 0 &&
    t.columnCount === 0 &&
    Object.keys(t.cells).length === 0 &&
    t.mergedRanges.length === 0 &&
    !t.freezePane &&
    !t.autoFilter
  );
}
function FM(t, e) {
  return !!(
    (rC(t.left) && e.leftSheet && !e.rightSheet && iC(e.leftSheet)) ||
    (rC(t.right) && e.rightSheet && !e.leftSheet && iC(e.rightSheet))
  );
}
function uu(t) {
  return t.sheets.filter((e) => !FM(t, e));
}
function LM(t) {
  return (
    t.detailFacts?.map((e) => ({
      label: e.label,
      value: e.value,
      title: e.titleValue,
    })) ??
    (t.detailLabel && t.detailValue
      ? [{ label: t.detailLabel, value: t.detailValue, title: t.titleDetail }]
      : [])
  );
}
function $M(t, e) {
  let n = e[0];
  return n ? `${t.fileName} (${n.value})` : Wm(t);
}
function UM(t) {
  if (t < 1024) return `${t} B`;
  let e = ["KB", "MB", "GB"],
    n = t / 1024,
    r = 0;
  for (; n >= 1024 && r < e.length - 1;) ((n /= 1024), (r += 1));
  return `${n.toFixed(n >= 10 ? 0 : 1)} ${e[r]}`;
}
function OM(t) {
  return new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(t));
}
function uC(t) {
  return t.kind === "renamed"
    ? `${t.leftSheetName} -> ${t.rightSheetName}`
    : (t.rightSheetName ?? t.leftSheetName ?? WM());
}
function cC(t) {
  return (
    t.diffRows.length > 0 || t.diffCellCount > 0 || !!t.columnDefinitionsChanged
  );
}
function dC(t) {
  return cC(t)
    ? t.kind === "added"
      ? "added"
      : t.kind === "removed"
        ? "removed"
        : "modified"
    : "equal";
}
function oC(t) {
  switch (t) {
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
function Fm(t, e) {
  return !e || e === "equal" ? t : oC(e) > oC(t) ? e : t;
}
function fC(t, e, n) {
  if (!e || !n) return "equal";
  let r =
      e.leftRowNumber !== null &&
      n.leftColumnNumber !== null &&
      !!t.leftSheet?.cells[Z(e.leftRowNumber, n.leftColumnNumber)],
    i =
      e.rightRowNumber !== null &&
      n.rightColumnNumber !== null &&
      !!t.rightSheet?.cells[Z(e.rightRowNumber, n.rightColumnNumber)];
  return r && i ? "modified" : r ? "removed" : i ? "added" : "equal";
}
function BM(t) {
  let e = dC(t);
  if (t.diffCells.length === 0) return e;
  let n = new Map(t.alignedRows.map((i) => [i.rowNumber, i])),
    r = new Map(t.alignedColumns.map((i) => [i.columnNumber, i]));
  for (let i of t.diffCells)
    e = Fm(e, fC(t, n.get(i.rowNumber), r.get(i.columnNumber))) ?? "equal";
  return e;
}
function sC(t, e) {
  return !t || e === null || e < 1 ? null : (t.columnWidths?.[e - 1] ?? null);
}
function aC(t) {
  let e = LM(t);
  return {
    title: $M(t, e),
    path: t.filePath,
    sizeLabel: UM(t.fileSize),
    detailFacts: e.slice(1),
    modifiedLabel: t.modifiedTime ? OM(t.modifiedTime) : "",
    isReadonly: t.isReadonly ?? !1,
  };
}
function VM(t, e) {
  return {
    key: t.key,
    kind: t.kind,
    label: uC(t),
    diffRowCount: t.diffRows.length,
    diffCellCount: t.diffCellCount,
    mergedRangesChanged: t.mergedRangesChanged,
    freezePaneChanged: t.freezePaneChanged,
    visibilityChanged: t.visibilityChanged,
    sheetOrderChanged: t.sheetOrderChanged,
    hasDiff: cC(t),
    diffTone: BM(t),
    isActive: t.key === e,
  };
}
function XM(t, e) {
  return {
    key: Z(t, e),
    columnNumber: e,
    address: he(t, e),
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
function qM(t, e) {
  let n = t.alignedRows[e.rowNumber - 1],
    r = t.alignedColumns[e.columnNumber - 1];
  return {
    key: e.key,
    rowNumber: e.rowNumber,
    columnNumber: e.columnNumber,
    address: e.address,
    diffIndex: e.diffIndex,
    status: fC(t, n, r),
  };
}
function lC(t, e, n) {
  let r = new Map();
  for (let i of Object.values(t)) {
    let o = e.get(i.rowNumber),
      s = n.get(i.columnNumber);
    if (!o || !s) continue;
    let a = r.get(o) ?? [];
    (a.push({ alignedColumnNumber: s, cell: i }), r.set(o, a));
  }
  return r;
}
function _M(t) {
  let e = new Map();
  for (let n of t) {
    let r = e.get(n.rowNumber) ?? [];
    (r.push(n), e.set(n.rowNumber, r));
  }
  return e;
}
function Fi(t, e) {
  if (e.rowCount <= 0 || e.columnCount <= 0)
    return { rowNumbers: [], startColumn: 1, endColumn: 1 };
  let n = [...new Set(t.rowNumbers)]
      .filter((o) => Number.isInteger(o) && o >= 1)
      .map((o) => Math.min(o, e.rowCount))
      .sort((o, s) => o - s),
    r = Math.max(1, Math.min(t.startColumn, e.columnCount)),
    i = Math.max(r, Math.min(t.endColumn, e.columnCount));
  return { rowNumbers: n, startColumn: r, endColumn: i };
}
function Lm(t) {
  return Fi(
    {
      rowNumbers: Array.from(
        { length: Math.min(200, t.rowCount) },
        (e, n) => n + 1,
      ),
      startColumn: 1,
      endColumn: Math.min(200, t.columnCount),
    },
    t,
  );
}
function $m(t) {
  let e = new Set(t.diffRows),
    n = new Map(),
    r = new Map();
  for (let m of t.alignedRows)
    n.set(m.rowNumber, e.has(m.rowNumber) ? dC(t) : "equal");
  let i = t.diffCells.map((m) => qM(t, m));
  for (let m of i)
    (n.set(m.rowNumber, Fm(n.get(m.rowNumber) ?? "equal", m.status) ?? "equal"),
      r.set(m.columnNumber, Fm(r.get(m.columnNumber) ?? null, m.status)));
  let o = t.alignedRows.map((m) => ({
      rowNumber: m.rowNumber,
      leftRowNumber: m.leftRowNumber,
      rightRowNumber: m.rightRowNumber,
      hasDiff: e.has(m.rowNumber),
      diffTone: n.get(m.rowNumber) ?? "equal",
    })),
    s = (m, h) => {
      let p = h === null ? void 0 : m?.columnHeaders?.[h - 1];
      return p ? lu(p) : void 0;
    },
    a = (m) => {
      if (!t.leftSheet?.columnHeaders && !t.rightSheet?.columnHeaders)
        return null;
      let h =
          m.leftColumnNumber === null
            ? void 0
            : t.leftSheet?.columnHeaders?.[m.leftColumnNumber - 1],
        p =
          m.rightColumnNumber === null
            ? void 0
            : t.rightSheet?.columnHeaders?.[m.rightColumnNumber - 1];
      return h
        ? p
          ? JSON.stringify(h) !== JSON.stringify(p) ||
            m.leftColumnNumber !== m.rightColumnNumber
            ? "modified"
            : null
          : "removed"
        : "added";
    },
    l = t.alignedColumns.map((m) => ({
      columnNumber: m.columnNumber,
      leftColumnNumber: m.leftColumnNumber,
      rightColumnNumber: m.rightColumnNumber,
      columnWidth:
        Math.max(
          sC(t.leftSheet, m.leftColumnNumber) ?? 0,
          sC(t.rightSheet, m.rightColumnNumber) ?? 0,
        ) || null,
      leftLabel: m.leftColumnNumber === null ? "" : Br(m.leftColumnNumber),
      rightLabel: m.rightColumnNumber === null ? "" : Br(m.rightColumnNumber),
      leftDescription: s(t.leftSheet, m.leftColumnNumber),
      rightDescription: s(t.rightSheet, m.rightColumnNumber),
      diffTone: r.get(m.columnNumber) ?? a(m),
    })),
    u = new Map(),
    c = new Map();
  for (let m of t.alignedRows)
    (m.leftRowNumber !== null && u.set(m.leftRowNumber, m.rowNumber),
      m.rightRowNumber !== null && c.set(m.rightRowNumber, m.rowNumber));
  let d = new Map(),
    f = new Map();
  for (let m of t.alignedColumns)
    (m.leftColumnNumber !== null && d.set(m.leftColumnNumber, m.columnNumber),
      m.rightColumnNumber !== null &&
        f.set(m.rightColumnNumber, m.columnNumber));
  return {
    sheet: t,
    rows: o,
    columns: l,
    diffRows: [...t.diffRows],
    diffCells: i,
    leftCellsByAlignedRow: lC(t.leftSheet?.cells ?? {}, u, d),
    rightCellsByAlignedRow: lC(t.rightSheet?.cells ?? {}, c, f),
    diffCellsByAlignedRow: _M(i),
  };
}
function Um(t, e, n) {
  let r = Z(e, n),
    i = t[r];
  if (i) return i;
  let o = XM(e, n);
  return ((t[r] = o), o);
}
function zM(t, e, n, r) {
  let i = Um(t, e, n);
  ((i.leftPresent = !0),
    (i.leftValue = r.displayValue),
    r.valueKind && (i.leftValueKind = r.valueKind),
    (i.leftFormula = r.formula));
}
function KM(t, e, n, r) {
  let i = Um(t, e, n);
  ((i.rightPresent = !0),
    (i.rightValue = r.displayValue),
    r.valueKind && (i.rightValueKind = r.valueKind),
    (i.rightFormula = r.formula));
}
function HM(t, e) {
  let n = Um(t, e.rowNumber, e.columnNumber);
  ((n.key = e.key),
    (n.address = e.address),
    (n.diffIndex = e.diffIndex),
    (n.status = e.status));
}
function jM(t, e) {
  let n = Fi(e, t.sheet),
    r = {};
  if (n.rowNumbers.length === 0 || t.sheet.columnCount <= 0) return {};
  for (let i of n.rowNumbers) {
    for (let o of t.leftCellsByAlignedRow.get(i) ?? [])
      o.alignedColumnNumber < n.startColumn ||
        o.alignedColumnNumber > n.endColumn ||
        zM(r, i, o.alignedColumnNumber, o.cell);
    for (let o of t.rightCellsByAlignedRow.get(i) ?? [])
      o.alignedColumnNumber < n.startColumn ||
        o.alignedColumnNumber > n.endColumn ||
        KM(r, i, o.alignedColumnNumber, o.cell);
    for (let o of t.diffCellsByAlignedRow.get(i) ?? [])
      o.columnNumber < n.startColumn ||
        o.columnNumber > n.endColumn ||
        HM(r, o);
  }
  return r;
}
function Om(t, e, { includeStructure: n = !0 } = {}) {
  let r = Fi(e, t.sheet),
    i = r.rowNumbers,
    o =
      i.length > 0 && t.sheet.columnCount > 0
        ? { startColumn: r.startColumn, endColumn: r.endColumn }
        : null;
  return {
    key: t.sheet.key,
    dataMode: "window",
    loadedRows: i,
    loadedColumnRange: o,
    cells: jM(t, r),
    ...(n
      ? {
          kind: t.sheet.kind,
          label: uC(t.sheet),
          leftName: t.sheet.leftSheetName,
          rightName: t.sheet.rightSheetName,
          rowCount: t.sheet.rowCount,
          columnCount: t.sheet.columnCount,
          columns: t.columns,
          rows: t.rows,
          diffRows: t.diffRows,
          diffCells: t.diffCells,
          diffRowCount: t.sheet.diffRows.length,
          diffCellCount: t.sheet.diffCellCount,
          mergedRangesChanged: t.sheet.mergedRangesChanged,
          freezePaneChanged: t.sheet.freezePaneChanged,
          visibilityChanged: t.sheet.visibilityChanged,
          sheetOrderChanged: t.sheet.sheetOrderChanged,
        }
      : {}),
  };
}
function mC(t, e, n = {}) {
  let r = uu(t),
    i = r.find((s) => s.key === e) ?? r[0] ?? null,
    o =
      i && n.projectionCache?.sheet.key === i.key
        ? n.projectionCache
        : i
          ? $m(i)
          : null;
  return {
    title: `${Wm(t.left)} \u2194 ${Wm(t.right)}`,
    leftFile: aC(t.left),
    rightFile: aC(t.right),
    definedNamesChanged: t.definedNamesChanged,
    sheets: r.map((s) => VM(s, i?.key ?? null)),
    activeSheet: i && o ? Om(o, n.activeSheetDataRequest ?? Lm(i)) : null,
  };
}
var hC = C(() => {
  "use strict";
  gt();
  Ue();
  Be();
  Mm();
});
var pC = C(() => {
  "use strict";
});
function gC(t, e, n, r) {
  return `${t}:${r}:${e}:${n}`;
}
function bC(t, e, n) {
  return `${t}:${n}:${e}`;
}
function wC(t, e, n) {
  return `${t}:${n}:${e}`;
}
function SC(t, e, n) {
  return `${t}:${n}:${e}`;
}
function yC(t, e, n) {
  return `${t}:${n}:${e}`;
}
function cu(t, e = {}, n = {}, r = {}, i = {}) {
  let o = Object.values(t)
      .filter(
        (c) => c.sourceRowNumber !== null && c.sourceColumnNumber !== null,
      )
      .map((c) => ({
        sheetKey: c.sheetKey,
        side: c.side,
        rowNumber: c.sourceRowNumber,
        columnNumber: c.sourceColumnNumber,
        value: c.value,
      })),
    s = Object.values(e)
      .filter((c) => c.sourceRowNumber !== null)
      .map((c) => ({
        sheetKey: c.sheetKey,
        side: c.side,
        rowNumber: c.sourceRowNumber,
      })),
    a = Object.values(n)
      .filter((c) => c.sourceRowNumber !== null)
      .map((c) => ({
        sheetKey: c.sheetKey,
        side: c.side,
        alignedRowNumber: c.rowNumber,
        sourceRowNumber: c.sourceRowNumber,
        cells: c.cells
          .filter((d) => d.sourceColumnNumber !== null)
          .map((d) => ({ columnNumber: d.sourceColumnNumber, value: d.value })),
      }))
      .filter((c) => c.cells.length > 0),
    l = Object.values(r)
      .filter((c) => c.sourceColumnNumber !== null)
      .map((c) => ({
        sheetKey: c.sheetKey,
        side: c.side,
        columnNumber: c.sourceColumnNumber,
      })),
    u = Object.values(i)
      .filter((c) => c.sourceColumnNumber !== null)
      .map((c) => ({
        sheetKey: c.sheetKey,
        side: c.side,
        alignedColumnNumber: c.columnNumber,
        sourceColumnNumber: c.sourceColumnNumber,
        cells: c.cells
          .filter((d) => d.sourceRowNumber !== null)
          .map((d) => ({ rowNumber: d.sourceRowNumber, value: d.value })),
      }))
      .filter((c) => c.cells.length > 0);
  return o.length === 0 &&
    s.length === 0 &&
    a.length === 0 &&
    l.length === 0 &&
    u.length === 0
    ? null
    : {
        type: "saveEdits",
        edits: o,
        ...(s.length > 0 ? { rowDeletes: s } : {}),
        ...(a.length > 0 ? { rowInserts: a } : {}),
        ...(l.length > 0 ? { columnDeletes: l } : {}),
        ...(u.length > 0 ? { columnInserts: u } : {}),
      };
}
var Bm = C(() => {
  "use strict";
  Ue();
  pC();
});
function YM(t) {
  let { workbook: e } = j();
  if (t) {
    let n = Te(t);
    return at(e.savingWorkbook, { workbookName: n });
  }
  return e.savingChanges;
}
async function Xr(t, e = {}) {
  return du.window.withProgress(
    { location: du.ProgressLocation.Window, title: YM(e.workbookUri) },
    () => t(),
  );
}
var du,
  fu = C(() => {
    "use strict";
    du = M(require("vscode"), 1);
    Be();
    lt();
  });
function Li() {
  return (
    Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
  );
}
function vC(t) {
  return t.replace(/[{}\[\]*?]/g, "[$&]");
}
var ds = C(() => {
  "use strict";
});
function Zt(t) {
  for (; t.length > 0;) t.pop()?.dispose();
}
function Yn(t, e, n) {
  Zt(t);
  let r = new Map();
  for (let i of e) i.scheme === "file" && r.set(i.toString(), i);
  for (let i of r.values()) {
    let o = $i.workspace.createFileSystemWatcher(
      new $i.RelativePattern(
        $i.Uri.file(mu.dirname(i.fsPath)),
        vC(mu.basename(i.fsPath)),
      ),
    );
    (t.push(o),
      t.push(o.onDidChange(n)),
      t.push(o.onDidCreate(n)),
      t.push(o.onDidDelete(n)));
  }
}
function Ui({ run: t, mergeQueuedRequest: e }) {
  let n = !1,
    r,
    i = async (o) => {
      if (n) {
        r = e(r, o);
        return;
      }
      n = !0;
      let s;
      try {
        await t(o);
      } catch (a) {
        s = a;
      } finally {
        n = !1;
        let a = r;
        a !== void 0 && ((r = void 0), await i(a));
      }
      if (s) throw s;
    };
  return i;
}
var mu,
  $i,
  fs = C(() => {
    "use strict";
    ((mu = M(require("node:path"), 1)), ($i = M(require("vscode"), 1)));
    ds();
  });
function kC(t) {
  if (Object.is(t, -0)) return "0";
  let e = Number(t.toPrecision(15));
  return Object.is(e, -0) ? "0" : String(e);
}
function GM(t) {
  let e = [],
    n = "",
    r = !1;
  for (let i = 0; i < t.length; i += 1) {
    let o = t[i];
    if (o === '"') {
      ((r = !r), (n += o));
      continue;
    }
    if (o === "\\" && i + 1 < t.length) {
      ((n += o), (n += t[i + 1]), (i += 1));
      continue;
    }
    if (o === ";" && !r) {
      (e.push(n), (n = ""));
      continue;
    }
    n += o;
  }
  return (e.push(n), e);
}
function JM(t) {
  let e = t.match(/^\[\$([^\]-]+)(?:-[^\]]+)?\]$/);
  return e ? (e[1] ?? null) : null;
}
function ZM(t) {
  let e = "",
    n = !1;
  for (let r = 0; r < t.length; r += 1) {
    let i = t[r];
    if (i === '"') {
      let o = "";
      for (r += 1; r < t.length && t[r] !== '"';) ((o += t[r]), (r += 1));
      e += o;
      continue;
    }
    if (i === "\\") {
      r + 1 < t.length && ((e += t[r + 1]), (r += 1));
      continue;
    }
    if (i === "_") {
      r += 1;
      continue;
    }
    if (i === "*") {
      r += 1;
      continue;
    }
    if (i === "[") {
      let o = t.indexOf("]", r);
      if (o === -1) {
        n = !0;
        break;
      }
      let s = t.slice(r, o + 1),
        a = JM(s);
      if (a !== null) {
        ((e += a), (r = o));
        continue;
      }
      if (/^\[(<=|>=|<>|=|<|>).+\]$/i.test(s) || /^\[[hms]+\]$/i.test(s)) {
        n = !0;
        break;
      }
      r = o;
      continue;
    }
    e += i;
  }
  return { sanitizedSection: e, unsupported: n };
}
function QM(t, e) {
  if (!e) return null;
  let n = e.trim();
  if (!n || /^general$/i.test(n)) return null;
  let r = GM(n);
  return r.length === 0
    ? null
    : t > 0
      ? { section: r[0] ?? "", implicitNegative: !1 }
      : t < 0
        ? { section: r[1] ?? r[0] ?? "", implicitNegative: r[1] === void 0 }
        : { section: r[2] ?? r[0] ?? "", implicitNegative: !1 };
}
function eW(t) {
  let e = t.replace(/E[+-]0+/gi, "");
  return /@/.test(e) || /[ymdhsa]/i.test(e) || /[#0?]+\/[#0?]+/.test(e);
}
function tW(t, e) {
  let n = e.match(/^(.*?)([0#?]+(?:\.[0#?]+)?)E([+-])([0#?]+)(.*)$/i);
  if (!n) return null;
  let r = n[1] ?? "",
    i = n[2] ?? "",
    o = n[3] ?? "+",
    s = n[4] ?? "",
    a = n[5] ?? "",
    l = i.split(".")[1] ?? "",
    u = Math.min(l.replaceAll("#", "").replaceAll("?", "").length, 15),
    c = Math.min(l.length, 15),
    d = Number(t.toPrecision(15)),
    [f, m] = d.toExponential(c).split("e");
  if (!f || !m) return null;
  let h = f;
  if (c > u && h.includes(".")) {
    let [b, w = ""] = h.split("."),
      v = w;
    for (; v.length > u && v.endsWith("0");) v = v.slice(0, -1);
    h = v ? `${b}.${v}` : b;
  }
  let p = Number(m),
    g = String(Math.abs(p)).padStart(s.length, "0"),
    S = p < 0 ? "-" : o === "+" ? "+" : "";
  return `${r}${h.toUpperCase()}E${S}${g}${a}`;
}
function nW(t, e) {
  let { sanitizedSection: n, unsupported: r } = ZM(e);
  if (r || !n.trim() || eW(n)) return null;
  let i = n.search(/[0#?]/);
  if (i === -1) return n;
  let o = Math.max(n.lastIndexOf("0"), n.lastIndexOf("#"), n.lastIndexOf("?"));
  if (o < i) return null;
  let s = n.slice(0, i),
    a = n.slice(i, o + 1),
    l = n.slice(o + 1);
  if (/E[+-][0#?]+/i.test(a)) return tW(t, `${s}${a}${l}`);
  let u = (s + a + l).match(/%/g)?.length ?? 0,
    c = 100 ** u;
  ((s = s.replaceAll("%", "")),
    (a = a.replaceAll("%", "")),
    (l = l.replaceAll("%", "") + "%".repeat(u)));
  let d = a.indexOf("."),
    f = d === -1 ? a : a.slice(0, d),
    m = d === -1 ? "" : a.slice(d + 1),
    h = f.match(/,+$/),
    p = h ? h[0].length : 0,
    g = f.replace(/,+$/, "").replaceAll(",", ""),
    S = Math.max(1, g.match(/0/g)?.length ?? 0),
    b = Math.min(m.replaceAll("#", "").replaceAll("?", "").length, 15),
    w = Math.min(m.length, 15),
    v = (Number(t.toPrecision(15)) * c) / 1e3 ** p,
    x = new Intl.NumberFormat("en-US", {
      minimumIntegerDigits: S,
      minimumFractionDigits: b,
      maximumFractionDigits: w,
      useGrouping: f.includes(","),
    });
  return `${s}${x.format(v)}${l}`;
}
function CC({ rawValue: t, displayValue: e, numberFormatCode: n }) {
  if (t === null) return e;
  if (typeof t != "number" || !Number.isFinite(t)) return e ?? String(t);
  let r = QM(t, n);
  if (!r) return kC(t);
  let i = nW(Math.abs(t), r.section);
  return i === null
    ? (e ?? kC(t))
    : t < 0 && r.implicitNegative
      ? i.startsWith("-") || i.startsWith("(")
        ? i
        : `-${i}`
      : i;
}
var xC = C(() => {
  "use strict";
});
function rW(t) {
  return { author: t.author ?? null, text: t.text };
}
function iW(t) {
  let e = new Map();
  for (let n of t) {
    let r = ss(n.address);
    r && e.set(Z(r.rowNumber, r.columnNumber), rW(n));
  }
  return e;
}
function oW(t) {
  if (!t) return null;
  let e = nu(t.range);
  if (!e) return null;
  let n = t.sortState?.conditions[0] ?? null;
  return {
    range: e,
    sort: n
      ? {
          columnNumber: n.columnNumber,
          direction: n.descending ? "desc" : "asc",
        }
      : null,
  };
}
function sW(t) {
  let e = [];
  for (let [n, r] of Object.entries(t).sort(
    ([i], [o]) => (jn(i) ?? 0) - (jn(o) ?? 0),
  )) {
    let i = jn(n);
    if (i) {
      for (; e.length < i - 1;) e.push(null);
      e.push(r);
    }
  }
  return e;
}
function aW(t) {
  let e = Object.fromEntries(
    Object.entries(t).sort(([n], [r]) => Number(n) - Number(r)),
  );
  return Object.keys(e).length > 0 ? e : void 0;
}
function Vm(t) {
  let e = {};
  for (let n of Object.keys(t).sort((r, i) => r.localeCompare(i))) e[n] = t[n];
  return e;
}
function Xm(t) {
  return Object.fromEntries(
    Object.entries(t).sort(([e], [n]) => Number(e) - Number(n)),
  );
}
function qm(t) {
  return Object.fromEntries(
    Object.entries(t).sort(([e], [n]) => Number(e) - Number(n)),
  );
}
function hu(t, e, n, r) {
  let i = {},
    o = iW(e.comments),
    s = {},
    a = {},
    l = {},
    u = new Map();
  for (let c of Object.keys(e.cellAlignments)) {
    let d = ss(c);
    if (!d) continue;
    let f = Z(d.rowNumber, d.columnNumber);
    s[f] = { ...e.cellAlignments[c] };
  }
  for (let [c, d] of Object.entries(e.rowAlignments)) a[c] = { ...d };
  for (let [c, d] of Object.entries(e.columnAlignments)) {
    let f = jn(c);
    f && (l[String(f)] = { ...d });
  }
  for (let c of e.cells) {
    let d = Z(c.rowNumber, c.columnNumber);
    c.styleId !== null && !u.has(c.styleId) && u.set(c.styleId, r(c.styleId));
    let f = c.styleId === null ? null : u.get(c.styleId),
      m = CC({
        rawValue: c.value,
        displayValue: c.displayValue,
        numberFormatCode: f,
      });
    i[d] = {
      key: d,
      rowNumber: c.rowNumber,
      columnNumber: c.columnNumber,
      address: c.address ?? he(c.rowNumber, c.columnNumber),
      displayValue: m ?? "",
      formula: c.formula,
      styleId: c.styleId,
    };
    let h = o.get(d);
    h && (i[d].comment = h);
  }
  for (let [c, d] of o) {
    if (i[c]) continue;
    let [f, m] = c.split(":"),
      h = Number(f),
      p = Number(m);
    !Number.isInteger(h) ||
      !Number.isInteger(p) ||
      (i[c] = {
        key: c,
        rowNumber: h,
        columnNumber: p,
        address: he(h, p),
        displayValue: "",
        formula: null,
        styleId: null,
        comment: d,
      });
  }
  return {
    name: t,
    rowCount: e.rowCount,
    columnCount: e.columnCount,
    visibility: n,
    mergedRanges: [...e.mergedRanges].sort((c, d) => c.localeCompare(d)),
    columnWidths: sW(e.columnWidths),
    rowHeights: aW(e.rowHeights),
    cellAlignments: Vm(s),
    rowAlignments: Xm(a),
    columnAlignments: qm(l),
    freezePane: e.freezePane ? { ...e.freezePane } : null,
    autoFilter: oW(e.autoFilter),
    cells: i,
    signature: "",
  };
}
var _m = C(() => {
  "use strict";
  xC();
  Ue();
});
async function RC(t) {
  switch (t.kind) {
    case "file-path":
      return { workbook: await $e.open(t.filePath), metadata: t.metadata };
    case "archive":
      return { workbook: $e.fromUint8Array(t.data), metadata: t.metadata };
    case "empty":
      return {
        workbook: $e.create(t.sheetName ?? "Sheet1"),
        metadata: t.metadata,
      };
    default:
      return t;
  }
}
var EC = C(() => {
  "use strict";
  rs();
});
function lW(t) {
  return t ? [t.columnCount, t.rowCount, t.activePane ?? ""].join(":") : null;
}
function uW(t) {
  let e = (0, PC.createHash)("sha1"),
    n = Object.values(t.cells)
      .filter((s) => Vk(s.displayValue, s.formula))
      .sort((s, a) => s.key.localeCompare(a.key)),
    r = n.reduce((s, a) => Math.max(s, a.rowNumber), 0),
    i = n.reduce((s, a) => Math.max(s, a.columnNumber), 0);
  (e.update(`${r}:${i}
`),
    e.update(`visibility:${t.visibility}
`));
  for (let s of t.mergedRanges)
    e.update(`merge:${s}
`);
  let o = lW(t.freezePane);
  (o &&
    e.update(`freeze:${o}
`),
    t.autoFilter &&
      (e.update(`autoFilter:${t.autoFilter.range.startRow}:${t.autoFilter.range.endRow}:${t.autoFilter.range.startColumn}:${t.autoFilter.range.endColumn}
`),
      t.autoFilter.sort &&
        e.update(`autoFilterSort:${t.autoFilter.sort.columnNumber}:${t.autoFilter.sort.direction}
`)));
  for (let s of n)
    e.update(`${s.address}\0${as(s.displayValue)}\0${as(s.formula ?? "")}
`);
  return e.digest("hex");
}
function fW(t, e) {
  let n = t.readSheetWindow(e, {
      startRow: 1,
      endRow: cW,
      startColumn: 1,
      endColumn: dW,
    }),
    r = hu(e, n, t.getSheetVisibility(e), (i) => {
      let o = t.getStyle(i);
      return o === null ? null : (t.getNumberFormat(o.numFmtId)?.code ?? null);
    });
  return ((r.signature = uW(r)), r);
}
function zm(t, e) {
  let n = t.getSheetNames().map((r) => fW(t, r));
  return mW(t, e, n);
}
function mW(t, e, n) {
  let r = t
    .getDefinedNames()
    .map((i) => ({
      name: i.name,
      scope: i.scope ?? null,
      value: i.value,
      hidden: i.hidden,
    }))
    .sort((i, o) => {
      let s = (i.scope ?? "").localeCompare(o.scope ?? "");
      if (s !== 0) return s;
      let a = i.name.localeCompare(o.name);
      if (a !== 0) return a;
      let l = i.value.localeCompare(o.value);
      return l !== 0 ? l : Number(i.hidden) - Number(o.hidden);
    });
  return { ...e, definedNames: r, sheets: n };
}
function hW(t) {
  return { ...t, definedNames: [], sheets: [] };
}
async function AC(t) {
  if (t.kind === "empty") return hW(t.metadata);
  let e = await RC(t);
  return zm(e.workbook, e.metadata);
}
var PC,
  cW,
  dW,
  Km = C(() => {
    "use strict";
    PC = require("node:crypto");
    Ue();
    _m();
    EC();
    ((cW = 1048576), (dW = 16384));
  });
function Hm(t, e, n) {
  if (t.length === 0) return e.map((l) => ({ left: null, right: l }));
  if (e.length === 0) return t.map((l) => ({ left: l, right: null }));
  let r = Array.from({ length: t.length + 1 }, () =>
      Array(e.length + 1).fill(0),
    ),
    i = Array.from({ length: t.length + 1 }, () =>
      Array(e.length + 1).fill(null),
    );
  for (let l = 1; l <= t.length; l += 1)
    ((r[l][0] = r[l - 1][0] + n.getGapCost(t[l - 1])), (i[l][0] = "delete"));
  for (let l = 1; l <= e.length; l += 1)
    ((r[0][l] = r[0][l - 1] + n.getGapCost(e[l - 1])), (i[0][l] = "insert"));
  for (let l = 1; l <= t.length; l += 1)
    for (let u = 1; u <= e.length; u += 1) {
      let c = r[l - 1][u - 1] + n.getPairCost(t[l - 1], e[u - 1]),
        d = r[l - 1][u] + n.getGapCost(t[l - 1]),
        f = r[l][u - 1] + n.getGapCost(e[u - 1]);
      if (c < d && c < f) {
        ((r[l][u] = c), (i[l][u] = "pair"));
        continue;
      }
      if (d <= f) {
        ((r[l][u] = d), (i[l][u] = "delete"));
        continue;
      }
      ((r[l][u] = f), (i[l][u] = "insert"));
    }
  let o = [],
    s = t.length,
    a = e.length;
  for (; s > 0 || a > 0;) {
    let l = i[s][a];
    if (l === "pair") {
      (o.push({ left: t[s - 1], right: e[a - 1] }), (s -= 1), (a -= 1));
      continue;
    }
    if (l === "delete") {
      (o.push({ left: t[s - 1], right: null }), (s -= 1));
      continue;
    }
    (o.push({ left: null, right: e[a - 1] }), (a -= 1));
  }
  return o.reverse();
}
var NC = C(() => {
  "use strict";
});
function DC(t) {
  return [...t].sort((e, n) => e.localeCompare(n));
}
function TC(t) {
  return [t.scope ?? "", t.name, t.value, t.hidden ? "1" : "0"].join("\0");
}
function qr(t) {
  return t == null ? null : as(t);
}
function IC(t) {
  return t ? [t.columnCount, t.rowCount, t.activePane ?? ""].join(":") : null;
}
function Gm(t) {
  return { compareFormula: t?.compareFormula ?? !1 };
}
function ms(t, e, n) {
  return (
    (n.compareFormula && e !== null && e !== void 0) || (t != null && t !== "")
  );
}
function Oi(t, e) {
  return e.compareFormula ? qr(t) : null;
}
function $C(t, e, n) {
  return `${e}\0${qr(t.displayValue) ?? ""}\0${Oi(t.formula, n) ?? ""}`;
}
function MC(t, e) {
  let n = Object.values(t.cells)
      .filter((o) => ms(o.displayValue, o.formula, e))
      .sort((o, s) => o.key.localeCompare(s.key)),
    r = n.reduce((o, s) => Math.max(o, s.rowNumber), 0),
    i = n.reduce((o, s) => Math.max(o, s.columnNumber), 0);
  return [
    `${r}:${i}`,
    ...n.map(
      (o) =>
        `${o.address}\0${qr(o.displayValue) ?? ""}\0${Oi(o.formula, e) ?? ""}`,
    ),
  ].filter((o) => o !== null).join(`
`);
}
function pW(t, e) {
  if (!t || !e || t.mergedRanges.length !== e.mergedRanges.length) return !1;
  let n = DC(t.mergedRanges),
    r = DC(e.mergedRanges);
  return n.every((i, o) => i === r[o]);
}
function gW(t, e) {
  return IC(t?.freezePane) === IC(e?.freezePane);
}
function bW(t, e) {
  return !t || !e ? !1 : t.visibility === e.visibility;
}
function wW(t, e) {
  if (t.definedNames.length !== e.definedNames.length) return !1;
  let n = t.definedNames.map(TC).sort(),
    r = e.definedNames.map(TC).sort();
  return n.every((i, o) => i === r[o]);
}
function Jm(t, e, n) {
  return (
    t && !ms(t.displayValue, t.formula, n) && (t = void 0),
    e && !ms(e.displayValue, e.formula, n) && (e = void 0),
    !t && !e
      ? !0
      : !t || !e
        ? !1
        : qr(t.displayValue) === qr(e.displayValue) &&
          Oi(t.formula, n) === Oi(e.formula, n)
  );
}
function SW(t, e, n) {
  return `${t}:${e ?? "-"}:${n ?? "-"}`;
}
function WC(t, e) {
  if (!t || t.rowCount <= 0) return [];
  let n = new Map(),
    r = 0;
  for (let o of Object.values(t.cells)) {
    if (!ms(o.displayValue, o.formula, e)) continue;
    let s = n.get(o.rowNumber) ?? [];
    (s.push(o), n.set(o.rowNumber, s), (r = Math.max(r, o.rowNumber)));
  }
  if (r <= 0) return [];
  let i = [];
  for (let o = 1; o <= r; o += 1) {
    let s = (n.get(o) ?? []).sort((u, c) => u.columnNumber - c.columnNumber),
      a = new Map(s.map((u) => [u.columnNumber, u])),
      l = s.map((u) => $C(u, u.columnNumber, e)).join(`
`);
    i.push({
      rowNumber: o,
      signature: l,
      nonEmptyCellCount: s.length,
      cellsByColumn: a,
    });
  }
  return i;
}
function FC(t, e, n) {
  if (!t || t.columnCount <= 0) return [];
  let r = new Map(),
    i = 0;
  for (let s of Object.values(t.cells)) {
    if (!ms(s.displayValue, s.formula, n)) continue;
    let a = r.get(s.columnNumber) ?? [];
    (a.push(s), r.set(s.columnNumber, a), (i = Math.max(i, s.columnNumber)));
  }
  if (i <= 0) return [];
  let o = [];
  for (let s = 1; s <= i; s += 1) {
    let a = (r.get(s) ?? []).sort((c, d) => {
        let f = e.get(c.rowNumber) ?? c.rowNumber,
          m = e.get(d.rowNumber) ?? d.rowNumber;
        return f - m;
      }),
      l = new Map(a.map((c) => [e.get(c.rowNumber) ?? c.rowNumber, c])),
      u = a.map((c) => {
        let d = e.get(c.rowNumber) ?? c.rowNumber;
        return $C(c, d, n);
      }).join(`
`);
    o.push({
      columnNumber: s,
      signature: u,
      nonEmptyCellCount: a.length,
      cellsByRow: l,
    });
  }
  return o;
}
function UC(t, e) {
  let n = t.length + e.length,
    r = n + 1,
    i = new Array(r * 2 + 1).fill(0),
    o = [];
  for (let s = 0; s <= n; s += 1) {
    let a = [...i];
    for (let l = -s; l <= s; l += 2) {
      let u;
      l === -s || (l !== s && i[r + l - 1] < i[r + l + 1])
        ? (u = i[r + l + 1])
        : (u = i[r + l - 1] + 1);
      let c = u - l;
      for (; u < t.length && c < e.length && t[u] === e[c];)
        ((u += 1), (c += 1));
      if (((a[r + l] = u), u >= t.length && c >= e.length))
        return (o.push(a), kW(o, t.length, e.length));
    }
    (o.push(a), (i = a));
  }
  return [];
}
function yW(t, e) {
  return UC(
    t.map((n) => n.signature),
    e.map((n) => n.signature),
  );
}
function vW(t, e) {
  return UC(
    t.map((n) => n.signature),
    e.map((n) => n.signature),
  );
}
function kW(t, e, n) {
  let r = e + n + 1,
    i = [],
    o = e,
    s = n;
  for (let a = t.length - 1; a > 0; a -= 1) {
    let l = t[a - 1],
      u = o - s,
      c;
    u === -a || (u !== a && l[r + u - 1] < l[r + u + 1])
      ? (c = u + 1)
      : (c = u - 1);
    let d = l[r + c] ?? 0,
      f = d - c;
    for (; o > d && s > f;)
      (i.push({ type: "equal", leftIndex: o - 1, rightIndex: s - 1 }),
        (o -= 1),
        (s -= 1));
    o === d
      ? (i.push({ type: "insert", rightIndex: s - 1 }), (s -= 1))
      : (i.push({ type: "delete", leftIndex: o - 1 }), (o -= 1));
  }
  for (; o > 0 && s > 0;)
    (i.push({ type: "equal", leftIndex: o - 1, rightIndex: s - 1 }),
      (o -= 1),
      (s -= 1));
  for (; o > 0;) (i.push({ type: "delete", leftIndex: o - 1 }), (o -= 1));
  for (; s > 0;) (i.push({ type: "insert", rightIndex: s - 1 }), (s -= 1));
  return i.reverse();
}
function jm(t) {
  return Math.max(2, t.nonEmptyCellCount * 2);
}
function OC(t, e, n) {
  let r = qr(t.displayValue)?.trim() ?? "",
    i = qr(e.displayValue)?.trim() ?? "",
    o = Oi(t.formula, n)?.trim() ?? "",
    s = Oi(e.formula, n)?.trim() ?? "";
  return (r.length > 0 && i.length > 0 && (r.includes(i) || i.includes(r))) ||
    (o.length > 0 && s.length > 0 && (o.includes(s) || s.includes(o)))
    ? 1
    : 2;
}
function CW(t, e, n) {
  if (t.signature === e.signature) return 0;
  let r = new Set([...t.cellsByColumn.keys(), ...e.cellsByColumn.keys()]),
    i = 0,
    o = 1;
  for (let s of r) {
    let a = t.cellsByColumn.get(s),
      l = e.cellsByColumn.get(s);
    (a && l && (i += 1), !Jm(a, l, n) && (o += a && l ? OC(a, l, n) : 3));
  }
  return i === 0 && t.nonEmptyCellCount > 0 && e.nonEmptyCellCount > 0
    ? jm(t) + jm(e) + 1
    : o;
}
function xW(t, e, n) {
  return Hm(t, e, { getGapCost: jm, getPairCost: (r, i) => CW(r, i, n) });
}
function BC(t, e, n) {
  let r = WC(t, n),
    i = WC(e, n);
  if (r.length === 0) return i.map((c) => ({ left: null, right: c }));
  if (i.length === 0) return r.map((c) => ({ left: c, right: null }));
  let o = yW(r, i),
    s = [],
    a = [],
    l = [],
    u = () => {
      (a.length === 0 && l.length === 0) ||
        (s.push(...xW(a, l, n)), (a = []), (l = []));
    };
  for (let c of o) {
    if (c.type === "equal") {
      (u(),
        s.push({
          left: r[c.leftIndex] ?? null,
          right: i[c.rightIndex] ?? null,
        }));
      continue;
    }
    if (c.type === "delete") {
      a.push(r[c.leftIndex]);
      continue;
    }
    l.push(i[c.rightIndex]);
  }
  return (u(), s);
}
function Ym(t) {
  return Math.max(2, t.nonEmptyCellCount * 2);
}
function RW(t) {
  return t <= 16 ? 3 : t <= 64 ? 1 : 0.5;
}
function EW(t, e, n) {
  if (t.signature === e.signature) return 0;
  let r = new Set([...t.cellsByRow.keys(), ...e.cellsByRow.keys()]),
    i = 0,
    o = 1;
  for (let s of r) {
    let a = t.cellsByRow.get(s),
      l = e.cellsByRow.get(s);
    (a && l && (i += 1), !Jm(a, l, n) && (o += a && l ? OC(a, l, n) : RW(s)));
  }
  return i === 0 && t.nonEmptyCellCount > 0 && e.nonEmptyCellCount > 0
    ? Ym(t) + Ym(e) + 1
    : o;
}
function PW(t, e, n) {
  return Hm(t, e, { getGapCost: Ym, getPairCost: (r, i) => EW(r, i, n) });
}
function LC(t, e) {
  let n = new Map();
  return (
    t.forEach((r, i) => {
      let o = e === "left" ? r.left?.rowNumber : r.right?.rowNumber;
      o != null && n.set(o, i + 1);
    }),
    n
  );
}
function AW(t, e, n, r, i) {
  let o = FC(t, n, i),
    s = FC(e, r, i);
  if (o.length === 0) return s.map((f) => ({ left: null, right: f }));
  if (s.length === 0) return o.map((f) => ({ left: f, right: null }));
  let a = vW(o, s),
    l = [],
    u = [],
    c = [],
    d = () => {
      (u.length === 0 && c.length === 0) ||
        (l.push(...PW(u, c, i)), (u = []), (c = []));
    };
  for (let f of a) {
    if (f.type === "equal") {
      (d(),
        l.push({
          left: o[f.leftIndex] ?? null,
          right: s[f.rightIndex] ?? null,
        }));
      continue;
    }
    if (f.type === "delete") {
      u.push(o[f.leftIndex]);
      continue;
    }
    c.push(s[f.rightIndex]);
  }
  return (d(), l);
}
function pu(t, e, n, r, i = {}) {
  let o = performance.now(),
    s = BC(e, n, r),
    a = LC(s, "left"),
    l = LC(s, "right"),
    u = AW(e, n, a, l, r),
    c = [],
    d = u.map((b, w) => ({
      columnNumber: w + 1,
      leftColumnNumber: b.left?.columnNumber ?? null,
      rightColumnNumber: b.right?.columnNumber ?? null,
    })),
    f = performance.now(),
    m = new Set(),
    h = [],
    p = new Map(),
    g = new Map();
  (d.forEach((b) => {
    (b.leftColumnNumber !== null && p.set(b.leftColumnNumber, b.columnNumber),
      b.rightColumnNumber !== null &&
        g.set(b.rightColumnNumber, b.columnNumber));
  }),
    s.forEach((b, w) => {
      let v = w + 1;
      c.push({
        rowNumber: v,
        leftRowNumber: b.left?.rowNumber ?? null,
        rightRowNumber: b.right?.rowNumber ?? null,
      });
      let x = new Set();
      for (let E of b.left?.cellsByColumn.keys() ?? []) {
        let D = p.get(E) ?? null;
        D !== null && x.add(D);
      }
      for (let E of b.right?.cellsByColumn.keys() ?? []) {
        let D = g.get(E) ?? null;
        D !== null && x.add(D);
      }
      let P = b.left === null || b.right === null,
        N = [...x].sort((E, D) => E - D);
      for (let E of N) {
        let D = d[E - 1],
          _ =
            D?.leftColumnNumber !== null
              ? b.left?.cellsByColumn.get(D.leftColumnNumber)
              : void 0,
          q =
            D?.rightColumnNumber !== null
              ? b.right?.cellsByColumn.get(D.rightColumnNumber)
              : void 0;
        Jm(_, q, r) ||
          ((P = !0),
          h.push({
            key: Z(v, E),
            rowNumber: v,
            columnNumber: E,
            address: he(v, E),
            diffIndex: -1,
          }));
      }
      P && m.add(v);
    }),
    h.sort((b, w) =>
      b.rowNumber !== w.rowNumber
        ? b.rowNumber - w.rowNumber
        : b.columnNumber - w.columnNumber,
    ),
    h.forEach((b, w) => {
      b.diffIndex = w;
    }));
  let S = performance.now();
  return (
    i.buildTimings &&
      ((i.buildTimings.buildAlignmentMs += f - o),
      (i.buildTimings.buildSheetModelMs += S - f)),
    {
      key: SW(t, e?.name ?? null, n?.name ?? null),
      kind: t,
      leftSheet: e,
      rightSheet: n,
      leftSheetName: e?.name ?? null,
      rightSheetName: n?.name ?? null,
      rowCount: c.length,
      columnCount: d.length,
      alignedRows: c,
      alignedColumns: d,
      diffRows: [...m].sort((b, w) => b - w),
      diffCells: h,
      diffCellCount: h.length,
      mergedRangesChanged: !pW(e, n),
      freezePaneChanged: !gW(e, n),
      visibilityChanged: !bW(e, n),
      sheetOrderChanged: i.sheetOrderChanged ?? !1,
    }
  );
}
function VC(t, e) {
  return BC(t, e, Gm(void 0)).map((n, r) => ({
    rowNumber: r + 1,
    leftRowNumber: n.left?.rowNumber ?? null,
    rightRowNumber: n.right?.rowNumber ?? null,
  }));
}
function NW(t, e, n, r = {}) {
  return pu("matched", t, e, Gm(n), r);
}
function XC(t, e, n) {
  let r = Gm(n),
    i = new Map(e.sheets.map((h, p) => [h.name, { sheet: h, index: p }])),
    o = new Set(),
    s = [],
    a = [];
  for (let [h, p] of t.sheets.entries()) {
    let g = i.get(p.name);
    if (g) {
      (s.push(NW(p, g.sheet, n, { sheetOrderChanged: h !== g.index })),
        o.add(g.sheet.name));
      continue;
    }
    a.push({ sheet: p, index: h });
  }
  let l = e.sheets
      .map((h, p) => ({ sheet: h, index: p }))
      .filter(({ sheet: h }) => !o.has(h.name)),
    u = new Map();
  for (let h of l) {
    let p = MC(h.sheet, r),
      g = u.get(p) ?? [];
    (g.push(h), u.set(p, g));
  }
  let c = [],
    d = new Set();
  for (let h of a) {
    let p = MC(h.sheet, r),
      S = u.get(p)?.shift();
    if (S) {
      (s.push(
        pu("renamed", h.sheet, S.sheet, r, {
          sheetOrderChanged: h.index !== S.index,
        }),
      ),
        d.add(S.sheet.name));
      continue;
    }
    c.push(h);
  }
  for (let h of c) s.push(pu("removed", h.sheet, null, r));
  for (let h of l) d.has(h.sheet.name) || s.push(pu("added", null, h.sheet, r));
  let f = s.filter((h) => h.diffRows.length > 0 || h.diffCellCount > 0),
    m = !wW(t, e);
  return {
    left: t,
    right: e,
    sheets: s,
    definedNamesChanged: m,
    totalDiffSheets: f.length,
    totalDiffRows: f.reduce((h, p) => h + p.diffRows.length, 0),
    totalDiffCells: f.reduce((h, p) => h + p.diffCellCount, 0),
  };
}
var Zm = C(() => {
  "use strict";
  Ue();
  NC();
});
async function hs(t, e) {
  if (t.scheme !== "file") return !1;
  try {
    let n = await (0, qC.stat)(t.fsPath);
    return n.size === e.fileSize && n.mtime.toISOString() === e.modifiedTime;
  } catch {
    return !1;
  }
}
async function Qm(t, e, n) {
  if (!n) return { uri: t, snapshot: e };
  let r = await Ai(t);
  return { uri: t, snapshot: { ...e, ...r.metadata }, savedWorkbook: n };
}
async function _C(t, e) {
  let n = async () =>
    (
      await Promise.all([
        hs(t.left.uri, t.left.snapshot),
        hs(t.right.uri, t.right.snapshot),
      ])
    ).every(Boolean);
  if (!(await n())) return;
  let r = performance.now(),
    i = (c) => (c.savedWorkbook ? zm(c.savedWorkbook, c.snapshot) : c.snapshot),
    o = i(t.left),
    s = i(t.right),
    a = performance.now(),
    l = XC(o, s, { compareFormula: e }),
    u = performance.now();
  if (await n())
    return {
      kind: "full-snapshot",
      diffModel: l,
      fallbackReason: "Reused saved workbook and unchanged snapshot",
      valuesOnlyTryMs: 0,
      snapshotLoadMs: Math.round(a - r),
      buildDiffMs: Math.round(u - a),
    };
}
var qC,
  zC = C(() => {
    "use strict";
    qC = require("node:fs/promises");
    Yl();
    Km();
    Zm();
  });
var gu = {};
Le(gu, { XlsxDiffPanel: () => Et });
function ps() {
  return j().diffPanel;
}
var KC,
  Dt,
  HC,
  Et,
  Bi = C(() => {
    "use strict";
    cw();
    Md();
    KC = M(require("node:path"), 1);
    Mk();
    $k();
    ((Dt = M(require("vscode"), 1)), (HC = require("node:timers/promises")));
    Uk();
    os();
    Sd();
    gt();
    au();
    mr();
    po();
    Be();
    cs();
    hC();
    Bm();
    lt();
    fu();
    ds();
    fs();
    bo();
    Em();
    zC();
    Et = class t {
      static keyedPanels = new Map();
      static panelInstances = new Set();
      panel;
      extensionUri;
      panelKey;
      document;
      controller;
      disposables = [];
      fileWatchers = [];
      queueReload = Ui({
        run: (e) => this.reloadModel(e),
        mergeQueuedRequest: (e, n) => ({
          silent: (e?.silent ?? !0) && n.silent,
          clearPendingEdits:
            (e?.clearPendingEdits ?? !1) || n.clearPendingEdits,
        }),
      });
      leftFileUri;
      rightFileUri;
      diffModel = null;
      usesWorkerSession = !0;
      workerSession;
      workerView;
      workerRenderRevision = 0;
      workerReadAbort;
      debugStats = null;
      activeSheetKey = null;
      isWebviewReady = !1;
      hasPendingRender = !1;
      hasSentSessionInit = !1;
      autoRefreshTimer;
      saveRefreshPending = !1;
      savePreparation;
      pendingSaveRefresh;
      saveRefreshFailed = !1;
      saveIdleWaiters;
      hasDeferredAutoRefresh = !1;
      savedDiffReload;
      isDisposed = !1;
      activeReloadAbortController = null;
      activeSheetDataRequests;
      activeSheetProjectionCaches;
      constructor(e, n, r, i, o, s = null, a = null) {
        ((this.panel = e),
          (this.extensionUri = n),
          (this.leftFileUri = r),
          (this.rightFileUri = i),
          (this.panelKey = o),
          (this.document = s),
          (this.usesWorkerSession = !s?.loadDiffModel),
          (this.controller = a),
          (this.panel.webview.options = {
            enableScripts: !0,
            localResourceRoots: [n],
          }),
          (this.panel.webview.html = this.getHtml()),
          this.panel.onDidDispose(
            () => {
              (this.panelKey && t.keyedPanels.delete(this.panelKey),
                t.panelInstances.delete(this),
                this.dispose());
            },
            null,
            this.disposables,
          ),
          this.panel.webview.onDidReceiveMessage(
            (l) => {
              Im(l) && this.handleMessage(l);
            },
            null,
            this.disposables,
          ),
          this.refreshFileWatchers());
      }
      static async create(e, n, r, i = Dt.ViewColumn.Active) {
        let o = t.getPanelKey(n, r),
          s = t.keyedPanels.get(o);
        if (s) {
          (s.setFileUris(n, r), s.panel.reveal(i, !0), await s.enqueueReload());
          return;
        }
        let a = Dt.window.createWebviewPanel(
          va,
          `${Te(n)} \u2194 ${Te(r)}`,
          i,
          {
            enableScripts: !0,
            retainContextWhenHidden: !0,
            localResourceRoots: [e],
          },
        );
        a.iconPath = {
          light: Dt.Uri.joinPath(e, "media", "icon.png"),
          dark: Dt.Uri.joinPath(e, "media", "icon.png"),
        };
        let l = new t(a, e, n, r, o);
        (t.keyedPanels.set(o, l),
          t.panelInstances.add(l),
          await l.enqueueReload());
      }
      static async resolveCustomEditor(e, n, r, i) {
        let o = new t(r, e, n.getLeftUri(), n.getRightUri(), null, n, i);
        (t.panelInstances.add(o),
          (r.title = `${Te(n.getLeftUri())} \u2194 ${Te(n.getRightUri())}`),
          await o.enqueueReload());
      }
      static async refreshAll() {
        await Promise.all(
          [...t.panelInstances.values()].map((e) =>
            e.refreshForDisplayLanguageChange(),
          ),
        );
      }
      static async refreshDocument(e, n = {}) {
        await Promise.all(
          [...t.panelInstances.values()]
            .filter((r) => r.document === e)
            .map((r) => r.enqueueReload(n)),
        );
      }
      static async synchronizeDocument(e, n) {
        await Promise.all(
          [...t.panelInstances]
            .filter((r) => r.document === e && r.panel !== n)
            .map((r) => r.render()),
        );
      }
      static async saveDocument(e, n, r) {
        if (n) assertSameExcelExtension(e.getWritableUri().path, n.path);
        let i = r ?? e.getPendingState();
        if (!li(i)) {
          n &&
            n.toString() !== e.getWritableUri().toString() &&
            (await Wi(e.getWritableUri(), n, {
              cellEdits: [],
              sheetEdits: [],
            }));
          return;
        }
        let o = [...t.panelInstances.values()].find((s) => s.document === e);
        if (!o)
          throw new Error(`No open diff panel found for ${e.uri.toString()}`);
        await o.savePendingState(i, n);
      }
      static async commitDocumentSave(e) {
        await Promise.all(
          [...t.panelInstances.values()]
            .filter((n) => n.document === e)
            .map((n) => n.scheduleSaveRefresh()),
        );
      }
      static async prepareDocumentSave(e) {
        let n = [...t.panelInstances.values()].find((r) => r.document === e);
        if (n) {
          if ((await n.pendingSaveRefresh, n.saveRefreshFailed))
            throw new Error(ps().savedRefreshFailed);
          ((n.savePreparation ??= new eu()), (n.saveRefreshPending = !0));
          try {
            let r = await n.savePreparation.capture((i) =>
              n.panel.webview.postMessage({
                type: "session:save",
                view: "diff",
                phase: "prepare",
                requestId: i,
              }),
            );
            e.replacePendingState(r);
          } catch (r) {
            throw (n.completeSaveRefresh(), await n.postSavePhase("failed"), r);
          }
        }
      }
      static async failDocumentSave(e) {
        await Promise.all(
          [...t.panelInstances.values()]
            .filter((n) => n.document === e)
            .map(async (n) => {
              (n.completeSaveRefresh(),
                n.saveRefreshFailed || (await n.postSavePhase("failed")));
            }),
        );
      }
      static async waitForDocumentRefresh(e) {
        await Promise.all(
          [...t.panelInstances.values()]
            .filter((n) => n.document === e)
            .map((n) => n.waitUntilSaveCompletes()),
        );
      }
      async waitUntilSaveCompletes() {
        for (; this.saveRefreshPending && !this.isDisposed;)
          await new Promise((e) => {
            ((this.saveIdleWaiters ??= new Set()), this.saveIdleWaiters.add(e));
          });
      }
      async postSavePhase(e, n) {
        this.isDisposed ||
          (await this.panel?.webview.postMessage({
            type: "session:save",
            view: "diff",
            requestId: this.savePreparation?.requestId ?? 0,
            phase: e,
            message: n,
          }));
      }
      scheduleSaveRefresh() {
        if (this.pendingSaveRefresh) return this.pendingSaveRefresh;
        let e = (async () => {
          try {
            if (
              (await this.postSavePhase("refreshing", ps().savedRefreshing),
              await (0, HC.setImmediate)(),
              this.isDisposed)
            )
              return;
            (await this.refreshAfterSave(),
              (this.saveRefreshFailed = !1),
              await this.postSavePhase("idle"));
          } catch (n) {
            if (this.isDisposed) return;
            ((this.saveRefreshFailed = !0),
              console.error("Workbook saved; comparison refresh failed", n));
            let r = `${ps().savedRefreshFailed} ${Kt(n)}`;
            (await this.postSavePhase("refreshFailed", r).catch(() => {}),
              Dt.window.showWarningMessage(r));
          }
        })().finally(() => {
          ((this.savedDiffReload = void 0),
            this.completeSaveRefresh(),
            (this.pendingSaveRefresh = void 0));
        });
        return ((this.pendingSaveRefresh = e), e);
      }
      static getPanelKey(e, n) {
        return [e.toString(), n.toString()].sort().join("::");
      }
      dispose() {
        ((this.isDisposed = !0),
          this.workerReadAbort?.abort(),
          this.workerSession?.dispose(),
          (this.workerSession = void 0),
          (this.workerView = void 0),
          this.savePreparation?.cancel(),
          this.completeSaveRefresh(),
          (this.savedDiffReload = void 0),
          this.activeReloadAbortController?.abort(),
          (this.activeReloadAbortController = null),
          this.autoRefreshTimer &&
            (clearTimeout(this.autoRefreshTimer),
            (this.autoRefreshTimer = void 0)),
          Zt(this.fileWatchers),
          Zt(this.disposables));
      }
      setFileUris(e, n) {
        (this.workerReadAbort?.abort(),
          (this.workerReadAbort = void 0),
          this.activeReloadAbortController?.abort(),
          this.workerSession?.dispose(),
          (this.workerSession = void 0),
          (this.workerView = void 0),
          (this.workerRenderRevision += 1),
          (this.leftFileUri = e),
          (this.rightFileUri = n),
          this.refreshFileWatchers());
      }
      refreshFileWatchers() {
        this.document?.loadDiffModel ||
          Yn(this.fileWatchers, [this.leftFileUri, this.rightFileUri], () => {
            this.scheduleAutoRefresh();
          });
      }
      scheduleAutoRefresh() {
        if (this.saveRefreshPending) {
          this.hasDeferredAutoRefresh = !0;
          return;
        }
        (this.autoRefreshTimer && clearTimeout(this.autoRefreshTimer),
          (this.autoRefreshTimer = setTimeout(() => {
            ((this.autoRefreshTimer = void 0),
              this.refreshIfFilesChanged().catch((e) => {
                this.handleError(e);
              }));
          }, 250)));
      }
      async refreshIfFilesChanged() {
        if (!(this.isDisposed || this.saveRefreshFailed)) {
          if (this.saveRefreshPending) {
            this.hasDeferredAutoRefresh = !0;
            return;
          }
          if (this.workerView) {
            let e = this.workerView;
            if (
              (
                await Promise.all(
                  [this.leftFileUri, this.rightFileUri].map(
                    async (r, i) =>
                      r.scheme !== "file" || Lk(await Fk(r.fsPath), e.files[i]),
                  ),
                )
              ).every(Boolean)
            )
              return;
          }
          if (!(
            this.diffModel &&
            (
              await Promise.all([
                hs(this.leftFileUri, this.diffModel.left),
                hs(this.rightFileUri, this.diffModel.right),
              ])
            ).every(Boolean)
          )) {
            if (this.saveRefreshPending) {
              this.hasDeferredAutoRefresh = !0;
              return;
            }
            await this.enqueueReload({ silent: !0, clearPendingEdits: !0 });
          }
        }
      }
      completeSaveRefresh() {
        this.saveRefreshPending = !1;
        for (let e of this.saveIdleWaiters ?? []) e();
        (this.saveIdleWaiters?.clear(),
          this.hasDeferredAutoRefresh &&
            ((this.hasDeferredAutoRefresh = !1),
            this.isDisposed || this.scheduleAutoRefresh()));
      }
      async refreshAfterSave() {
        try {
          await this.enqueueReload({ silent: !0, clearPendingEdits: !0 }, !0);
        } finally {
          ((this.savedDiffReload = void 0), this.completeSaveRefresh());
        }
      }
      async enqueueReload(
        { silent: e = !1, clearPendingEdits: n = !1 } = {},
        r = !1,
      ) {
        if ((r || (await this.waitUntilSaveCompletes()), !this.isDisposed)) {
          this.activeReloadAbortController?.abort();
          try {
            await this.queueReload({ silent: e, clearPendingEdits: n });
          } catch (i) {
            if (this.isDisposed || Ak(i) || Am(i)) return;
            throw i;
          }
        }
      }
      async refreshForDisplayLanguageChange() {
        (await this.waitUntilSaveCompletes(),
          !this.isDisposed &&
            ((this.isWebviewReady = !1),
            (this.hasPendingRender = !!(this.diffModel || this.workerView)),
            (this.panel.webview.html = this.getHtml()),
            await this.enqueueReload({ silent: !0 })));
      }
      getHtml() {
        let e = this.panel.webview,
          n = Li(),
          r = ps(),
          i = JSON.stringify(r).replace(/</g, "\\u003c"),
          o = Ti(),
          s = e.asWebviewUri(
            Dt.Uri.joinPath(this.extensionUri, "media", "diff-panel.js"),
          ),
          a = e.asWebviewUri(
            Dt.Uri.joinPath(this.extensionUri, "media", "diff-panel.css"),
          ),
          l = e.asWebviewUri(
            Dt.Uri.joinPath(
              this.extensionUri,
              "media",
              "codicons",
              "codicon.css",
            ),
          );
        return `<!DOCTYPE html>
<html lang="${ii()}">
<head>
	<meta charset="UTF-8" />
	<meta
		http-equiv="Content-Security-Policy"
		content="default-src 'none'; img-src ${e.cspSource} https: data:; script-src 'nonce-${n}'; style-src ${e.cspSource}; font-src ${e.cspSource};"
	/>
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<link rel="stylesheet" href="${l}" />
	<link rel="stylesheet" href="${a}" />
	<title>XLSX Diff</title>
</head>
<body>
	<div id="app"></div>
	<script nonce="${n}">window.__XLSX_DIFF_STRINGS__ = ${i}; window.__XLSX_DIFF_DEBUG__ = ${JSON.stringify(o)};</script>
	<script nonce="${n}" src="${s}"></script>
</body>
</html>`;
      }
      async handleMessage(e) {
        try {
          switch (e.type) {
            case "ready":
              ((this.isWebviewReady = !0),
                (this.hasSentSessionInit = !1),
                this.hasPendingRender && (await this.render()));
              return;
            case "setSheet":
              if (
                this.saveRefreshPending ||
                this.saveRefreshFailed ||
                this.activeReloadAbortController
              )
                return;
              if (this.usesWorkerSession) {
                this.workerView?.payload.sheets.some(
                  (n) => n.key === e.sheetKey,
                ) && (await this.renderWorkerSheet(e.sheetKey));
                return;
              }
              if (
                !this.diffModel ||
                !this.diffModel.sheets.some((n) => n.key === e.sheetKey)
              )
                return;
              ((this.activeSheetKey = e.sheetKey),
                await this.render(void 0, { patchActiveSheetOnly: !0 }));
              return;
            case "requestActiveSheetData": {
              if (this.usesWorkerSession) {
                if (
                  (await this.waitUntilSaveCompletes(),
                  this.saveRefreshFailed ||
                    this.activeReloadAbortController ||
                    e.sheetKey !== this.activeSheetKey)
                )
                  return;
                await this.renderWorkerSheet(e.sheetKey, {
                  rowNumbers: e.rowNumbers,
                  startColumn: e.startColumn,
                  endColumn: e.endColumn,
                });
                return;
              }
              if (!this.diffModel || e.sheetKey !== this.activeSheetKey) return;
              let n = this.findSheetByKey(e.sheetKey);
              if (!n) return;
              let r = this.setActiveSheetDataRequest(n.key, {
                rowNumbers: e.rowNumbers,
                startColumn: e.startColumn,
                endColumn: e.endColumn,
              });
              await this.renderActiveSheetData(n, r);
              return;
            }
            case "pendingStateChanged":
              if (
                (this.assertSourceRevision(e.sourceRevision),
                this.saveRefreshPending || this.saveRefreshFailed)
              )
                return;
              this.controller &&
                (await this.controller.onPendingStateChanged(
                  wt(e.pendingState),
                ));
              return;
            case "savePrepared":
              try {
                this.assertSourceRevision(e.sourceRevision);
              } catch (n) {
                throw (this.savePreparation?.cancel(), n);
              }
              this.savePreparation?.accept(e.requestId, wt(e.pendingState));
              return;
            case "saveEdits": {
              if (
                this.saveRefreshPending ||
                this.saveRefreshFailed ||
                (e.edits.length === 0 &&
                  (e.rowDeletes?.length ?? 0) === 0 &&
                  (e.rowInserts?.length ?? 0) === 0 &&
                  (e.columnDeletes?.length ?? 0) === 0 &&
                  (e.columnInserts?.length ?? 0) === 0)
              )
                return;
              if (this.controller) {
                await this.controller.onRequestSave();
                return;
              }
              await this.saveEditsMessage(e);
              return;
            }
            case "swap": {
              if (this.document?.swapSides) {
                (this.document.swapSides(),
                  this.setFileUris(
                    this.document.getLeftUri(),
                    this.document.getRightUri(),
                  ),
                  await this.enqueueReload({ clearPendingEdits: !0 }));
                return;
              }
              if (this.saveRefreshPending || this.saveRefreshFailed) return;
              let n = this.leftFileUri;
              (this.setFileUris(this.rightFileUri, n),
                await this.enqueueReload({ clearPendingEdits: !0 }));
              return;
            }
            case "reload":
              if (this.saveRefreshPending) return;
              (await this.document?.refreshSource?.(),
                await this.enqueueReload({ clearPendingEdits: !0 }),
                (this.saveRefreshFailed = !1),
                await this.postSavePhase("idle"));
              return;
          }
        } catch (n) {
          if (Am(n) || this.isDisposed) return;
          (e.type === "saveEdits" &&
            (this.saveRefreshFailed || (await this.postSavePhase("failed"))),
            await this.handleError(n));
        }
      }
      assertSourceRevision(e) {
        let n = this.document?.getSourceRevision?.();
        if (n !== void 0 && n !== e)
          throw new Error(
            "The table changed. Review the refreshed comparison and retry.",
          );
      }
      async savePendingState(e, n) {
        if (!li(e)) return;
        let r = cu(
          Object.fromEntries(
            e.edits.map((i) => [
              gC(i.sheetKey, i.rowNumber, i.columnNumber, i.side),
              { ...i },
            ]),
          ),
          Object.fromEntries(
            e.rowDeletes.map((i) => [
              bC(i.sheetKey, i.rowNumber, i.side),
              { ...i },
            ]),
          ),
          Object.fromEntries(
            e.rowInserts.map((i) => [
              wC(i.sheetKey, i.rowNumber, i.side),
              { ...i, cells: i.cells.map((o) => ({ ...o })) },
            ]),
          ),
          Object.fromEntries(
            e.columnDeletes.map((i) => [
              SC(i.sheetKey, i.columnNumber, i.side),
              { ...i },
            ]),
          ),
          Object.fromEntries(
            e.columnInserts.map((i) => [
              yC(i.sheetKey, i.columnNumber, i.side),
              { ...i, cells: i.cells.map((o) => ({ ...o })) },
            ]),
          ),
        );
        !r || r.type !== "saveEdits" || (await this.saveEditsMessage(r, n));
      }
      async saveEditsMessage(e, n) {
        if (
          e.edits.length === 0 &&
          (e.rowDeletes?.length ?? 0) === 0 &&
          (e.rowInserts?.length ?? 0) === 0 &&
          (e.columnDeletes?.length ?? 0) === 0 &&
          (e.columnInserts?.length ?? 0) === 0
        )
          return;
        if (this.usesWorkerSession) {
          await this.saveEditsInWorker(e, n);
          return;
        }
        if (
          (this.diffModel || (await this.reloadModel({ silent: !0 })),
          !this.diffModel)
        )
          return;
        let { leftPlan: r, rightPlan: i } = Ua(this.diffModel, e),
          o = this.document?.getEditableSide() ?? null,
          s = n && o === "left" ? n : this.leftFileUri,
          a = n && o === "right" ? n : this.rightFileUri,
          l = this.diffModel,
          u =
            this.debugStats?.diffPath === "full-snapshot" &&
            this.leftFileUri.scheme === "file" &&
            this.rightFileUri.scheme === "file" &&
            this.leftFileUri.fsPath.toLowerCase() !==
              this.rightFileUri.fsPath.toLowerCase() &&
            s.toString() === this.leftFileUri.toString() &&
            a.toString() === this.rightFileUri.toString(),
          c,
          d;
        ((this.savedDiffReload = void 0),
          (this.saveRefreshPending = !0),
          this.activeReloadAbortController?.abort(),
          this.autoRefreshTimer &&
            (clearTimeout(this.autoRefreshTimer),
            (this.autoRefreshTimer = void 0)));
        try {
          if (
            (await Xr(async () => {
              let m = (
                await Promise.allSettled([
                  r.adjustedCellEdits.length > 0 || r.sheetEdits.length > 0
                    ? Wi(
                        this.leftFileUri,
                        s,
                        {
                          cellEdits: r.adjustedCellEdits,
                          sheetEdits: r.sheetEdits,
                          viewEdits: [],
                          commentEdits: [],
                        },
                        (h) => {
                          c = h;
                        },
                      )
                    : Promise.resolve(),
                  i.adjustedCellEdits.length > 0 || i.sheetEdits.length > 0
                    ? Wi(
                        this.rightFileUri,
                        a,
                        {
                          cellEdits: i.adjustedCellEdits,
                          sheetEdits: i.sheetEdits,
                          viewEdits: [],
                          commentEdits: [],
                        },
                        (h) => {
                          d = h;
                        },
                      )
                    : Promise.resolve(),
                ])
              ).find((h) => h.status === "rejected");
              if (m?.status === "rejected") throw m.reason;
            }),
            u)
          )
            try {
              let [f, m] = await Promise.all([
                Qm(this.leftFileUri, l.left, c),
                Qm(this.rightFileUri, l.right, d),
              ]);
              this.savedDiffReload = { left: f, right: m };
            } catch {
              this.savedDiffReload = void 0;
            }
          this.document
            ? n && (this.completeSaveRefresh(), (this.savedDiffReload = void 0))
            : this.scheduleSaveRefresh();
        } catch (f) {
          throw (
            (this.savedDiffReload = void 0),
            this.completeSaveRefresh(),
            f
          );
        }
      }
      async reloadModel({ silent: e = !1, clearPendingEdits: n = !1 } = {}) {
        if (this.isDisposed) return;
        let r = new AbortController();
        this.activeReloadAbortController = r;
        let i = ps();
        e ||
          ((this.panel.title = i.loading),
          this.isWebviewReady &&
            (await this.panel.webview.postMessage(
              pn("diff", "loading", i.loading),
            )));
        let o = nb(),
          s = performance.now();
        try {
          if (this.usesWorkerSession) {
            (this.workerReadAbort?.abort(), (this.workerReadAbort = void 0));
            let l = ++this.workerRenderRevision;
            if (
              this.workerSession &&
              !(this.saveRefreshPending && n) &&
              (this.leftFileUri.scheme !== "file" ||
                this.rightFileUri.scheme !== "file")
            ) {
              let c = this.workerSession;
              ((this.workerSession = void 0), await c.dispose());
            }
            if (!this.workerSession) {
              let c = await Ql.create(
                this.leftFileUri,
                this.rightFileUri,
                KC.join(
                  this.extensionUri.fsPath,
                  "dist",
                  "workers",
                  "diff-session-worker.cjs",
                ),
                r.signal,
              );
              if (this.isDisposed || r.signal.aborted) {
                await c.dispose();
                return;
              }
              this.workerSession = c;
            }
            let u =
              this.saveRefreshPending && n
                ? await this.workerSession.view(
                    { kind: "render", sheetKey: this.activeSheetKey },
                    r.signal,
                  )
                : await this.workerSession.load(
                    o,
                    this.activeSheetKey,
                    r.signal,
                  );
            if (
              this.isDisposed ||
              r.signal.aborted ||
              l !== this.workerRenderRevision
            )
              return;
            ((this.workerView = u),
              (this.diffModel = null),
              (this.debugStats = u.payload.debugStats ?? null),
              (this.activeSheetKey = u.payload.activeSheet?.key ?? null),
              this.activeReloadAbortController === r &&
                (this.activeReloadAbortController = null),
              await this.render(u.payload, { clearPendingEdits: n }));
            return;
          }
          if (this.document?.loadDiffModel)
            this.diffModel = await this.document.loadDiffModel();
          else {
            let l = n ? this.savedDiffReload : void 0;
            this.savedDiffReload = void 0;
            let c =
              (l ? await _C(l, o).catch(() => {}) : void 0) ??
              (await Nk(this.leftFileUri, this.rightFileUri, o, r.signal));
            if (this.isDisposed || r.signal.aborted) return;
            ((this.diffModel = c.diffModel),
              (this.debugStats = uw(c, Math.round(performance.now() - s))));
          }
        } finally {
          this.activeReloadAbortController === r &&
            (this.activeReloadAbortController = null);
        }
        if (this.isDisposed || r.signal.aborted || !this.diffModel) return;
        (this.getActiveSheetProjectionCaches().clear(),
          this.pruneActiveSheetDataRequests());
        let a = uu(this.diffModel);
        ((this.activeSheetKey =
          a.find((l) => l.key === this.activeSheetKey)?.key ??
          a[0]?.key ??
          null),
          await this.render(void 0, { clearPendingEdits: n }));
      }
      async renderWorkerSheet(e, n) {
        let r = this.workerSession;
        if (!r || !this.workerView || this.isDisposed) return;
        let i = ++this.workerRenderRevision;
        (n || (this.activeSheetKey = e),
          (this.workerReadAbort ??= new AbortController()));
        let o = await r.view(
          { kind: "render", sheetKey: e, window: n, windowOnly: !!n },
          this.workerReadAbort.signal,
        );
        if (!(
          i !== this.workerRenderRevision ||
          this.isDisposed ||
          this.saveRefreshPending ||
          r !== this.workerSession
        ))
          if (n) {
            if (e !== this.activeSheetKey || !this.isWebviewReady) return;
            await this.panel.webview.postMessage(
              us([
                {
                  kind: "document:activeSheet",
                  activeSheet: o.payload.activeSheet,
                },
              ]),
            );
          } else
            ((this.workerView = o),
              (this.activeSheetKey = o.payload.activeSheet?.key ?? null),
              await this.render(o.payload, { patchActiveSheetOnly: !0 }));
      }
      async saveEditsInWorker(e, n) {
        if (!this.workerSession || !this.workerView)
          throw new Error("Load the comparison before saving");
        let r = this.workerSession;
        if (n && (n.scheme !== "file" || !isExcelWorkbookPath(n.path)))
          throw new Error(
            "Save Excel files to a local .xlsx or .xltx destination",
          );
        ((this.saveRefreshPending = !0),
          (this.workerRenderRevision += 1),
          this.activeReloadAbortController?.abort(),
          this.workerReadAbort?.abort(),
          this.autoRefreshTimer &&
            (clearTimeout(this.autoRefreshTimer),
            (this.autoRefreshTimer = void 0)),
          (this.workerReadAbort = void 0));
        let i = this.document?.getEditableSide();
        try {
          let o = await Xr(() =>
            r.save({
              kind: "save",
              edits: e,
              destinations: [
                n && i === "left" ? n.fsPath : null,
                n && i === "right" ? n.fsPath : null,
              ],
            }),
          );
          if (this.isDisposed || r !== this.workerSession) {
            this.completeSaveRefresh();
            return;
          }
          ((this.workerView = {
            ...this.workerView,
            version: o.version,
            files: o.files,
          }),
            n
              ? this.completeSaveRefresh()
              : this.document || this.scheduleSaveRefresh());
        } catch (o) {
          throw (
            this.completeSaveRefresh(),
            o instanceof Di &&
              o.requiresReload &&
              ((this.saveRefreshFailed = !0),
              await this.postSavePhase("refreshFailed", o.message)),
            o
          );
        }
      }
      findSheetByKey(e) {
        return this.diffModel?.sheets.find((n) => n.key === e) ?? null;
      }
      getActiveSheetDataRequests() {
        return (
          (this.activeSheetDataRequests ??= new Map()),
          this.activeSheetDataRequests
        );
      }
      getActiveSheetProjectionCaches() {
        return (
          (this.activeSheetProjectionCaches ??= new Map()),
          this.activeSheetProjectionCaches
        );
      }
      pruneActiveSheetDataRequests() {
        let e = this.getActiveSheetDataRequests();
        if (!this.diffModel) {
          e.clear();
          return;
        }
        let n = new Set(this.diffModel.sheets.map((r) => r.key));
        for (let r of e.keys()) n.has(r) || e.delete(r);
      }
      getActiveSheetProjectionCache(e) {
        let n = this.getActiveSheetProjectionCaches(),
          r = n.get(e.key);
        if (r?.sheet === e) return r;
        let i = $m(e);
        return (n.set(e.key, i), i);
      }
      getActiveSheetDataRequest(e) {
        let n = this.getActiveSheetDataRequests(),
          r = n.get(e.key);
        if (r) {
          let o = Fi(r, e);
          return (n.set(e.key, o), o);
        }
        let i = Lm(e);
        return (n.set(e.key, i), i);
      }
      setActiveSheetDataRequest(e, n) {
        let r = this.findSheetByKey(e);
        if (!r) return n;
        let i = Fi(n, r);
        return (this.getActiveSheetDataRequests().set(e, i), i);
      }
      async renderActiveSheetData(e, n) {
        if (!this.isWebviewReady) return;
        let r = this.getActiveSheetProjectionCache(e);
        await this.panel.webview.postMessage(
          us([
            {
              kind: "document:activeSheet",
              activeSheet: Om(r, n, { includeStructure: !1 }),
            },
          ]),
        );
      }
      async render(
        e,
        { clearPendingEdits: n = !1, patchActiveSheetOnly: r = !1 } = {},
      ) {
        if (
          (this.usesWorkerSession && !e && (e = this.workerView?.payload),
          !this.diffModel && !e)
        )
          return;
        let i = this.diffModel ? uu(this.diffModel) : [],
          o = this.findSheetByKey(this.activeSheetKey ?? i[0]?.key ?? ""),
          s = e ?? {
            ...mC(this.diffModel, this.activeSheetKey, {
              activeSheetDataRequest: o
                ? this.getActiveSheetDataRequest(o)
                : {
                    rowNumbers: [],
                    startColumn: 1,
                    endColumn: Math.max(1, 200),
                  },
              projectionCache: o
                ? this.getActiveSheetProjectionCache(o)
                : void 0,
            }),
            debugStats: this.debugStats,
          };
        s.sourceRevision = this.document?.getSourceRevision?.();
        let a = this.document ? this.document.getPendingState() : pr();
        if (((this.panel.title = s.title), !this.isWebviewReady)) {
          this.hasPendingRender = !0;
          return;
        }
        if (((this.hasPendingRender = !1), this.hasSentSessionInit)) {
          await this.panel.webview.postMessage(
            us([
              {
                kind: "document:comparison",
                ...(r
                  ? { sheets: s.sheets }
                  : {
                      sourceRevision: s.sourceRevision,
                      title: s.title,
                      leftFile: s.leftFile,
                      rightFile: s.rightFile,
                      definedNamesChanged: s.definedNamesChanged,
                      sheets: s.sheets,
                      debugStats: s.debugStats ?? null,
                    }),
              },
              { kind: "document:activeSheet", activeSheet: s.activeSheet },
              {
                kind: "ui:navigation",
                activeSheetKey: s.activeSheet?.key ?? null,
              },
              {
                kind: "ui:pendingEdits",
                clearPendingEdits: n,
                ...(this.document ? { replacePendingState: a } : null),
              },
              ...(r
                ? []
                : [
                    {
                      kind: "ui:panel",
                      statusMessage:
                        this.document?.getStatusMessage?.() ?? null,
                    },
                  ]),
            ]),
          );
          return;
        }
        let l = Zk(s, {
          clearPendingEdits: n,
          ...(this.document ? { replacePendingState: a } : null),
        });
        (await this.panel.webview.postMessage(l),
          (this.hasSentSessionInit = !0));
        let u = this.document?.getStatusMessage?.();
        u &&
          (await this.panel.webview.postMessage(
            us([{ kind: "ui:panel", statusMessage: u }]),
          ));
      }
      async handleError(e) {
        let n = Kt(e);
        (console.error(e),
          await Dt.window.showErrorMessage(n),
          this.isWebviewReady &&
            (await this.panel.webview.postMessage(pn("diff", "error", n))));
      }
    };
  });
var jC = {};
Le(jC, { XlsxDiffCustomEditorProvider: () => gs });
async function bu() {
  return Promise.resolve().then(() => (Bi(), gu));
}
var Qt,
  gs,
  eh = C(() => {
    "use strict";
    Qt = M(require("vscode"), 1);
    gt();
    vb();
    Id();
    gs = class t {
      constructor(e) {
        this.extensionUri = e;
      }
      extensionUri;
      onDidChangeCustomDocumentEmitter = new Qt.EventEmitter();
      inFlightSaves = new WeakMap();
      static register(e) {
        let n = new t(e.extensionUri);
        return (
          e.subscriptions.push(n),
          Qt.window.registerCustomEditorProvider(Nn, n, {
            webviewOptions: { retainContextWhenHidden: !0 },
          })
        );
      }
      onDidChangeCustomDocument = this.onDidChangeCustomDocumentEmitter.event;
      dispose() {
        this.onDidChangeCustomDocumentEmitter.dispose();
      }
      async openCustomDocument(e, n) {
        let r = n.backupId ? Qt.Uri.parse(n.backupId) : void 0;
        if (!r) return new vr(e);
        let i = await yb(r).catch(() => null);
        return new vr(e, { backupState: i ?? void 0 });
      }
      async resolveCustomEditor(e, n, r) {
        let { XlsxDiffPanel: i } = await bu();
        (await i.resolveCustomEditor(this.extensionUri, e, n, {
          onPendingStateChanged: async (o) => {
            e.replacePendingState(o) &&
              this.onDidChangeCustomDocumentEmitter.fire({ document: e });
          },
          onRequestSave: async () => {
            await Qt.commands.executeCommand("workbench.action.files.save");
          },
        }),
          e.consumeInitialDirtyState() &&
            this.onDidChangeCustomDocumentEmitter.fire({ document: e }));
      }
      async saveCustomDocument(e, n) {
        let r = this.inFlightSaves.get(e);
        if (r) return r;
        let i = this.runSaveDocument(e).finally(() => {
          this.inFlightSaves.delete(e);
        });
        return (this.inFlightSaves.set(e, i), i);
      }
      async saveCustomDocumentAs(e, n, r) {
        await this.inFlightSaves.get(e);
        let { XlsxDiffPanel: i } = await bu();
        (await i.waitForDocumentRefresh(e), await i.saveDocument(e, n));
      }
      async revertCustomDocument(e, n) {
        await this.inFlightSaves.get(e);
        let { XlsxDiffPanel: r } = await bu();
        (await r.waitForDocumentRefresh(e),
          e.markReverted(),
          await r.refreshDocument(e, { clearPendingEdits: !0 }));
      }
      async backupCustomDocument(e, n, r) {
        return (
          await Sb(n.destination, e.getPendingState()),
          {
            id: n.destination.toString(),
            delete: () => {
              Qt.workspace.fs.delete(n.destination).then(
                () => {},
                () => {},
              );
            },
          }
        );
      }
      async runSaveDocument(e) {
        if (!e.hasPendingEdits()) return;
        let { XlsxDiffPanel: n } = await bu();
        if (!e.hasPendingEdits()) return;
        await n.prepareDocumentSave(e);
        let r = e.getPendingState();
        try {
          await n.saveDocument(e, void 0, r);
        } catch (i) {
          throw (await n.failDocumentSave(e), i);
        }
        (e.markSaved(r),
          n.commitDocumentSave(e).catch((i) => {
            console.error("Workbook saved; comparison refresh failed", i);
          }));
      }
    };
  });
var YC = {};
Le(YC, { openDiffView: () => th, resolveDiffCustomEditorUri: () => Su });
function Su(t, e) {
  let n = tw(t, e);
  if (n) return nw(t, e, n);
}
async function th(t, e, n, r = wu.ViewColumn.Active) {
  let i = Su(e, n);
  if (i) {
    await wu.commands.executeCommand("vscode.openWith", i, Nn, r);
    return;
  }
  let { XlsxDiffPanel: o } = await Promise.resolve().then(() => (Bi(), gu));
  await o.create(t, e, n, r);
}
var wu,
  nh = C(() => {
    "use strict";
    wu = M(require("vscode"), 1);
    gt();
    Td();
  });
var bs = {};
Le(bs, {
  XlsxDiffCustomEditorProvider: () => gs,
  XlsxDiffDocument: () => vr,
  XlsxDiffPanel: () => Et,
  openDiffView: () => th,
  resolveDiffCustomEditorUri: () => Su,
});
var ws = C(() => {
  "use strict";
  eh();
  Id();
  Bi();
  nh();
});
var ZC = {};
Le(ZC, { XlsxDiffUriHandler: () => rh });
async function GC(t, e) {
  let n = yu.resolve(t);
  if (!isExcelWorkbookPath(n))
    throw new Error(`${e} must point to an .xlsx or .xltx file.`);
  return (await JC.access(n), vu.Uri.file(n));
}
var JC,
  yu,
  vu,
  rh,
  QC = C(() => {
    "use strict";
    ((JC = M(require("node:fs/promises"), 1)),
      (yu = M(require("node:path"), 1)),
      (vu = M(require("vscode"), 1)));
    po();
    rh = class {
      constructor(e) {
        this.extensionUri = e;
      }
      extensionUri;
      async handleUri(e) {
        try {
          if (e.path !== "/compare")
            throw new Error(`Unsupported XLSX diff URI path: ${e.path || "/"}`);
          let n = new URLSearchParams(e.query),
            r = n.get("left") ?? n.get("local"),
            i = n.get("right") ?? n.get("remote");
          if (!r || !i)
            throw new Error(
              "The compare URI must include both left and right workbook paths.",
            );
          let [o, s] = await Promise.all([
              GC(r, "Left workbook"),
              GC(i, "Right workbook"),
            ]),
            { XlsxDiffPanel: a } = await Promise.resolve().then(
              () => (ws(), bs),
            );
          await a.create(this.extensionUri, o, s);
        } catch (n) {
          let r = Kt(n);
          (console.error(n), await vu.window.showErrorMessage(r));
        }
      }
    };
  });
function tx() {
  let t = Date.now() - DW,
    e = 0;
  for (let n of gn) n.recordedAt < t || ((gn[e] = n), (e += 1));
  gn.length = e;
}
function ku(t, e) {
  tx();
  let n = gn.findIndex(
    (r) => r.uri.toString() === t.toString() && r.source === e,
  );
  (n >= 0 && gn.splice(n, 1),
    gn.unshift({ uri: t, source: e, recordedAt: Date.now() }),
    gn.length > ex && (gn.length = ex));
}
function Cu() {
  return (tx(), [...gn]);
}
var DW,
  ex,
  gn,
  Ss = C(() => {
    "use strict";
    ((DW = 1e4), (ex = 20), (gn = []));
  });
function nx(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function ix(t) {
  let e = t.map((n) =>
    n === null || (typeof n == "number" && Number.isFinite(n) && n > 0)
      ? n
      : null,
  );
  for (; e.at(-1) === null;) e.pop();
  return e;
}
function IW(t) {
  if (!nx(t)) return {};
  let e = {};
  for (let [n, r] of Object.entries(t)) {
    if (!nx(r)) continue;
    let i = {};
    for (let [o, s] of Object.entries(r))
      Array.isArray(s) &&
        (i[o] = ix(s.map((a) => (typeof a == "number" ? a : null))));
    Object.keys(i).length && (e[n] = i);
  }
  return e;
}
function xu(t) {
  let e = /^[a-z][a-z\d+.-]*:\/\//i.test(t)
    ? t.replace(/\\/g, "/")
    : rx.resolve(t).replace(/\\/g, "/");
  return process.platform === "win32" ? e.toLowerCase() : e;
}
var rx,
  TW,
  Vi,
  Ru = C(() => {
    "use strict";
    ((rx = M(require("node:path"), 1)), (TW = { yamlTable: {}, csv: {} }));
    Vi = class {
      constructor(e, n) {
        this.memento = n;
        ((this.storageKey = `xlsx-diff.${e}.columnWidths.v1`),
          (this.layouts = n ? IW(n.get(this.storageKey)) : TW[e]));
      }
      memento;
      storageKey;
      layouts;
      get(e, n) {
        let r = this.layouts[e]?.[n];
        return r ? [...r] : void 0;
      }
      set(e, n, r) {
        let i = ix(r),
          o = (this.layouts[e] ??= {});
        (i.length === 0
          ? (delete o[n], Object.keys(o).length === 0 && delete this.layouts[e])
          : (o[n] = i),
          this.persist());
      }
      persist() {
        this.memento &&
          this.memento
            .update(this.storageKey, this.layouts)
            .then(void 0, () => {});
      }
    };
  });
function sx(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function WW(t) {
  if (!sx(t)) return null;
  let e = Array.isArray(t.cellEdits) ? t.cellEdits : null,
    n = Array.isArray(t.sheetEdits) ? t.sheetEdits : null,
    r = Array.isArray(t.viewEdits) ? t.viewEdits : [];
  return !e || !n ? null : { cellEdits: e, sheetEdits: n, viewEdits: r };
}
async function ax(t, e, n) {
  let r = {
      type: ox,
      version: MW,
      pendingState: e,
      ...(n ? { sourceBase64: Buffer.from(n).toString("base64") } : {}),
    },
    i = new TextEncoder();
  await ih.workspace.fs.writeFile(t, i.encode(JSON.stringify(r)));
}
async function lx(t) {
  let n = new TextDecoder().decode(await ih.workspace.fs.readFile(t)),
    r;
  try {
    r = JSON.parse(n);
  } catch {
    return null;
  }
  if (!sx(r) || r.type !== ox || (r.version !== 1 && r.version !== 2))
    return null;
  let i = WW(r.pendingState);
  return i
    ? {
        pendingState: i,
        ...(typeof r.sourceBase64 == "string"
          ? { sourceBytes: Buffer.from(r.sourceBase64, "base64") }
          : {}),
      }
    : null;
}
var ih,
  ox,
  MW,
  ux = C(() => {
    "use strict";
    ((ih = M(require("vscode"), 1)),
      (ox = "xlsx-diff-editor-backup"),
      (MW = 2));
  });
function FW(t) {
  if (t === void 0) return "undefined";
  if (
    t === null ||
    typeof t == "number" ||
    typeof t == "boolean" ||
    typeof t == "bigint"
  )
    return String(t);
  if (typeof t == "string") return JSON.stringify(t);
  try {
    return JSON.stringify(t) ?? String(t);
  } catch {
    return String(t);
  }
}
function LW() {
  let t = globalThis.performance;
  return typeof t?.now != "function" ? null : Number(t.now().toFixed(2));
}
function Xi(t, e, n = {}) {
  let r = new Date(),
    i = Object.entries({
      time: r.toISOString(),
      epochMs: r.getTime(),
      perfNowMs: LW(),
      ...n,
    }).map(([o, s]) => `${o}=${FW(s)}`);
  return `[xlsx-editor][${t}] ${e} ${i.join(" ")}`;
}
function qi(t, e, n = {}) {
  console.info(Xi(t, e, n));
}
function _i(t) {
  return t instanceof Error ? t.message : String(t);
}
function we(t) {
  return {
    cellEditCount: t.cellEdits.length,
    sheetEditCount: t.sheetEdits.length,
    viewEditCount: t.viewEdits?.length ?? 0,
    totalDirtyCellAlignmentKeys: (t.viewEdits ?? []).reduce(
      (e, n) => e + (n.dirtyCellAlignmentKeys?.length ?? 0),
      0,
    ),
    totalDirtyRowAlignmentKeys: (t.viewEdits ?? []).reduce(
      (e, n) => e + (n.dirtyRowAlignmentKeys?.length ?? 0),
      0,
    ),
    totalDirtyColumnAlignmentKeys: (t.viewEdits ?? []).reduce(
      (e, n) => e + (n.dirtyColumnAlignmentKeys?.length ?? 0),
      0,
    ),
  };
}
var ys = C(() => {
  "use strict";
});
function $W(t, e) {
  switch (t) {
    case "horizontal":
      return e === "general" ? void 0 : e;
    case "wrapText":
    case "shrinkToFit":
    case "justifyLastLine":
      return e === !1 ? void 0 : e;
    case "textRotation":
    case "indent":
    case "relativeIndent":
    case "readingOrder":
      return e === 0 ? void 0 : e;
    default:
      return e;
  }
}
function oh(t) {
  if (!t) return null;
  let e = {},
    n = e;
  for (let r of sh) {
    let i = $W(r, t[r]);
    i !== void 0 && (n[r] = i);
  }
  return Object.keys(e).length > 0 ? e : null;
}
function en(t) {
  return Object.fromEntries(
    Object.entries(t ?? {})
      .flatMap(([e, n]) => {
        let r = oh(n);
        return r ? [[e, r]] : [];
      })
      .sort(([e], [n]) => e.localeCompare(n)),
  );
}
function bn(t, e) {
  let n = oh(t),
    r = oh(e);
  return !n || !r ? n === r : sh.every((i) => n[i] === r[i]);
}
function Gn(t, e) {
  if (t === e) return !0;
  let n = t ?? {},
    r = e ?? {},
    i = new Set([...Object.keys(n), ...Object.keys(r)]);
  for (let o of i) if (!bn(n[o], r[o])) return !1;
  return !0;
}
function ah(...t) {
  let e = {},
    n = e;
  for (let r of t)
    if (r)
      for (let i of sh) {
        let o = r[i];
        o !== void 0 && (n[i] = o);
      }
  return Object.keys(e).length > 0 ? e : null;
}
function Eu(t, e) {
  return ah(t, e);
}
var sh,
  zi = C(() => {
    "use strict";
    sh = [
      "horizontal",
      "vertical",
      "textRotation",
      "wrapText",
      "shrinkToFit",
      "indent",
      "relativeIndent",
      "justifyLastLine",
      "readingOrder",
    ];
  });
async function UW(t, e, n) {
  if (t.scheme !== "file" || e.scheme !== "file")
    throw new Error("Cell editing is only supported for local files.");
  let { writeWorkbookEditsToDestination: r } = await Promise.resolve().then(
      () => (au(), Tm),
    ),
    i = await (0, _r.mkdtemp)(
      (0, Xt.join)((0, uh.tmpdir)(), "xlsx-diff-editor-save-"),
    );
  try {
    let o = tn.Uri.file((0, Xt.join)(i, (0, Xt.basename)(e.fsPath)));
    (await r(t, o, n),
      await tn.workspace.fs.createDirectory(
        tn.Uri.file((0, Xt.dirname)(e.fsPath)),
      ),
      await tn.workspace.fs.copy(o, e, { overwrite: !0 }));
  } finally {
    await (0, _r.rm)(i, { recursive: !0, force: !0 }).catch(() => {});
  }
}
function lh(t, e = {}) {
  qi("provider", t, e);
}
function OW(t) {
  return `${t.sheetName}:${t.rowNumber}:${t.columnNumber}`;
}
function cx(t, e) {
  return t.sheetName !== e.sheetName
    ? t.sheetName.localeCompare(e.sheetName)
    : t.rowNumber !== e.rowNumber
      ? t.rowNumber - e.rowNumber
      : t.columnNumber !== e.columnNumber
        ? t.columnNumber - e.columnNumber
        : t.value.localeCompare(e.value);
}
function dx(t, e) {
  return t.length !== e.length
    ? !1
    : t.every((n, r) => {
        let i = e[r];
        return (
          n.sheetName === i.sheetName &&
          n.rowNumber === i.rowNumber &&
          n.columnNumber === i.columnNumber &&
          n.value === i.value
        );
      });
}
function fx(t, e) {
  return t.length !== e.length
    ? !1
    : t.every((n, r) => {
        let i = e[r];
        return n.type !== i.type ||
          n.sheetKey !== i.sheetKey ||
          n.sheetName !== i.sheetName
          ? !1
          : (n.type === "addSheet" && i.type === "addSheet") ||
              (n.type === "deleteSheet" && i.type === "deleteSheet")
            ? n.targetIndex === i.targetIndex
            : n.type === "renameSheet" && i.type === "renameSheet"
              ? n.nextSheetName === i.nextSheetName
              : (n.type === "insertRow" && i.type === "insertRow") ||
                  (n.type === "deleteRow" && i.type === "deleteRow")
                ? n.rowNumber === i.rowNumber && n.count === i.count
                : (n.type === "insertColumn" && i.type === "insertColumn") ||
                    (n.type === "deleteColumn" && i.type === "deleteColumn")
                  ? n.columnNumber === i.columnNumber && n.count === i.count
                  : !0;
      });
}
function BW(t, e) {
  if (t.sheetKey !== e.sheetKey) return t.sheetKey.localeCompare(e.sheetKey);
  if (t.sheetName !== e.sheetName)
    return t.sheetName.localeCompare(e.sheetName);
  let n = t.freezePane?.columnCount ?? -1,
    r = e.freezePane?.columnCount ?? -1;
  if (n !== r) return n - r;
  let i = t.freezePane?.rowCount ?? -1,
    o = e.freezePane?.rowCount ?? -1;
  if (i !== o) return i - o;
  let s = Math.max(t.columnWidths?.length ?? 0, e.columnWidths?.length ?? 0);
  for (let p = 0; p < s; p += 1) {
    let g = t.columnWidths?.[p] ?? null,
      S = e.columnWidths?.[p] ?? null;
    if (g !== S) return (g ?? -1) - (S ?? -1);
  }
  let a = Object.keys(t.rowHeights ?? {}),
    l = Object.keys(e.rowHeights ?? {});
  if (a.length !== l.length) return a.length - l.length;
  for (let p of a.sort((g, S) => Number(g) - Number(S))) {
    let g = t.rowHeights?.[p] ?? null,
      S = e.rowHeights?.[p] ?? null;
    if (g !== S) return (g ?? -1) - (S ?? -1);
  }
  let u = Object.keys(t.cellAlignments ?? {}),
    c = Object.keys(e.cellAlignments ?? {});
  if (u.length !== c.length) return u.length - c.length;
  let d = Object.keys(t.rowAlignments ?? {}),
    f = Object.keys(e.rowAlignments ?? {});
  if (d.length !== f.length) return d.length - f.length;
  let m = Object.keys(t.columnAlignments ?? {}),
    h = Object.keys(e.columnAlignments ?? {});
  return m.length !== h.length ? m.length - h.length : 0;
}
function VW(t) {
  if (t !== void 0)
    return t === null
      ? null
      : { range: { ...t.range }, sort: t.sort ? { ...t.sort } : null };
}
function XW(t, e) {
  return t === e
    ? !0
    : t === void 0 || e === void 0 || t === null || e === null
      ? t === e
      : t.range.startRow === e.range.startRow &&
        t.range.endRow === e.range.endRow &&
        t.range.startColumn === e.range.startColumn &&
        t.range.endColumn === e.range.endColumn &&
        (t.sort?.columnNumber ?? null) === (e.sort?.columnNumber ?? null) &&
        (t.sort?.direction ?? null) === (e.sort?.direction ?? null);
}
function qW(t) {
  return {
    ...t,
    freezePane: t.freezePane ? { ...t.freezePane } : null,
    ...(t.dirtyCellAlignmentKeys
      ? { dirtyCellAlignmentKeys: [...t.dirtyCellAlignmentKeys] }
      : {}),
    ...(t.dirtyRowAlignmentKeys
      ? { dirtyRowAlignmentKeys: [...t.dirtyRowAlignmentKeys] }
      : {}),
    ...(t.dirtyColumnAlignmentKeys
      ? { dirtyColumnAlignmentKeys: [...t.dirtyColumnAlignmentKeys] }
      : {}),
    ...(t.autoFilter !== void 0 ? { autoFilter: VW(t.autoFilter) } : {}),
    ...(t.columnWidths
      ? { columnWidths: t.columnWidths.map((e) => e ?? null) }
      : {}),
    ...(t.rowHeights ? { rowHeights: { ...t.rowHeights } } : {}),
    ...(t.cellAlignments ? { cellAlignments: en(t.cellAlignments) } : {}),
    ...(t.rowAlignments ? { rowAlignments: en(t.rowAlignments) } : {}),
    ...(t.columnAlignments ? { columnAlignments: en(t.columnAlignments) } : {}),
  };
}
function mx(t, e) {
  return t.length !== e.length
    ? !1
    : t.every((n, r) => {
        let i = e[r];
        return n === i
          ? !0
          : n.sheetKey === i.sheetKey &&
              n.sheetName === i.sheetName &&
              (n.freezePane?.columnCount ?? null) ===
                (i.freezePane?.columnCount ?? null) &&
              (n.freezePane?.rowCount ?? null) ===
                (i.freezePane?.rowCount ?? null) &&
              XW(n.autoFilter, i.autoFilter) &&
              (n.columnWidths?.length ?? 0) === (i.columnWidths?.length ?? 0) &&
              (n.columnWidths ?? []).every(
                (o, s) => o === (i.columnWidths?.[s] ?? null),
              ) &&
              Object.keys(n.rowHeights ?? {}).length ===
                Object.keys(i.rowHeights ?? {}).length &&
              Object.entries(n.rowHeights ?? {}).every(
                ([o, s]) => s === (i.rowHeights?.[o] ?? null),
              ) &&
              Gn(n.cellAlignments, i.cellAlignments) &&
              Gn(n.rowAlignments, i.rowAlignments) &&
              Gn(n.columnAlignments, i.columnAlignments);
      });
}
var tn,
  _r,
  uh,
  Xt,
  Ki,
  hx = C(() => {
    "use strict";
    ((tn = M(require("vscode"), 1)),
      (_r = require("node:fs/promises")),
      (uh = require("node:os")),
      (Xt = require("node:path")));
    zi();
    ys();
    Ki = class {
      constructor(e, n) {
        this.uri = e;
        ((this.backupUri = n?.backupUri ?? null),
          (this.shouldMarkDirtyFromBackup = !!(n?.backupUri || n?.backupState)),
          (this.restoredFromBackup = this.shouldMarkDirtyFromBackup),
          n?.backupState && this.replacePendingState(n.backupState));
      }
      uri;
      pendingEdits = new Map();
      pendingViewEdits = [];
      pendingSheetEdits = [];
      backupUri;
      shouldMarkDirtyFromBackup;
      restoredFromBackup;
      historySourceUri = null;
      historySourceDirectory = null;
      savedState = { cellEdits: [], sheetEdits: [], viewEdits: [] };
      dispose() {
        this.releaseHistorySource();
      }
      releaseHistorySource() {
        let e = this.historySourceDirectory;
        ((this.historySourceDirectory = null),
          (this.historySourceUri = null),
          e && (0, _r.rm)(e, { recursive: !0, force: !0 }).catch(() => {}));
      }
      async pinHistorySource(e) {
        if (this.historySourceUri) return;
        let n = this.getReadUri(),
          r = await (0, _r.mkdtemp)(
            (0, Xt.join)((0, uh.tmpdir)(), "xlsx-diff-editor-history-"),
          ),
          i = tn.Uri.file(
            (0, Xt.join)(r, `source${(0, Xt.extname)(this.uri.fsPath)}`),
          );
        try {
          (e
            ? await tn.workspace.fs.writeFile(i, e)
            : await tn.workspace.fs.copy(n, i),
            (this.historySourceDirectory = r),
            (this.historySourceUri = i));
        } catch (o) {
          throw (await (0, _r.rm)(r, { recursive: !0, force: !0 }), o);
        }
      }
      async restoreHistorySource(e) {
        await this.pinHistorySource(e);
      }
      async getBackupSourceBytes() {
        return this.historySourceUri || this.backupUri
          ? tn.workspace.fs.readFile(this.getReadUri())
          : void 0;
      }
      getReadUri() {
        return this.historySourceUri ?? this.backupUri ?? this.uri;
      }
      hasPendingEdits() {
        return (
          !dx(this.getPendingEdits(), this.savedState.cellEdits) ||
          this.hasPendingWorkbookEdits()
        );
      }
      hasPendingWorkbookEdits() {
        return (
          this.restoredFromBackup ||
          !fx(this.pendingSheetEdits, this.savedState.sheetEdits) ||
          !mx(this.pendingViewEdits, this.savedState.viewEdits ?? [])
        );
      }
      consumeInitialDirtyState() {
        return this.shouldMarkDirtyFromBackup
          ? ((this.shouldMarkDirtyFromBackup = !1), !0)
          : !1;
      }
      getPendingEdits() {
        return [...this.pendingEdits.values()].map((e) => ({ ...e })).sort(cx);
      }
      getPendingState() {
        return {
          cellEdits: this.getPendingEdits(),
          sheetEdits: this.pendingSheetEdits.map((e) => ({ ...e })),
          viewEdits: this.pendingViewEdits.map(qW),
        };
      }
      replacePendingState(e) {
        let n = [...e.cellEdits].sort(cx),
          r = [...e.sheetEdits],
          i = [...(e.viewEdits ?? [])].sort(BW);
        if (
          dx(this.getPendingEdits(), n) &&
          fx(this.pendingSheetEdits, r) &&
          mx(this.pendingViewEdits, i)
        )
          return !1;
        this.pendingEdits.clear();
        for (let o of n) this.pendingEdits.set(OW(o), o);
        return ((this.pendingSheetEdits = r), (this.pendingViewEdits = i), !0);
      }
      getSavedState() {
        return structuredClone(this.savedState);
      }
      markSaved(e = this.getPendingState()) {
        ((this.savedState = structuredClone(e)),
          (this.backupUri = null),
          (this.restoredFromBackup = !1),
          (this.shouldMarkDirtyFromBackup = !1));
      }
      markReverted() {
        (this.pendingEdits.clear(),
          (this.pendingSheetEdits = []),
          (this.pendingViewEdits = []),
          (this.savedState = { cellEdits: [], sheetEdits: [], viewEdits: [] }),
          (this.backupUri = null),
          (this.restoredFromBackup = !1),
          (this.shouldMarkDirtyFromBackup = !1),
          this.releaseHistorySource());
      }
      async saveTo(e, n) {
        if (isExcelWorkbookPath(this.uri.path))
          assertSameExcelExtension(this.uri.path, e.path);
        if (
          !n &&
          e.toString() === this.uri.toString() &&
          !this.hasPendingEdits()
        )
          return;
        let r = structuredClone(n ?? this.getPendingState()),
          i = performance.now();
        e.toString() === this.uri.toString() && (await this.pinHistorySource());
        let o = this.getReadUri();
        lh("document:saveTo:start", {
          sourcePath: o.fsPath,
          destinationPath: e.fsPath,
          sourceScheme: o.scheme,
          destinationScheme: e.scheme,
          usingBackupSource: this.backupUri !== null,
          samePath: o.fsPath === e.fsPath,
          ...we(r),
        });
        try {
          (await UW(o, e, r),
            lh("document:saveTo:done", {
              durationMs: Number((performance.now() - i).toFixed(2)),
              sourcePath: o.fsPath,
              destinationPath: e.fsPath,
              samePath: o.fsPath === e.fsPath,
              ...we(r),
            }));
        } catch (s) {
          throw (
            lh("document:saveTo:error", {
              durationMs: Number((performance.now() - i).toFixed(2)),
              sourcePath: o.fsPath,
              destinationPath: e.fsPath,
              samePath: o.fsPath === e.fsPath,
              errorMessage: _i(s),
              ...we(r),
            }),
            s
          );
        }
      }
    };
  });
function px(t) {
  return _W.has(t);
}
var _W,
  gx = C(() => {
    "use strict";
    _W = new Set([
      "addSheet",
      "deleteSheet",
      "renameSheet",
      "promptRowHeight",
      "setRowHeight",
      "setAlignment",
      "setFilterState",
      "toggleViewLock",
      "saveComment",
      "deleteComment",
    ]);
  });
function ch(t, e, n) {
  return !!(
    t &&
    e >= t.startRow &&
    e <= t.endRow &&
    n >= t.startColumn &&
    n <= t.endColumn
  );
}
var bx = C(() => {
  "use strict";
});
function zW(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function KW(t, e, { global: n = !1 } = {}) {
  let r = e.isRegexp ? t.trim() : zW(t.trim()),
    i = e.wholeWord ? `\\b(?:${r})\\b` : r,
    o = `${n ? "g" : ""}${e.matchCase ? "" : "i"}`;
  return new RegExp(i, o);
}
function HW(t, e) {
  return t.find((n) => n.key === e.activeSheetKey) ?? t[0];
}
function jW(t, e) {
  return t === "selection" && e ? "selection" : "sheet";
}
function YW(t, e) {
  let n = new Map(
    Object.values(t.cells).map((r) => [
      r.key,
      {
        rowNumber: r.rowNumber,
        columnNumber: r.columnNumber,
        value: r.displayValue,
        formula: r.formula ?? null,
        match: {
          sheetKey: t.key,
          rowNumber: r.rowNumber,
          columnNumber: r.columnNumber,
        },
      },
    ]),
  );
  for (let r of e ?? [])
    n.set(Z(r.rowNumber, r.columnNumber), {
      rowNumber: r.rowNumber,
      columnNumber: r.columnNumber,
      value: r.value,
      formula: null,
      match: {
        sheetKey: t.key,
        rowNumber: r.rowNumber,
        columnNumber: r.columnNumber,
      },
    });
  return [...n.values()];
}
function GW(t) {
  return {
    key: t.key,
    rowCount: t.sheet.rowCount,
    columnCount: t.sheet.columnCount,
    cells: t.sheet.cells,
  };
}
function JW(t, e) {
  return (e ?? [])
    .filter((n) => n.sheetName === t.sheet.name)
    .map((n) => ({
      rowNumber: n.rowNumber,
      columnNumber: n.columnNumber,
      value: n.value,
    }));
}
function dh(t, e) {
  return t.rowNumber !== e.rowNumber
    ? t.rowNumber - e.rowNumber
    : t.columnNumber - e.columnNumber;
}
function ZW(t, e, n, r) {
  return e &&
    e.rowNumber >= 1 &&
    e.rowNumber <= t.rowCount &&
    e.columnNumber >= 1 &&
    e.columnNumber <= t.columnCount &&
    (n !== "selection" || ch(r ?? null, e.rowNumber, e.columnNumber))
    ? { rowNumber: e.rowNumber, columnNumber: e.columnNumber }
    : n === "selection" && r
      ? { rowNumber: r.startRow, columnNumber: r.startColumn - 1 }
      : { rowNumber: 1, columnNumber: 0 };
}
function wx(t, e, n, r = {}) {
  let i = e.trim();
  if (!i) return null;
  let o = KW(i, n),
    s = jW(r.scope, !!r.selectionRange),
    a = r.includeFormulaMatches !== !1,
    l = [],
    u = [];
  for (let d of YW(t, r.pendingEdits))
    if (
      !(
        s === "selection" &&
        !ch(r.selectionRange ?? null, d.rowNumber, d.columnNumber)
      ) &&
      !(r.editableOnly && d.formula)
    ) {
      if (o.test(d.value)) {
        l.push(d);
        continue;
      }
      a && o.test(d.formula ?? "") && u.push(d);
    }
  let c = l.length > 0 ? l : u;
  return c.length === 0
    ? null
    : (c.sort((d, f) => dh(d, f)), { effectiveScope: s, matches: c });
}
function QW(t, e, n, r, i, o = {}) {
  let s = wx(t, n, i, o);
  if (!s) return null;
  let { effectiveScope: a, matches: l } = s,
    u = ZW(t, e, a, o.selectionRange);
  if (r === "prev") {
    for (let c = l.length - 1; c >= 0; c -= 1)
      if (dh(l[c], u) < 0) return l[c].match;
    return l[l.length - 1].match;
  }
  return l.find((c) => dh(c, u) > 0)?.match ?? l[0].match;
}
function eF(t, e, n, r = {}) {
  let i = wx(t, n.query, n.options, {
    ...r,
    scope: n.scope,
    selectionRange: n.selectionRange,
  });
  if (!i) return { status: "no-match" };
  let o = QW(t, e, n.query, n.direction, n.options, {
    ...r,
    scope: n.scope,
    selectionRange: n.selectionRange,
  });
  if (!o) return { status: "no-match" };
  let s = i.matches.findIndex(
    (a) =>
      a.match.sheetKey === o.sheetKey &&
      a.match.rowNumber === o.rowNumber &&
      a.match.columnNumber === o.columnNumber,
  );
  return {
    status: "matched",
    match: o,
    matchCount: i.matches.length,
    matchIndex: s >= 0 ? s + 1 : void 0,
  };
}
function Sx(t, e, n, r = {}) {
  try {
    let i = HW(t, e);
    return i
      ? eF(GW(i), e.selectedCell, n, { pendingEdits: JW(i, r.pendingEdits) })
      : { status: "no-match" };
  } catch {
    return { status: "invalid-pattern" };
  }
}
function yx(t, e, n) {
  let r = n.trim();
  if (!r) return null;
  let i = r.lastIndexOf("!"),
    o = i > 0 ? r.slice(0, i).trim() : null,
    s = i > 0 ? r.slice(i + 1).trim() : r,
    a = /^([A-Za-z]+)(\d+)$/.exec(s);
  if (!a) return null;
  let l = jn(a[1]),
    u = Number(a[2]);
  if (!l || u < 1) return null;
  let c = o
    ? t.find(
        (d) =>
          d.sheet.name === o ||
          d.sheet.name.toLocaleLowerCase() === o.toLocaleLowerCase(),
      )
    : (t.find((d) => d.key === e) ?? t[0]);
  return !c || u > c.sheet.rowCount || l > c.sheet.columnCount
    ? null
    : { sheetKey: c.key, rowNumber: u, columnNumber: l };
}
function vx(t, e, n, r) {
  let i = t.trim();
  if (!i) return n.sheetNameEmpty;
  if (i.length > 31) return n.sheetNameTooLong;
  if (/[\\/:?*\[\]]/.test(i)) return n.sheetNameInvalidChars;
  if (
    e.some(
      (o) =>
        o.key !== r &&
        o.sheet.name.toLocaleLowerCase() === i.toLocaleLowerCase(),
    )
  )
    return n.sheetNameDuplicate;
}
function kx(t, e) {
  let n = new Set(t.map((i) => i.sheet.name)),
    r = 1;
  for (; n.has(`${e}${r}`);) r += 1;
  return `${e}${r}`;
}
function Cx(t, e) {
  if (t.length === 0) return 0;
  let n = t.findIndex((r) => r.key === e);
  return n >= 0 ? n + 1 : t.length;
}
var xx = C(() => {
  "use strict";
  Ue();
  bx();
});
function Rx(t) {
  return !!(t && (t.columnCount > 0 || t.rowCount > 0));
}
var Ex = C(() => {
  "use strict";
});
function tF() {
  return ((Px ??= Ax.window.createOutputChannel("XLSX Diff Diagnostics")), Px);
}
function Nx(t, e, n = {}) {
  Ti() && tF().appendLine(Xi(t, e, n));
}
var Ax,
  Px,
  Dx = C(() => {
    "use strict";
    Ax = M(require("vscode"), 1);
    os();
    ys();
    Px = null;
  });
function Pu(t) {
  let e = new Set(t),
    n = 1;
  for (; e.has(`field_${n}`);) n++;
  return `field_${n}`;
}
var fh = C(() => {
  "use strict";
});
function Au(t) {
  let e = (t ?? []).map((n) => n ?? null);
  for (; e.length > 0 && e[e.length - 1] === null;) e.pop();
  return e;
}
function nF(t) {
  return { ...(t ?? {}) };
}
function vs(t) {
  return (
    t.type === "insertRow" ||
    t.type === "deleteRow" ||
    t.type === "insertColumn" ||
    t.type === "deleteColumn"
  );
}
function mh(t, e, n, r) {
  return `pending:${t}:${e}:${n}:${r}`;
}
function Hi(t, e, n) {
  if (n.type === "insertRow")
    return { rowNumber: t >= n.rowNumber ? t + n.count : t, columnNumber: e };
  if (n.type === "deleteRow") {
    let i = n.rowNumber + n.count - 1;
    return t >= n.rowNumber && t <= i
      ? null
      : { rowNumber: t > i ? t - n.count : t, columnNumber: e };
  }
  if (n.type === "insertColumn")
    return {
      rowNumber: t,
      columnNumber: e >= n.columnNumber ? e + n.count : e,
    };
  let r = n.columnNumber + n.count - 1;
  return e >= n.columnNumber && e <= r
    ? null
    : { rowNumber: t, columnNumber: e > r ? e - n.count : e };
}
function rF(t, e) {
  if (e.type !== "insertColumn" && e.type !== "deleteColumn") return Au(t);
  let n = Au(t);
  return e.type === "insertColumn"
    ? (n.splice(
        e.columnNumber - 1,
        0,
        ...Array.from({ length: e.count }, () => null),
      ),
      Au(n))
    : (n.splice(e.columnNumber - 1, e.count), Au(n));
}
function iF(t, e) {
  return e.type !== "insertRow" && e.type !== "deleteRow"
    ? nF(t)
    : Object.fromEntries(
        Object.entries(t ?? {}).flatMap(([r, i]) => {
          let o = Number(r);
          if (!Number.isInteger(o) || o < 1) return [];
          if (e.type === "insertRow")
            return [[String(o >= e.rowNumber ? o + e.count : o), i]];
          let s = e.rowNumber + e.count - 1;
          return o >= e.rowNumber && o <= s
            ? []
            : [[String(o > s ? o - e.count : o), i]];
        }),
      );
}
function oF(t, e) {
  return Object.fromEntries(
    Object.entries(t ?? {})
      .flatMap(([n, r]) => {
        let [i, o] = n.split(":"),
          s = Number(i),
          a = Number(o);
        if (!Number.isInteger(s) || !Number.isInteger(a)) return [];
        let l = Hi(s, a, e);
        return l ? [[Z(l.rowNumber, l.columnNumber), r]] : [];
      })
      .sort(([n], [r]) => n.localeCompare(r)),
  );
}
function Tx(t, e, n) {
  let r = n === "row";
  return (r && e.type !== "insertRow" && e.type !== "deleteRow") ||
    (!r && e.type !== "insertColumn" && e.type !== "deleteColumn")
    ? en(t)
    : Object.fromEntries(
        Object.entries(t ?? {})
          .flatMap(([i, o]) => {
            let s = Number(i);
            if (!Number.isInteger(s) || s < 1) return [];
            if (r) {
              let l = Hi(s, 1, e);
              return l ? [[String(l.rowNumber), o]] : [];
            }
            let a = Hi(1, s, e);
            return a ? [[String(a.columnNumber), o]] : [];
          })
          .sort(([i], [o]) => Number(i) - Number(o)),
      );
}
function sF(t, e) {
  return Tx(t, e, "row");
}
function aF(t, e) {
  return Tx(t, e, "column");
}
function Nu(t, e, n, r, i) {
  if (i === "insert")
    return n <= t
      ? { start: t + r, end: e + r }
      : n <= e
        ? { start: t, end: e + r }
        : { start: t, end: e };
  let o = n + r - 1;
  if (o < t) return { start: t - r, end: e - r };
  if (n > e) return { start: t, end: e };
  let s = Math.max(0, Math.min(o, t - 1) - n + 1),
    a = Math.max(0, Math.min(o, e) - Math.max(n, t) + 1),
    l = t - s,
    u = e - s - a;
  return l <= u ? { start: l, end: u } : null;
}
function lF(t, e) {
  if (!t) return null;
  let n =
    e.type === "insertRow"
      ? Nu(t.range.startRow, t.range.endRow, e.rowNumber, e.count, "insert")
      : e.type === "deleteRow"
        ? Nu(t.range.startRow, t.range.endRow, e.rowNumber, e.count, "delete")
        : { start: t.range.startRow, end: t.range.endRow };
  if (!n) return null;
  let r =
    e.type === "insertColumn"
      ? Nu(
          t.range.startColumn,
          t.range.endColumn,
          e.columnNumber,
          e.count,
          "insert",
        )
      : e.type === "deleteColumn"
        ? Nu(
            t.range.startColumn,
            t.range.endColumn,
            e.columnNumber,
            e.count,
            "delete",
          )
        : { start: t.range.startColumn, end: t.range.endColumn };
  if (!r) return null;
  let i = t.sort
    ? (() => {
        if (e.type !== "insertColumn" && e.type !== "deleteColumn")
          return { ...t.sort };
        let o = Hi(1, t.sort.columnNumber, e);
        return o ? { ...t.sort, columnNumber: o.columnNumber } : null;
      })()
    : null;
  return {
    range: {
      startRow: n.start,
      endRow: n.end,
      startColumn: r.start,
      endColumn: r.end,
    },
    sort: i,
  };
}
function ks(t, e) {
  return t.flatMap((n) => {
    if (n.sheetName !== e.sheetName) return [n];
    let r = Hi(n.rowNumber, n.columnNumber, e);
    return r
      ? [{ ...n, rowNumber: r.rowNumber, columnNumber: r.columnNumber }]
      : [];
  });
}
function zr(t, e) {
  if (t.name !== e.sheetName) return t;
  let n = Math.max(0, e.count);
  if (n === 0) return t;
  let r = t.columnHeaders ? [...t.columnHeaders] : void 0;
  if (r && e.type === "insertColumn")
    for (let a = 0; a < n; a++) {
      let l = Pu(r.map((u) => u.key));
      r.splice(e.columnNumber - 1 + a, 0, { key: l, label: l });
    }
  else r && e.type === "deleteColumn" && r.splice(e.columnNumber - 1, n);
  let i = Object.fromEntries(
      Object.values(t.cells)
        .flatMap((a) => {
          let l = Hi(a.rowNumber, a.columnNumber, e);
          if (!l) return [];
          let u = {
            ...a,
            key: Z(l.rowNumber, l.columnNumber),
            rowNumber: l.rowNumber,
            columnNumber: l.columnNumber,
            address: he(l.rowNumber, l.columnNumber),
          };
          return [[u.key, u]];
        })
        .sort((a, l) => a[0].localeCompare(l[0])),
    ),
    o =
      e.type === "insertRow"
        ? t.rowCount + n
        : e.type === "deleteRow"
          ? Math.max(0, t.rowCount - n)
          : t.rowCount,
    s =
      e.type === "insertColumn"
        ? t.columnCount + n
        : e.type === "deleteColumn"
          ? Math.max(0, t.columnCount - n)
          : t.columnCount;
  return {
    ...t,
    rowCount: o,
    columnCount: s,
    ...(r ? { columnHeaders: r } : {}),
    columnWidths: rF(t.columnWidths, e),
    rowHeights: iF(t.rowHeights, e),
    cellAlignments: oF(t.cellAlignments, e),
    rowAlignments: sF(t.rowAlignments, e),
    columnAlignments: aF(t.columnAlignments, e),
    autoFilter: lF(t.autoFilter ?? null, e),
    cells: i,
    signature: mh(t.name, o, s, Object.keys(i).length),
  };
}
var hh = C(() => {
  "use strict";
  fh();
  Ue();
  zi();
});
function Mu(t) {
  return { ...t };
}
function Wu(t) {
  return { ...t };
}
function Kr(t) {
  let e = (t ?? []).map((n) => n ?? null);
  for (; e.length > 0 && e[e.length - 1] === null;) e.pop();
  return e;
}
function Cs(t) {
  return { ...(t ?? {}) };
}
function Du(t) {
  return en(t);
}
function Tu(t) {
  return en(t);
}
function Iu(t) {
  return en(t);
}
function ph(t) {
  return { ...(t ?? {}) };
}
function Ix(t) {
  let e = Kr(t);
  for (; e.length > 0 && e[e.length - 1] === null;) e.pop();
  return e;
}
function Wx(t, e) {
  let n = Ix(t),
    r = Ix(e);
  return n.length !== r.length ? !1 : n.every((i, o) => i === r[o]);
}
function Mx(t) {
  return Object.fromEntries(
    Object.entries(t ?? {})
      .filter(([, e]) => e !== null)
      .sort(([e], [n]) => Number(e) - Number(n)),
  );
}
function Fx(t, e) {
  let n = Mx(t),
    r = Mx(e),
    i = Object.keys(n),
    o = Object.keys(r);
  return i.length !== o.length ? !1 : i.every((s) => n[s] === r[s]);
}
function Lx(t, e) {
  return Gn(t, e);
}
function $x(t, e) {
  return Gn(t, e);
}
function Ux(t, e) {
  return Gn(t, e);
}
function Ox(t, e, n) {
  let r = Kr(t);
  for (; r.length < e;) r.push(null);
  return ((r[e - 1] = n), Kr(r));
}
function Bx(t, e, n) {
  let r = Cs(t);
  return n === null ? (delete r[String(e)], r) : ((r[String(e)] = n), r);
}
function Vx(t, e, n, r) {
  if (e === "cell" || e === "range") {
    let o = null;
    for (let s = n.startRow; s <= n.endRow; s += 1)
      for (let a = n.startColumn; a <= n.endColumn; a += 1) {
        let l = Z(s, a),
          u = t.cellAlignments?.[l],
          c = Eu(u, r);
        bn(u, c) ||
          ((o ??= ph(t.cellAlignments)), c ? (o[l] = c) : delete o[l]);
      }
    return o ? { ...t, cellAlignments: o } : t;
  }
  if (e === "row") {
    let o = null;
    for (let s = n.startRow; s <= n.endRow; s += 1) {
      let a = String(s),
        l = t.rowAlignments?.[a],
        u = Eu(l, r);
      bn(l, u) || ((o ??= ph(t.rowAlignments)), u ? (o[a] = u) : delete o[a]);
    }
    return o ? { ...t, rowAlignments: o } : t;
  }
  let i = null;
  for (let o = n.startColumn; o <= n.endColumn; o += 1) {
    let s = String(o),
      a = t.columnAlignments?.[s],
      l = Eu(a, r);
    bn(a, l) || ((i ??= ph(t.columnAlignments)), l ? (i[s] = l) : delete i[s]);
  }
  return i ? { ...t, columnAlignments: i } : t;
}
function uF(t) {
  return {
    ...t,
    freezePane: t.freezePane ? { ...t.freezePane } : null,
    ...(t.dirtyCellAlignmentKeys
      ? { dirtyCellAlignmentKeys: [...t.dirtyCellAlignmentKeys] }
      : {}),
    ...(t.dirtyRowAlignmentKeys
      ? { dirtyRowAlignmentKeys: [...t.dirtyRowAlignmentKeys] }
      : {}),
    ...(t.dirtyColumnAlignmentKeys
      ? { dirtyColumnAlignmentKeys: [...t.dirtyColumnAlignmentKeys] }
      : {}),
    ...(t.autoFilter !== void 0 ? { autoFilter: wn(t.autoFilter) } : {}),
    ...(t.columnWidths ? { columnWidths: Kr(t.columnWidths) } : {}),
    ...(t.rowHeights ? { rowHeights: Cs(t.rowHeights) } : {}),
    ...(t.cellAlignments ? { cellAlignments: Du(t.cellAlignments) } : {}),
    ...(t.rowAlignments ? { rowAlignments: Tu(t.rowAlignments) } : {}),
    ...(t.columnAlignments ? { columnAlignments: Iu(t.columnAlignments) } : {}),
  };
}
function Xx(t) {
  return {
    ...t,
    freezePane: t.freezePane ? { ...t.freezePane } : null,
    ...(t.dirtyCellAlignmentKeys
      ? { dirtyCellAlignmentKeys: [...t.dirtyCellAlignmentKeys] }
      : {}),
    ...(t.dirtyRowAlignmentKeys
      ? { dirtyRowAlignmentKeys: [...t.dirtyRowAlignmentKeys] }
      : {}),
    ...(t.dirtyColumnAlignmentKeys
      ? { dirtyColumnAlignmentKeys: [...t.dirtyColumnAlignmentKeys] }
      : {}),
    ...(t.autoFilter !== void 0 ? { autoFilter: wn(t.autoFilter) } : {}),
    ...(t.columnWidths ? { columnWidths: t.columnWidths } : {}),
    ...(t.rowHeights ? { rowHeights: t.rowHeights } : {}),
    ...(t.cellAlignments ? { cellAlignments: t.cellAlignments } : {}),
    ...(t.rowAlignments ? { rowAlignments: t.rowAlignments } : {}),
    ...(t.columnAlignments ? { columnAlignments: t.columnAlignments } : {}),
  };
}
function qx(t) {
  return {
    ...t,
    mergedRanges: [...t.mergedRanges],
    columnWidths: Kr(t.columnWidths),
    rowHeights: Cs(t.rowHeights),
    cellAlignments: Du(t.cellAlignments),
    rowAlignments: Tu(t.rowAlignments),
    columnAlignments: Iu(t.columnAlignments),
    freezePane: t.freezePane ? { ...t.freezePane } : null,
    autoFilter: wn(t.autoFilter),
    cells: { ...t.cells },
  };
}
function cF(t) {
  return {
    ...t,
    mergedRanges: [...t.mergedRanges],
    columnWidths: t.columnWidths,
    rowHeights: t.rowHeights,
    cellAlignments: t.cellAlignments,
    rowAlignments: t.rowAlignments,
    columnAlignments: t.columnAlignments,
    freezePane: t.freezePane ? { ...t.freezePane } : null,
    autoFilter: wn(t.autoFilter),
    cells: t.cells,
  };
}
function gh(t, e) {
  return t <= 0 && e <= 0
    ? null
    : {
        columnCount: t,
        rowCount: e,
        topLeftCell: he(e + 1, t + 1),
        activePane:
          e > 0 && t > 0 ? "bottomRight" : e > 0 ? "bottomLeft" : "topRight",
      };
}
function bh(t, e) {
  return (
    (t?.columnCount ?? 0) === (e?.columnCount ?? 0) &&
    (t?.rowCount ?? 0) === (e?.rowCount ?? 0)
  );
}
function wn(t) {
  if (t !== void 0)
    return t === null
      ? null
      : { range: { ...t.range }, sort: t.sort ? { ...t.sort } : null };
}
function wh(t, e) {
  return t === e
    ? !0
    : !t || !e
      ? t === e
      : t.range.startRow === e.range.startRow &&
        t.range.endRow === e.range.endRow &&
        t.range.startColumn === e.range.startColumn &&
        t.range.endColumn === e.range.endColumn &&
        (t.sort?.columnNumber ?? null) === (e.sort?.columnNumber ?? null) &&
        (t.sort?.direction ?? null) === (e.sort?.direction ?? null);
}
function dF(t) {
  return { key: t.key, index: t.index, sheet: qx(t.sheet) };
}
function fF(t) {
  return { key: t.key, index: t.index, sheet: cF(t.sheet) };
}
function _x(t) {
  return { ...t, selectedCell: t.selectedCell ? { ...t.selectedCell } : null };
}
function xs(t) {
  return t.map((e, n) => ({ ...e, index: n }));
}
function Sh(t) {
  return t.sheets.map((e, n) => ({
    key: `sheet:${n}`,
    index: n,
    sheet: qx(e),
  }));
}
function mF(t, e) {
  let n = Math.max(t.rowCount, e.rowNumber),
    r = Math.max(t.columnCount, e.columnNumber);
  return n === t.rowCount && r === t.columnCount
    ? t
    : {
        ...t,
        rowCount: n,
        columnCount: r,
        signature: mh(t.name, n, r, Object.keys(t.cells).length),
      };
}
function Fu(t, e, n = []) {
  let r = new Map(e.map((i) => [i.sheet.name, i.sheet]));
  for (let i of n) {
    let o = r.get(i.sheetName);
    o && r.set(i.sheetName, mF(o, i));
  }
  return { ...t, sheets: e.map((i) => r.get(i.sheet.name) ?? i.sheet) };
}
function Lu(t, e) {
  let n = Sh(t),
    r = e.cellEdits.map(Mu),
    i = e.sheetEdits.map(Wu),
    o = (e.viewEdits ?? []).map(uF);
  for (let a of i) {
    if (a.type === "addSheet") {
      let l = {
        key: a.sheetKey,
        index: a.targetIndex,
        sheet: {
          name: a.sheetName,
          rowCount: 200,
          columnCount: 26,
          visibility: "visible",
          mergedRanges: [],
          columnWidths: [],
          rowHeights: {},
          cellAlignments: {},
          rowAlignments: {},
          columnAlignments: {},
          cells: {},
          freezePane: null,
          autoFilter: null,
          signature: `pending:${a.sheetKey}:${a.sheetName}`,
        },
      };
      n = xs([...n.slice(0, a.targetIndex), l, ...n.slice(a.targetIndex)]);
      continue;
    }
    if (a.type === "deleteSheet") {
      n = xs(
        n.filter((l) => l.key !== a.sheetKey && l.sheet.name !== a.sheetName),
      );
      continue;
    }
    a.type === "renameSheet" &&
      (n = n.map((l) =>
        l.key === a.sheetKey
          ? {
              ...l,
              sheet: {
                ...l.sheet,
                name: a.nextSheetName,
                signature: `pending:${a.sheetKey}:${a.nextSheetName}`,
              },
            }
          : l,
      ));
  }
  for (let a of i)
    vs(a) &&
      (n = n.map((l) =>
        l.key === a.sheetKey ? { ...l, sheet: zr(l.sheet, a) } : l,
      ));
  for (let a of o)
    n = n.map((l) =>
      l.key === a.sheetKey
        ? {
            ...l,
            sheet: {
              ...l.sheet,
              columnWidths: a.columnWidths
                ? Kr(a.columnWidths)
                : Kr(l.sheet.columnWidths),
              rowHeights: a.rowHeights
                ? Cs(a.rowHeights)
                : Cs(l.sheet.rowHeights),
              cellAlignments: a.cellAlignments
                ? Du(a.cellAlignments)
                : Du(l.sheet.cellAlignments),
              rowAlignments: a.rowAlignments
                ? Tu(a.rowAlignments)
                : Tu(l.sheet.rowAlignments),
              columnAlignments: a.columnAlignments
                ? Iu(a.columnAlignments)
                : Iu(l.sheet.columnAlignments),
              freezePane: a.freezePane
                ? gh(a.freezePane.columnCount, a.freezePane.rowCount)
                : null,
              autoFilter:
                a.autoFilter !== void 0
                  ? wn(a.autoFilter)
                  : wn(l.sheet.autoFilter),
            },
          }
        : l,
    );
  let s =
    n.reduce((a, l) => {
      let u = /^sheet:new:(\d+)$/.exec(l.key);
      return u ? Math.max(a, Number(u[1])) : a;
    }, 0) + 1;
  return {
    sheetEntries: n,
    pendingCellEdits: r,
    pendingSheetEdits: i,
    pendingViewEdits: o,
    nextNewSheetId: s,
  };
}
function zx(t = [], e = [], n = []) {
  return { cellEdits: t.map(Mu), sheetEdits: e.map(Wu), viewEdits: n };
}
function Kx(t, e, n, r, i) {
  return {
    state: _x(t),
    sheetEntries: e.map(fF),
    pendingCellEdits: n.map(Mu),
    pendingSheetEdits: r.map(Wu),
    pendingViewEdits: i.map(Xx),
  };
}
function Hx(t) {
  return {
    state: _x(t.state),
    sheetEntries: xs(t.sheetEntries.map(dF)),
    pendingCellEdits: t.pendingCellEdits.map(Mu),
    pendingSheetEdits: t.pendingSheetEdits.map(Wu),
    pendingViewEdits: t.pendingViewEdits.map(Xx),
  };
}
function Rs(t, e) {
  return t.map((n) => ({
    sheetKey: e.find((r) => r.sheet.name === n.sheetName)?.key ?? n.sheetName,
    rowNumber: n.rowNumber,
    columnNumber: n.columnNumber,
    value: n.value,
  }));
}
var jx = C(() => {
  "use strict";
  gt();
  Ue();
  zi();
  hh();
});
var $u = C(() => {
  "use strict";
  jx();
  hh();
});
function Uu(t, e) {
  if (!t) return [];
  let n = Math.max(0, e?.rowCount ?? 0),
    r = Math.max(0, e?.columnCount ?? 0),
    i = [{ ...t }],
    o = n > 0 && t.startRow > 1,
    s = r > 0 && t.startColumn > 1;
  return (
    o &&
      i.push({
        startRow: 1,
        endRow: n,
        startColumn: t.startColumn,
        endColumn: t.endColumn,
      }),
    s &&
      i.push({
        startRow: t.startRow,
        endRow: t.endRow,
        startColumn: 1,
        endColumn: r,
      }),
    o && s && i.push({ startRow: 1, endRow: n, startColumn: 1, endColumn: r }),
    i
  );
}
var yh = C(() => {
  "use strict";
});
function Yx(t, e, n) {
  if (e === "cell" || e === "range") {
    let i = [];
    for (let o = n.startRow; o <= n.endRow; o += 1)
      for (let s = n.startColumn; s <= n.endColumn; s += 1) i.push(Z(o, s));
    return { sheetKey: t, cellAlignmentKeys: i };
  }
  if (e === "row") {
    let i = [];
    for (let o = n.startRow; o <= n.endRow; o += 1) i.push(String(o));
    return { sheetKey: t, rowAlignmentKeys: i };
  }
  let r = [];
  for (let i = n.startColumn; i <= n.endColumn; i += 1) r.push(String(i));
  return { sheetKey: t, columnAlignmentKeys: r };
}
function vh(t, e) {
  let n = {};
  for (let r of e) {
    let i = t?.[r];
    i !== void 0 && (n[r] = i);
  }
  return n;
}
function hF(t, e) {
  return !!(
    t &&
    t.activeSheet.key === e.activeSheet.key &&
    t.activeSheet.rowCount === e.activeSheet.rowCount &&
    t.activeSheet.columnCount === e.activeSheet.columnCount
  );
}
function Gx(t) {
  return t.rowCount <= 0 || t.columnCount <= 0
    ? null
    : {
        startRow: 1,
        endRow: t.rowCount,
        startColumn: 1,
        endColumn: t.columnCount,
      };
}
function pF(t, e) {
  return t.rowCount <= 0 || t.columnCount <= 0
    ? null
    : e
      ? {
          startRow: Math.max(1, Math.min(e.startRow, t.rowCount)),
          endRow: Math.max(1, Math.min(e.endRow, t.rowCount)),
          startColumn: Math.max(1, Math.min(e.startColumn, t.columnCount)),
          endColumn: Math.max(1, Math.min(e.endColumn, t.columnCount)),
        }
      : Gx(t);
}
function gF(t, e) {
  if (!e) return { cells: {}, cellAlignments: {} };
  let n = {},
    r = {};
  for (let i of Uu(e, t.freezePane))
    for (let o = i.startRow; o <= i.endRow; o += 1) {
      let s = t.rowAlignments?.[String(o)] ?? null;
      for (let a = i.startColumn; a <= i.endColumn; a += 1) {
        let l = Z(o, a),
          u = t.cells[l];
        u && (n[l] = u);
        let c = t.cellAlignments?.[l];
        c &&
          !bn(c, ah(t.columnAlignments?.[String(a)] ?? null, s)) &&
          (r[l] = c);
      }
    }
  return { cells: n, cellAlignments: r };
}
function Jx(t, e) {
  let n = t.activeSheet,
    r = e.mode === "full",
    i = pF(n, r ? Gx(n) : e.range),
    o = r
      ? { cells: n.cells, cellAlignments: n.cellAlignments ?? {} }
      : gF(n, i);
  return {
    ...t,
    activeSheet: {
      ...n,
      dataMode: r ? "full" : "window",
      loadedRange: i,
      cells: o.cells,
      cellAlignments: o.cellAlignments,
    },
  };
}
function Zx({ webview: t, extensionUri: e, strings: n, isDebugMode: r }) {
  let i = Li(),
    o = JSON.stringify(n).replace(/</g, "\\u003c"),
    s = t.asWebviewUri(Ou.Uri.joinPath(e, "media", "editor-panel.js")),
    a = t.asWebviewUri(Ou.Uri.joinPath(e, "media", "editor-panel.css")),
    l = t.asWebviewUri(Ou.Uri.joinPath(e, "media", "codicons", "codicon.css"));
  return `<!DOCTYPE html>
<html lang="${ii()}">
<head>
	<meta charset="UTF-8" />
	<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${t.cspSource} https: data:; script-src 'nonce-${i}'; style-src ${t.cspSource}; font-src ${t.cspSource};" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<link rel="stylesheet" href="${l}" />
	<link rel="stylesheet" href="${a}" />
	<title>XLSX Editor</title>
</head>
<body>
    <div id="app"></div>
	<script nonce="${i}">window.__XLSX_EDITOR_STRINGS__ = ${o}; window.__XLSX_EDITOR_DEBUG__ = ${JSON.stringify(r)};</script>
	<script nonce="${i}" src="${s}"></script>
</body>
</html>`;
}
function Qx({
  renderModel: t,
  previousRenderModel: e,
  reuseActiveSheetData: n,
  alignmentRenderPatch: r,
}) {
  if (!n || !hF(e, t)) return t;
  let i = e.activeSheet,
    o = t.activeSheet,
    s = {
      key: o.key,
      rowCount: o.rowCount,
      columnCount: o.columnCount,
      dataMode: o.dataMode,
      loadedRange: o.loadedRange,
      freezePane: o.freezePane,
      autoFilter: o.autoFilter,
    };
  return (
    (i.columns.length !== o.columns.length ||
      i.columns.some((a, l) => a !== o.columns[l])) &&
      (s.columns = o.columns),
    i.columnWidths !== o.columnWidths && (s.columnWidths = o.columnWidths),
    i.rowHeights !== o.rowHeights && (s.rowHeights = o.rowHeights),
    i.cellAlignments !== o.cellAlignments &&
      (r?.sheetKey === o.key && r.cellAlignmentKeys
        ? ((s.cellAlignments = vh(o.cellAlignments, r.cellAlignmentKeys)),
          (s.cellAlignmentDirtyKeys = [...r.cellAlignmentKeys]))
        : (s.cellAlignments = o.cellAlignments)),
    i.rowAlignments !== o.rowAlignments &&
      (r?.sheetKey === o.key && r.rowAlignmentKeys
        ? ((s.rowAlignments = vh(o.rowAlignments, r.rowAlignmentKeys)),
          (s.rowAlignmentDirtyKeys = [...r.rowAlignmentKeys]))
        : (s.rowAlignments = o.rowAlignments)),
    i.columnAlignments !== o.columnAlignments &&
      (r?.sheetKey === o.key && r.columnAlignmentKeys
        ? ((s.columnAlignments = vh(o.columnAlignments, r.columnAlignmentKeys)),
          (s.columnAlignmentDirtyKeys = [...r.columnAlignmentKeys]))
        : (s.columnAlignments = o.columnAlignments)),
    i.cells !== o.cells && (s.cells = o.cells),
    { ...t, activeSheet: s }
  );
}
function eR({
  hasSentSessionInit: t,
  renderPayload: e,
  silent: n,
  clearPendingEdits: r,
  preservePendingHistory: i,
  reuseActiveSheetData: o,
  useModelSelection: s,
  replacePendingEdits: a,
  sheetEntries: l,
  resetPendingHistory: u,
  perfTraceId: c,
  activeSheetOnly: d = !1,
  savedPendingEdits: f,
  hasPendingWorkbookEdits: m,
}) {
  let h = a !== void 0 ? Rs(a, l) : void 0,
    p = {
      kind: "document:workbook",
      title: e.title,
      sheets: e.sheets,
      ...(e.format ? { format: e.format } : {}),
      canEdit: e.canEdit,
      hasPendingEdits: e.hasPendingEdits,
      canUndoStructuralEdits: e.canUndoStructuralEdits,
      canRedoStructuralEdits: e.canRedoStructuralEdits,
    },
    g = { kind: "document:activeSheet", activeSheet: e.activeSheet };
  if (t && d) return ls([g]);
  let S = [
    ...(s ? [{ kind: "ui:selection", selection: e.selection }] : []),
    {
      kind: "ui:editingDrafts",
      ...(f !== void 0 ? { savedPendingEdits: f } : {}),
      ...(m !== void 0 ? { hasPendingWorkbookEdits: m } : {}),
      ...(h !== void 0 ? { pendingEdits: h } : null),
      clearPendingEdits: r,
      preservePendingHistory: i,
      resetPendingHistory: u,
    },
    { kind: "ui:viewport", reuseActiveSheetData: o, useModelSelection: s },
    { kind: "ui:panel", silent: n, statusMessage: null, perfTraceId: c },
  ];
  return t
    ? ls([p, g, ...S])
    : Jk(e, {
        silent: n,
        clearPendingEdits: r,
        preservePendingHistory: i,
        reuseActiveSheetData: o,
        useModelSelection: s,
        perfTraceId: c,
        replacePendingEdits: h,
        savedPendingEdits: f,
        hasPendingWorkbookEdits: m,
        resetPendingHistory: u,
      });
}
var Ou,
  tR = C(() => {
    "use strict";
    Ou = M(require("vscode"), 1);
    zi();
    Ue();
    mr();
    cs();
    ds();
    $u();
    yh();
  });
function SF() {
  return j().workbook.untitledSheet;
}
function nR(t) {
  return t.titleDetail ? `${t.fileName} (${t.titleDetail})` : t.fileName;
}
function yF(t) {
  return t.name;
}
function vF(t) {
  return t.name || SF();
}
function kF(t) {
  return t.rowCount <= 0 || t.columnCount <= 0
    ? null
    : {
        startRow: 1,
        endRow: t.rowCount,
        startColumn: 1,
        endColumn: t.columnCount,
      };
}
function CF(t) {
  return t.sheets.map((e, n) => ({ key: yF(e), sheet: e, index: n }));
}
function Es(t, e) {
  return e ?? CF(t);
}
function Ch(t) {
  return t.rowCount === 0 || t.columnCount === 0
    ? null
    : { rowNumber: 1, columnNumber: 1 };
}
function rR(t, e) {
  return !e || t.rowCount === 0 || t.columnCount === 0
    ? null
    : {
        rowNumber: Math.max(e.rowNumber, 1),
        columnNumber: Math.max(e.columnNumber, 1),
      };
}
function xF(t, e) {
  if (!e) return null;
  let n = Z(e.rowNumber, e.columnNumber),
    r = t.cells[n];
  return {
    ...e,
    key: n,
    address: r?.address ?? `${Br(e.columnNumber)}${e.rowNumber}`,
    value: r?.displayValue ?? "",
    formula: r?.formula ?? null,
    ...(r?.comment ? { comment: r.comment } : {}),
    isPresent: !!r,
  };
}
function Ps(t, e) {
  let n = Es(t, e)[0];
  return {
    activeSheetKey: n?.key ?? null,
    selectedCell: n ? Ch(n.sheet) : null,
  };
}
function ji(t, e, n) {
  let r = Es(t, n),
    i = r.find((s) => s.key === e.activeSheetKey) ?? r[0] ?? null;
  if (!i) return { activeSheetKey: null, selectedCell: null };
  let o = rR(i.sheet, e.selectedCell) ?? Ch(i.sheet);
  return { activeSheetKey: i.key, selectedCell: o };
}
function Yi(t, e, n, r) {
  let i = Es(t, r).find((o) => o.key === n);
  return i ? ji(t, { activeSheetKey: i.key, selectedCell: Ch(i.sheet) }, r) : e;
}
function As(t, e, n, r, i) {
  let o = ji(t, e, i),
    s = Es(t, i).find((l) => l.key === o.activeSheetKey);
  if (!s) return o;
  let a = rR(s.sheet, { rowNumber: n, columnNumber: r });
  return a ? ji(t, { ...o, selectedCell: a }, i) : o;
}
function Bu(t, e, n = {}) {
  let r = ji(t, e, n.sheetEntries),
    i = Es(t, n.sheetEntries),
    o = n.hasPendingEdits ?? !1;
  if (i.length === 0)
    return {
      title: nR(t),
      activeSheet: {
        key: "",
        rowCount: 0,
        columnCount: 0,
        columns: [],
        columnWidths: [],
        rowHeights: {},
        cellAlignments: {},
        rowAlignments: {},
        columnAlignments: {},
        cells: {},
        freezePane: null,
        autoFilter: null,
      },
      selection: null,
      hasPendingEdits: o,
      ...(t.format ? { format: t.format } : {}),
      canEdit: !(t.isReadonly ?? !1),
      sheets: [],
      canUndoStructuralEdits: n.canUndoStructuralEdits ?? !1,
      canRedoStructuralEdits: n.canRedoStructuralEdits ?? !1,
    };
  let s = i.find((d) => d.key === r.activeSheetKey) ?? i[0],
    a = s.sheet,
    l = Array.from({ length: a.columnCount }, (d, f) => {
      let m = Br(f + 1),
        h = a.columnHeaders?.[f];
      return h
        ? `${m}
${lu(h)}`
        : m;
    }),
    u = xF(a, r.selectedCell),
    c = i.map((d) => ({
      key: d.key,
      label: vF(d.sheet),
      isActive: d.key === s.key,
    }));
  return {
    title: nR(t),
    activeSheet: {
      key: s.key,
      rowCount: a.rowCount,
      columnCount: a.columnCount,
      dataMode: "full",
      loadedRange: kF(a),
      columns: l,
      columnWidths: a.columnWidths ?? bF,
      rowHeights: a.rowHeights ?? wF,
      cellAlignments: a.cellAlignments ?? kh,
      rowAlignments: a.rowAlignments ?? kh,
      columnAlignments: a.columnAlignments ?? kh,
      cells: a.cells,
      freezePane: a.freezePane ?? null,
      autoFilter: a.autoFilter ?? null,
    },
    selection: u,
    hasPendingEdits: o,
    ...(t.format ? { format: t.format } : {}),
    canEdit: !(t.isReadonly ?? !1),
    sheets: c,
    canUndoStructuralEdits: n.canUndoStructuralEdits ?? !1,
    canRedoStructuralEdits: n.canRedoStructuralEdits ?? !1,
  };
}
var bF,
  wF,
  kh,
  xh = C(() => {
    "use strict";
    Ue();
    Be();
    Mm();
    ((bF = []), (wF = {}), (kh = {}));
  });
async function Vu(t) {
  if (Rt(typeof t == "string" ? t : t.path)) {
    let { loadCsvWorkbook: e } = await Promise.resolve().then(() => (Ii(), ou));
    return e(t);
  }
  return AC(await Ai(t));
}
var Rh = C(() => {
  "use strict";
  Yl();
  Km();
  Vr();
});
function RF(t, e) {
  return { ...t, filePath: e.fsPath, fileName: Te(e) };
}
function Eh({
  workbook: t,
  workbookUri: e,
  clearPendingEdits: n,
  currentPanelState: r,
  pendingCellEdits: i,
  pendingSheetEdits: o,
  pendingViewEdits: s,
  documentPendingState: a,
  documentHasPendingEdits: l,
  canUndoStructuralEdits: u,
  canRedoStructuralEdits: c,
}) {
  let d = RF(t, e),
    f = Sh(d),
    m = n ? [] : [...i],
    h = n ? [] : [...o],
    p = n ? [] : [...s],
    g = 1,
    S =
      !n &&
      m.length === 0 &&
      h.length === 0 &&
      p.length === 0 &&
      a.cellEdits.length + a.sheetEdits.length + (a.viewEdits?.length ?? 0) > 0;
  if (S || h.length > 0 || p.length > 0) {
    let v = Lu(d, S ? a : { cellEdits: m, sheetEdits: h, viewEdits: p });
    ((f = v.sheetEntries),
      (m = v.pendingCellEdits),
      (h = v.pendingSheetEdits),
      (p = v.pendingViewEdits),
      (g = v.nextNewSheetId));
  }
  let b = Fu(d, f, m),
    w = f.length ? ji(b, r.activeSheetKey ? r : Ps(b, f), f) : Ps(b, f);
  return {
    workbook: d,
    workingSheetEntries: f,
    pendingCellEdits: m,
    pendingSheetEdits: h,
    pendingViewEdits: p,
    nextNewSheetId: g,
    panelState: w,
    renderModel: Bu(b, w, {
      hasPendingEdits: l,
      sheetEntries: f,
      canUndoStructuralEdits: !n && u,
      canRedoStructuralEdits: !n && c,
    }),
  };
}
async function iR({ readUri: t, loadSnapshot: e, ...n }) {
  let r = await (e ? e() : Vu(t));
  return Eh({ ...n, workbook: r });
}
var oR = C(() => {
  "use strict";
  Rh();
  lt();
  $u();
  xh();
});
var sR = {};
Le(sR, { CsvWorkbookSource: () => Ph });
var Ph,
  aR = C(() => {
    "use strict";
    Ii();
    Ph = class {
      constructor(e) {
        this.snapshot = e;
      }
      snapshot;
      getManifest() {
        return {
          activeSheetName: Nt,
          definedNames: [],
          sheetCount: 1,
          visibleSheetCount: 1,
          sheets: [{ name: Nt, visibility: "visible" }],
        };
      }
      resolveActiveSheetName() {
        return Nt;
      }
      createWorkbookShell(e, n) {
        return { ...this.snapshot, sheets: [n ?? this.snapshot.sheets[0]] };
      }
      hydrateSheet(e) {
        if (e !== Nt) throw new Error(`Unknown CSV sheet: ${e}`);
        let n = this.snapshot.sheets[0];
        return {
          sheet: n,
          loadState: {
            mode: "full",
            range: {
              startRow: 1,
              endRow: n.rowCount,
              startColumn: 1,
              endColumn: n.columnCount,
            },
          },
        };
      }
    };
  });
function lR(t) {
  if (t)
    return [
      { label: t.label, value: t.value, titleValue: t.titleValue },
      ...(t.extraFacts ?? []).map((e) => ({
        label: e.label,
        value: e.value,
        titleValue: e.titleValue,
      })),
    ];
}
function AF(t) {
  return {
    hidden: t.hidden,
    name: t.name,
    scope: t.scope ?? null,
    value: t.value,
  };
}
function NF(t) {
  return {
    activeSheetName: t.activeSheetName,
    definedNames: t.definedNames.map(AF),
    sheetCount: t.sheetCount,
    sheets: t.sheets.map((e) => ({ name: e.name, visibility: e.visibility })),
    visibleSheetCount: t.visibleSheetCount,
  };
}
function DF(t, e) {
  return {
    name: t,
    rowCount: 0,
    columnCount: 0,
    visibility: e,
    mergedRanges: [],
    columnWidths: [],
    rowHeights: {},
    cellAlignments: {},
    rowAlignments: {},
    columnAlignments: {},
    freezePane: null,
    autoFilter: null,
    cells: {},
    signature: `placeholder:${t}`,
  };
}
function TF(t) {
  return t.clampedRange ? nu(t.clampedRange) : null;
}
function IF(t, e) {
  let n = Math.max(t?.length ?? 0, e?.length ?? 0);
  if (n <= 0) return;
  let r = [];
  for (let i = 0; i < n; i += 1) r.push(e?.[i] ?? t?.[i] ?? null);
  for (; r.length > 0 && r[r.length - 1] === null;) r.pop();
  return r.length > 0 ? r : void 0;
}
function MF(t, e) {
  let n = Object.entries({ ...(t ?? {}), ...(e ?? {}) }).sort(
    ([r], [i]) => Number(r) - Number(i),
  );
  return n.length > 0 ? Object.fromEntries(n) : void 0;
}
function WF(t, e) {
  return {
    ...t,
    rowCount: Math.max(t.rowCount, e.rowCount),
    columnCount: Math.max(t.columnCount, e.columnCount),
    mergedRanges:
      e.mergedRanges.length > t.mergedRanges.length
        ? [...e.mergedRanges]
        : [...t.mergedRanges],
    columnWidths: IF(t.columnWidths, e.columnWidths),
    rowHeights: MF(t.rowHeights, e.rowHeights),
    cellAlignments: Vm({
      ...(t.cellAlignments ?? {}),
      ...(e.cellAlignments ?? {}),
    }),
    rowAlignments: Xm({
      ...(t.rowAlignments ?? {}),
      ...(e.rowAlignments ?? {}),
    }),
    columnAlignments: qm({
      ...(t.columnAlignments ?? {}),
      ...(e.columnAlignments ?? {}),
    }),
    cells: { ...t.cells, ...e.cells },
    signature: t.signature,
  };
}
function FF(t, e, n) {
  let r = e
    ? `${he(e.startRow, e.startColumn)}:${he(e.endRow, e.endColumn)}`
    : "empty";
  return {
    ...t,
    signature: `window:${t.name}:${r}:fragments:${n}:cells:${Object.keys(t.cells).length}`,
  };
}
async function LF(t) {
  if (typeof t == "string") {
    let [l, u] = await Promise.all([$e.open(t), (0, Xu.stat)(t)]);
    return {
      workbook: l,
      metadata: {
        filePath: t,
        fileName: uR.basename(t),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: !1,
      },
    };
  }
  if (t.scheme === "file") {
    let [l, u] = await Promise.all([$e.open(t.fsPath), (0, Xu.stat)(t.fsPath)]);
    return {
      workbook: l,
      metadata: {
        filePath: Wn(t),
        fileName: Te(t),
        fileSize: u.size,
        modifiedTime: u.mtime.toISOString(),
        isReadonly: Ge(t),
      },
    };
  }
  let e = Te(t),
    n = Wn(t),
    r = await Ma(t),
    i = t.scheme === "git" ? decodeURIComponent(t.path) : void 0,
    o = i ? await (0, Xu.stat)(i).catch(() => {}) : void 0,
    s = o ? void 0 : (Ia(t) ?? `${t.scheme.toUpperCase()} resource`);
  if (Wa(t))
    return {
      workbook: $e.create("Sheet1"),
      metadata: {
        filePath: n,
        fileName: e,
        fileSize: 0,
        modifiedTime: new Date(0).toISOString(),
        modifiedTimeLabel: s,
        detailLabel: r?.label,
        detailValue: r?.value,
        detailFacts: lR(r),
        titleDetail: r?.titleValue,
        isReadonly: Ge(t),
      },
    };
  let a = (await Fa(t)) ?? (await cR.workspace.fs.readFile(t));
  return {
    workbook: $e.fromUint8Array(a),
    metadata: {
      filePath: n,
      fileName: e,
      fileSize: a.byteLength,
      modifiedTime: o?.mtime.toISOString() ?? new Date().toISOString(),
      modifiedTimeLabel: s,
      detailLabel: r?.label,
      detailValue: r?.value,
      detailFacts: lR(r),
      titleDetail: r?.titleValue,
      isReadonly: Ge(t),
    },
  };
}
var Xu,
  uR,
  cR,
  EF,
  PF,
  Ns,
  dR = C(() => {
    "use strict";
    ((Xu = require("node:fs/promises")),
      (uR = M(require("node:path"), 1)),
      (cR = M(require("vscode"), 1)));
    rs();
    _m();
    Ue();
    lt();
    yh();
    Vr();
    ((EF = 1048576), (PF = 16384));
    Ns = class t {
      constructor(e, n) {
        this.workbook = e;
        this.metadata = n;
      }
      workbook;
      metadata;
      numberFormatCodeByStyleId = new Map();
      manifest = null;
      static async open(e) {
        if (Rt(typeof e == "string" ? e : e.path)) {
          let { loadCsvWorkbook: r } = await Promise.resolve().then(
              () => (Ii(), ou),
            ),
            { CsvWorkbookSource: i } = await Promise.resolve().then(
              () => (aR(), sR),
            );
          return new i(await r(e));
        }
        let n = await LF(e);
        return new t(n.workbook, n.metadata);
      }
      getManifest() {
        return (
          this.manifest || (this.manifest = this.workbook.getManifest()),
          NF(this.manifest)
        );
      }
      resolveActiveSheetName(e) {
        let n = this.getManifest();
        if (e) {
          let r = n.sheets.find((i) => i.name === e);
          if (r) return r.name;
        }
        return n.activeSheetName ?? n.sheets[0]?.name ?? null;
      }
      createWorkbookShell(e, n) {
        let r = this.getManifest(),
          i = r.definedNames
            .map((s) => ({
              hidden: s.hidden,
              name: s.name,
              scope: s.scope ?? null,
              value: s.value,
            }))
            .sort((s, a) => {
              let l = (s.scope ?? "").localeCompare(a.scope ?? "");
              if (l !== 0) return l;
              let u = s.name.localeCompare(a.name);
              if (u !== 0) return u;
              let c = s.value.localeCompare(a.value);
              return c !== 0 ? c : Number(s.hidden) - Number(a.hidden);
            }),
          o = r.sheets.map((s) =>
            n && s.name === e ? n : DF(s.name, s.visibility),
          );
        return { ...this.metadata, definedNames: i, sheets: o };
      }
      hydrateSheet(e, n) {
        let r =
          n.mode === "full"
            ? this.readFullSheet(e)
            : this.readWindowedSheet(e, n.range);
        if (r.sheet.autoFilter && n.mode !== "full")
          return this.readFullSheet(e);
        if (n.mode !== "window" || !n.range || !r.loadState.range) return r;
        let i = Uu(r.loadState.range, r.sheet.freezePane).slice(1);
        if (i.length === 0) return r;
        let o = i.reduce((s, a) => {
          let l = this.readWindowedSheet(e, a).sheet;
          return WF(s, l);
        }, r.sheet);
        return {
          sheet: FF(o, r.loadState.range, i.length + 1),
          loadState: r.loadState,
        };
      }
      readFullSheet(e) {
        let n = this.workbook.readSheetWindow(e, {
            startRow: 1,
            endRow: EF,
            startColumn: 1,
            endColumn: PF,
          }),
          r =
            n.rowCount > 0 && n.columnCount > 0
              ? {
                  startRow: 1,
                  endRow: n.rowCount,
                  startColumn: 1,
                  endColumn: n.columnCount,
                }
              : null;
        return {
          sheet: this.createSheetSnapshotFromWindow(e, n),
          loadState: { mode: "full", range: r },
        };
      }
      readWindowedSheet(e, n) {
        let r = n ?? { startRow: 1, endRow: 1, startColumn: 1, endColumn: 1 },
          i = this.workbook.readSheetWindow(e, {
            startRow: r.startRow,
            endRow: r.endRow,
            startColumn: r.startColumn,
            endColumn: r.endColumn,
          });
        return {
          sheet: this.createSheetSnapshotFromWindow(e, i),
          loadState: { mode: "window", range: TF(i) },
        };
      }
      createSheetSnapshotFromWindow(e, n) {
        let r = this.getManifest().sheets.find((o) => o.name === e),
          i = hu(e, n, r?.visibility ?? "visible", (o) =>
            this.getNumberFormatCodeForStyleId(o),
          );
        return {
          ...i,
          signature:
            n.clampedRange === null
              ? `window:${e}:empty`
              : `window:${e}:${n.clampedRange}:${Object.keys(i.cells).length}`,
        };
      }
      getNumberFormatCodeForStyleId(e) {
        let n = this.numberFormatCodeByStyleId.get(e);
        if (n !== void 0) return n;
        let r = this.workbook.getStyle(e),
          i =
            r === null
              ? null
              : (this.workbook.getNumberFormat(r.numFmtId)?.code ?? null);
        return (this.numberFormatCodeByStyleId.set(e, i), i);
      }
    };
  });
var Ah = {};
Le(Ah, { XlsxEditorPanel: () => Tt });
function Pt() {
  return j().editorPanel;
}
function fR(t) {
  return Math.round(t * 256) / 256;
}
function mR(t) {
  return Math.round(t * 100) / 100;
}
function Ds(t) {
  return Object.keys(t ?? {}).length;
}
function Jn(t) {
  return {
    sheetName: t?.name ?? null,
    rowCount: t?.rowCount ?? null,
    columnCount: t?.columnCount ?? null,
    cellCount: Ds(t?.cells),
    cellAlignmentCount: Ds(t?.cellAlignments),
    rowAlignmentCount: Ds(t?.rowAlignments),
    columnAlignmentCount: Ds(t?.columnAlignments),
    rowHeightCount: Ds(t?.rowHeights),
    columnWidthCount: t?.columnWidths?.length ?? 0,
  };
}
function pe(t, e = {}) {
  (qi("host", t, e), Nx("host", t, e));
}
function Hr(t) {
  return {
    requestMode: t?.mode ?? null,
    requestRange:
      t?.mode === "window"
        ? {
            startRow: t.range?.startRow ?? null,
            endRow: t.range?.endRow ?? null,
            startColumn: t.range?.startColumn ?? null,
            endColumn: t.range?.endColumn ?? null,
          }
        : null,
  };
}
function jr(t) {
  return {
    loadedDataMode: t?.mode ?? null,
    loadedDataRange:
      t?.mode === "window"
        ? {
            startRow: t.range?.startRow ?? null,
            endRow: t.range?.endRow ?? null,
            startColumn: t.range?.startColumn ?? null,
            endColumn: t.range?.endColumn ?? null,
          }
        : null,
  };
}
async function $F(t, e, n) {
  let { writeWorkbookEditsToDestination: r } = await Promise.resolve().then(
    () => (au(), Tm),
  );
  await r(t, e, {
    cellEdits: [],
    sheetEdits: [],
    viewEdits: [],
    commentEdits: [...n],
  });
}
function hR(t, e, n) {
  let r = e === null ? null : n(e);
  if (!(r === t || (r !== null && (!Number.isFinite(r) || r <= 0)))) return r;
}
function qu() {
  return { startRow: 1, endRow: 200, startColumn: 1, endColumn: 200 };
}
function UF(t) {
  if (!t) return qu();
  let e = Math.max(1, Math.floor(200 / 2)),
    n = Math.max(1, t.rowNumber - e),
    r = Math.max(1, t.columnNumber - e);
  return {
    startRow: n,
    endRow: n + 200 - 1,
    startColumn: r,
    endColumn: r + 200 - 1,
  };
}
function OF(t, e, n) {
  if (!e) return { activeSheetKey: null, selectedCell: null };
  let r = t.sheets.findIndex((i) => i.name === e);
  return r < 0
    ? { activeSheetKey: null, selectedCell: null }
    : { ...n, activeSheetKey: `sheet:${r}` };
}
function BF(t, e) {
  let n = t.getManifest();
  return e && n.sheets.some((r) => r.name === e)
    ? e
    : (n.sheets[0]?.name ?? null);
}
function pR(t) {
  return t.rowCount <= 0 || t.columnCount <= 0
    ? null
    : {
        startRow: 1,
        endRow: t.rowCount,
        startColumn: 1,
        endColumn: t.columnCount,
      };
}
function VF(t, e) {
  return e
    ? t
      ? t.startRow <= e.startRow &&
        t.endRow >= e.endRow &&
        t.startColumn <= e.startColumn &&
        t.endColumn >= e.endColumn
      : !1
    : !0;
}
var Sn,
  Tt,
  _u = C(() => {
    "use strict";
    Sn = M(require("vscode"), 1);
    gx();
    gt();
    zi();
    Ue();
    po();
    Be();
    Ss();
    xx();
    cs();
    Ex();
    lt();
    fu();
    fs();
    ys();
    Dx();
    os();
    $u();
    tR();
    xh();
    oR();
    dR();
    Tt = class t {
      static panels = new Map();
      static confirmedSaveBypassDocuments = new WeakSet();
      static pendingSaveConfirmations = new WeakMap();
      static nextPanelId = 1;
      static LOCAL_SAVE_AUTO_REFRESH_DELAY_MS = 3e3;
      static LOCAL_SAVE_IGNORED_REFRESH_EVENTS = 4;
      panel;
      extensionUri;
      document;
      controller;
      disposables = [];
      fileWatchers = [];
      panelId;
      queueReload = Ui({
        run: (e) => this.reloadModel(e),
        mergeQueuedRequest: () => ({ silent: !1, clearPendingEdits: !1 }),
      });
      workbookUri;
      workbook = null;
      state = { activeSheetKey: null, selectedCell: null };
      isWebviewReady = !1;
      hasPendingRender = !1;
      hasSentSessionInit = !1;
      autoRefreshTimer;
      suppressAutoRefreshUntil = 0;
      ignoredAutoRefreshTriggerCount = 0;
      ignoredAutoRefreshUntil = 0;
      isSavingDocument = !1;
      hasWarnedPendingExternalChange = !1;
      hasPendingExternalWorkbookChange = !1;
      pendingCellEdits = [];
      pendingSheetEdits = [];
      savedCellDrafts = [];
      pendingViewEdits = [];
      csvColumnWidths;
      workingSheetEntries = [];
      workbookSource = null;
      loadedSheetDataStates = new Map();
      sheetUndoStack = [];
      sheetRedoStack = [];
      nextNewSheetId = 1;
      lastRenderedModel = null;
      activePerfTraceId = null;
      activeSheetDataRequests = new Map();
      activeSheetDataRequestSyncs = new Map();
      workingWorkbookCache = null;
      messageHandlers = null;
      constructor(e, n, r, i, o, s) {
        ((this.panel = e),
          (this.extensionUri = n),
          (this.document = r),
          (this.controller = i),
          (this.csvColumnWidths = i.csvColumnLayout?.initialWidths),
          (this.workbookUri = o),
          (this.panelId = s),
          (this.panel.webview.options = {
            enableScripts: !0,
            localResourceRoots: [n],
          }),
          (this.panel.webview.html = this.getHtml()),
          this.panel.onDidDispose(
            () => {
              (t.panels.delete(this.panelId), this.dispose());
            },
            null,
            this.disposables,
          ),
          this.panel.webview.onDidReceiveMessage(
            (a) => {
              tC(a) && this.handleMessage(a);
            },
            null,
            this.disposables,
          ),
          this.refreshFileWatchers());
      }
      static async resolveCustomEditor(e, n, r, i) {
        ku(n.uri, "customEditorPanel");
        let o = t.nextPanelId;
        ((t.nextPanelId += 1), (r.title = Te(n.uri)));
        let s = new t(r, e, n, i, n.uri, o);
        (t.panels.set(o, s), await s.enqueueReload());
      }
      static async refreshDocument(e, n = {}) {
        await Promise.all(
          [...t.panels.values()]
            .filter((r) => r.document === e)
            .map((r) => r.enqueueReload(n)),
        );
      }
      static async synchronizeDocument(e, n) {
        await Promise.all(
          [...this.panels.values()]
            .filter((r) => r.document === e && r.panel !== n)
            .map(async (r) => {
              ((r.pendingCellEdits = []),
                (r.pendingSheetEdits = []),
                (r.pendingViewEdits = []),
                (r.sheetUndoStack = []),
                (r.sheetRedoStack = []),
                await r.enqueueReload({ silent: !0 }),
                (r.savedCellDrafts = Rs(
                  e.getSavedState().cellEdits,
                  r.workingSheetEntries,
                )),
                await r.render(void 0, {
                  silent: !0,
                  replacePendingEdits: r.pendingCellEdits,
                  resetPendingHistory: !0,
                }));
            }),
        );
      }
      static async beginDocumentSave(e) {
        await Promise.all(
          [...t.panels.values()]
            .filter((n) => n.document === e)
            .map((n) => n.startDocumentSave()),
        );
      }
      static setDebugMode(e) {
        tu(e);
      }
      static async confirmDocumentSave(e) {
        if (t.confirmedSaveBypassDocuments.has(e)) return !0;
        let n = t.pendingSaveConfirmations.get(e);
        if (n) return n;
        let r = [...t.panels.values()].filter((s) => s.document === e);
        if (r.length === 0) return !0;
        let i = r.find((s) => s.hasPendingExternalWorkbookChange) ?? r[0],
          o = (async () => {
            try {
              return await i.confirmSaveIfNeeded();
            } finally {
              t.pendingSaveConfirmations.delete(e);
            }
          })();
        return (t.pendingSaveConfirmations.set(e, o), o);
      }
      static allowNextConfirmedSave(e) {
        t.confirmedSaveBypassDocuments.add(e);
      }
      static clearConfirmedSaveBypass(e) {
        t.confirmedSaveBypassDocuments.delete(e);
      }
      static async commitDocumentSave(e) {
        (t.clearConfirmedSaveBypass(e),
          await Promise.all(
            [...t.panels.values()]
              .filter((n) => n.document === e)
              .map((n) => n.handleDocumentSave()),
          ));
      }
      static async failDocumentSave(e) {
        (t.clearConfirmedSaveBypass(e),
          await Promise.all(
            [...t.panels.values()]
              .filter((n) => n.document === e)
              .map((n) => n.cancelDocumentSave()),
          ));
      }
      static async refreshAll() {
        await Promise.all(
          [...t.panels.values()].map((e) =>
            e.refreshForDisplayLanguageChange(),
          ),
        );
      }
      dispose() {
        (this.clearAutoRefreshTimer(),
          Zt(this.fileWatchers),
          Zt(this.disposables));
      }
      refreshFileWatchers() {
        Yn(this.fileWatchers, [this.workbookUri], () => {
          this.scheduleAutoRefresh();
        });
      }
      scheduleAutoRefresh() {
        if (this.isSavingDocument) {
          this.clearAutoRefreshTimer();
          return;
        }
        if (this.shouldIgnoreAutoRefreshTrigger()) {
          this.clearAutoRefreshTimer();
          return;
        }
        if (Date.now() < this.suppressAutoRefreshUntil) {
          this.clearAutoRefreshTimer();
          return;
        }
        if (this.document.hasPendingEdits()) {
          ((this.hasPendingExternalWorkbookChange = !0),
            this.hasWarnedPendingExternalChange ||
              ((this.hasWarnedPendingExternalChange = !0),
              Sn.window.showWarningMessage(Pt().localChangesBlockedReload)));
          return;
        }
        (this.clearAutoRefreshTimer(),
          (this.autoRefreshTimer = setTimeout(() => {
            ((this.autoRefreshTimer = void 0),
              this.enqueueReload({ clearPendingEdits: !0 }).catch((e) => {
                this.handleError(e);
              }));
          }, 250)));
      }
      async enqueueReload({ silent: e = !1, clearPendingEdits: n = !1 } = {}) {
        await this.queueReload({ silent: e, clearPendingEdits: n });
      }
      async handleError(e) {
        let n = Kt(e);
        (console.error(e),
          await Sn.window.showErrorMessage(n),
          this.isWebviewReady &&
            (await this.panel.webview.postMessage(pn("editor", "error", n))));
      }
      async refreshForDisplayLanguageChange() {
        if (this.document.hasPendingEdits()) {
          Sn.window.showWarningMessage(Pt().displayLanguageRefreshBlocked);
          return;
        }
        ((this.isWebviewReady = !1),
          (this.hasSentSessionInit = !1),
          (this.hasPendingRender = !!this.workbook),
          (this.panel.webview.html = this.getHtml()),
          await this.enqueueReload({ clearPendingEdits: !0 }));
      }
      async postSearchResult(e) {
        this.isWebviewReady && (await this.panel.webview.postMessage(e));
      }
      getHtml() {
        return Zx({
          webview: this.panel.webview,
          extensionUri: this.extensionUri,
          strings: Pt(),
          isDebugMode: Ti(),
        });
      }
      getMessageHandlers() {
        return (
          (this.messageHandlers ??= {
            ready: async () => {
              ((this.isWebviewReady = !0),
                (this.hasSentSessionInit = !1),
                this.hasPendingRender && (await this.render()));
            },
            setSheet: async (e) => {
              if (!this.getWorkingWorkbook()) return;
              let r = { mode: "window", range: qu() };
              (await this.hydrateSheetSnapshotForRequest(e.sheetKey, r),
                this.setActiveSheetDataRequest(e.sheetKey, r));
              let i = this.getWorkingWorkbook();
              i &&
                ((this.state = Yi(
                  i,
                  this.state,
                  e.sheetKey,
                  this.getSheetEntries(),
                )),
                await this.render());
            },
            requestActiveSheetData: async (e) => {
              !this.getWorkingWorkbook() ||
                e.sheetKey !== this.getCurrentActiveSheetKey() ||
                (this.setActiveSheetDataRequest(e.sheetKey, {
                  mode: e.mode,
                  range: e.range,
                }),
                await this.synchronizeActiveSheetDataRequest(e.sheetKey));
            },
            addSheet: async () => {
              await this.addPendingSheet();
            },
            deleteSheet: async (e) => {
              await this.deletePendingSheet(e.sheetKey);
            },
            renameSheet: async (e) => {
              await this.renamePendingSheet(e.sheetKey);
            },
            insertRow: async (e) => {
              await this.insertPendingRow(e.rowNumber);
            },
            deleteRow: async (e) => {
              await this.deletePendingRow(e.rowNumber);
            },
            promptRowHeight: async (e) => {
              await this.promptPendingRowHeight(e.rowNumber);
            },
            setRowHeight: async (e) => {
              await this.setPendingRowHeight(e.rowNumber, e.height);
            },
            insertColumn: async (e) => {
              await this.insertPendingColumn(e.columnNumber);
            },
            deleteColumn: async (e) => {
              await this.deletePendingColumn(e.columnNumber);
            },
            promptColumnWidth: async (e) => {
              await this.promptPendingColumnWidth(e.columnNumber);
            },
            setColumnWidth: async (e) => {
              await this.setPendingColumnWidth(e.columnNumber, e.width);
            },
            setAlignment: async (e) => {
              (pe("handleMessage:setAlignment", {
                perfTraceId: e.perfTraceId ?? null,
                target: e.target,
                selection: e.selection,
                alignment: e.alignment,
              }),
                await this.setPendingAlignment(
                  e.target,
                  e.selection,
                  e.alignment,
                  e.perfTraceId,
                ));
            },
            search: async (e) => {
              await this.handleSearchMessage(e);
            },
            gotoCell: async (e) => {
              await this.handleGotoCellMessage(e);
            },
            selectCell: async (e) => {
              let n = this.getWorkingWorkbook();
              n &&
                (this.state = As(
                  n,
                  this.state,
                  e.rowNumber,
                  e.columnNumber,
                  this.getSheetEntries(),
                ));
            },
            saveComment: async (e) => {
              await this.saveCellComment(e.rowNumber, e.columnNumber, e.text);
            },
            deleteComment: async (e) => {
              await this.deleteCellComment(e.rowNumber, e.columnNumber);
            },
            pendingEditStateChanged: async (e) => {
              e.hasPendingEdits ||
                ((this.hasWarnedPendingExternalChange = !1),
                this.hasPendingExternalWorkbookChange &&
                  ((this.hasPendingExternalWorkbookChange = !1),
                  await this.enqueueReload({ clearPendingEdits: !0 })));
            },
            setPendingEdits: async (e) => {
              await this.handleSetPendingEditsMessage(e);
            },
            setFilterState: async (e) => {
              await this.setPendingFilterState(e.sheetKey, e.filterState);
            },
            reportPerf: async (e) => {
              pe(`webview:${e.event}`, {
                panelId: this.panelId,
                workbookPath: this.workbookUri.fsPath,
                activeSheetKey: this.getCurrentActiveSheetKey(),
                ...(e.details ?? {}),
              });
            },
            requestSave: async () => {
              await this.requestDocumentSave();
            },
            undoSheetEdit: async () => {
              await this.undoStructuralEdit();
            },
            redoSheetEdit: async () => {
              await this.redoStructuralEdit();
            },
            toggleViewLock: async (e) => {
              await this.toggleViewLock(e.columnCount, e.rowCount);
            },
            reload: async () => {
              await this.handleReloadMessage();
            },
          }),
          this.messageHandlers
        );
      }
      async handleMessage(e) {
        if (!(
          (this.workbook?.format === "csv" ||
            this.workbook?.format === "yaml-table") &&
          px(e.type)
        ))
          try {
            let n = this.getMessageHandlers()[e.type];
            await n(e);
          } catch (n) {
            await this.handleError(n);
          }
      }
      revealCell(e, n, r) {
        let i = this.getWorkingWorkbook();
        i &&
          (this.state = As(
            i,
            Yi(i, this.state, e, this.getSheetEntries()),
            n,
            r,
            this.getSheetEntries(),
          ));
      }
      getWorkingWorkbook() {
        if (!this.workbook) return ((this.workingWorkbookCache = null), null);
        let e = this.workingWorkbookCache;
        if (
          e &&
          e.workbook === this.workbook &&
          e.sheetEntries === this.workingSheetEntries &&
          e.pendingCellEdits === this.pendingCellEdits
        )
          return e.value;
        let n = Fu(
          this.workbook,
          this.workingSheetEntries,
          this.pendingCellEdits,
        );
        return (
          (this.workingWorkbookCache = {
            workbook: this.workbook,
            sheetEntries: this.workingSheetEntries,
            pendingCellEdits: this.pendingCellEdits,
            value: n,
          }),
          n
        );
      }
      invalidateWorkingWorkbookCache() {
        this.workingWorkbookCache = null;
      }
      getCurrentActiveSheetName() {
        return (
          this.getSheetEntries().find(
            (e) => e.key === this.getCurrentActiveSheetKey(),
          )?.sheet.name ?? null
        );
      }
      getLoadedSheetDataState(e) {
        return (
          (this.loadedSheetDataStates ??= new Map()),
          this.loadedSheetDataStates.get(e) ?? null
        );
      }
      setLoadedSheetDataState(e, n) {
        if (!n) {
          this.loadedSheetDataStates.delete(e);
          return;
        }
        this.loadedSheetDataStates.set(e, {
          mode: n.mode,
          range: n.range ? { ...n.range } : null,
        });
      }
      replaceSheetSnapshot(e, n) {
        if (!this.workbook) return !1;
        let r = this.workingSheetEntries.findIndex((i) => i.key === e);
        return r < 0
          ? !1
          : ((this.workingSheetEntries = this.workingSheetEntries.map((i, o) =>
              o === r ? { ...i, sheet: n } : i,
            )),
            (this.workbook = {
              ...this.workbook,
              sheets: this.workbook.sheets.map((i, o) => (o === r ? n : i)),
            }),
            this.invalidateWorkingWorkbookCache(),
            !0);
      }
      setAllLoadedSheetDataStatesFromWorkbook() {
        this.loadedSheetDataStates.clear();
        for (let e of this.getSheetEntries())
          this.setLoadedSheetDataState(e.key, {
            mode: "full",
            range: pR(e.sheet),
          });
      }
      isComplexPendingWorkbookStatePresent() {
        return (
          this.pendingSheetEdits.length > 0 || this.pendingViewEdits.length > 0
        );
      }
      canUseLazyWorkbookLoad(e) {
        if (this.document.loadWorkbookSnapshot) return !1;
        if (e) return !0;
        let n = this.document.getPendingState();
        return (
          this.pendingSheetEdits.length === 0 &&
          this.pendingViewEdits.length === 0 &&
          n.sheetEdits.length === 0 &&
          (n.viewEdits?.length ?? 0) === 0
        );
      }
      doesLoadedSheetDataSatisfyRequest(e, n) {
        let r = this.getLoadedSheetDataState(e);
        return r
          ? r.mode === "full"
            ? !0
            : n.mode === "full"
              ? !1
              : VF(r.range, n.range)
          : !1;
      }
      async ensureWorkbookSource() {
        if (this.workbookSource) return this.workbookSource;
        let e = await Ns.open(this.document.getReadUri());
        return ((this.workbookSource = e), e);
      }
      async fallbackToFullWorkbookLoad(e = {}) {
        let n = await iR({
          readUri: this.document.getReadUri(),
          loadSnapshot: this.document.loadWorkbookSnapshot?.bind(this.document),
          workbookUri: this.workbookUri,
          clearPendingEdits: e.clearPendingEdits ?? !1,
          currentPanelState: this.state,
          pendingCellEdits: this.pendingCellEdits,
          pendingSheetEdits: this.pendingSheetEdits,
          pendingViewEdits: this.pendingViewEdits,
          documentPendingState: this.document.getPendingState(),
          documentHasPendingEdits:
            (e.clearPendingEdits ?? !1) ? !1 : this.document.hasPendingEdits(),
          canUndoStructuralEdits: this.sheetUndoStack.length > 0,
          canRedoStructuralEdits: this.sheetRedoStack.length > 0,
        });
        ((this.workbook = n.workbook),
          (this.workingSheetEntries = n.workingSheetEntries),
          (this.pendingCellEdits = n.pendingCellEdits),
          (this.pendingSheetEdits = n.pendingSheetEdits),
          (this.pendingViewEdits = n.pendingViewEdits),
          (this.nextNewSheetId = n.nextNewSheetId),
          e.clearPendingEdits && this.getActiveSheetDataRequestsMap().clear(),
          this.loadedSheetDataStates.clear(),
          this.setAllLoadedSheetDataStatesFromWorkbook(),
          (this.workbookSource = null),
          (this.state = n.panelState),
          this.invalidateWorkingWorkbookCache(),
          e.clearPendingEdits &&
            ((this.sheetUndoStack.length = 0),
            (this.sheetRedoStack.length = 0),
            (this.hasWarnedPendingExternalChange = !1),
            (this.hasPendingExternalWorkbookChange = !1)),
          (this.panel.title = n.renderModel.title),
          await this.render(n.renderModel, {
            silent: e.silent ?? !0,
            clearPendingEdits: e.clearPendingEdits ?? !1,
            useModelSelection: !0,
            replacePendingEdits:
              (e.clearPendingEdits ?? !1) || n.pendingCellEdits.length === 0
                ? void 0
                : n.pendingCellEdits,
          }));
      }
      async hydrateSheetSnapshotForRequest(e, n) {
        let r = performance.now();
        if (this.doesLoadedSheetDataSatisfyRequest(e, n)) return !1;
        if (this.isComplexPendingWorkbookStatePresent())
          return (
            pe("hydrateSheetSnapshotForRequest:fallbackToFullLoad", {
              panelId: this.panelId,
              sheetKey: e,
              durationMs: Number((performance.now() - r).toFixed(2)),
              reason: "complexPendingWorkbookState",
              ...Hr(n),
              ...jr(this.getLoadedSheetDataState(e)),
            }),
            await this.fallbackToFullWorkbookLoad({
              silent: !0,
              clearPendingEdits: !1,
            }),
            !0
          );
        let i = this.findSheetEntry(e);
        if (!i) return !1;
        pe("hydrateSheetSnapshotForRequest:start", {
          panelId: this.panelId,
          sheetKey: e,
          sheetName: i.sheet.name,
          ...Hr(n),
          ...jr(this.getLoadedSheetDataState(e)),
          ...Jn(i.sheet),
        });
        let s = (await this.ensureWorkbookSource()).hydrateSheet(i.sheet.name, {
          mode: n.mode,
          range: n.mode === "window" ? (n.range ?? qu()) : null,
        });
        return this.replaceSheetSnapshot(e, s.sheet)
          ? (this.setLoadedSheetDataState(e, s.loadState),
            pe("hydrateSheetSnapshotForRequest:done", {
              panelId: this.panelId,
              sheetKey: e,
              sheetName: i.sheet.name,
              durationMs: Number((performance.now() - r).toFixed(2)),
              ...Hr(n),
              ...jr(s.loadState),
              ...Jn(s.sheet),
            }),
            !0)
          : (pe("hydrateSheetSnapshotForRequest:no-op", {
              panelId: this.panelId,
              sheetKey: e,
              sheetName: i.sheet.name,
              durationMs: Number((performance.now() - r).toFixed(2)),
              ...Hr(n),
              ...jr(s.loadState),
              ...Jn(s.sheet),
            }),
            !1);
      }
      async loadLazyWorkbookSession(e) {
        let n = await Ns.open(this.document.getReadUri()),
          r = this.getCurrentActiveSheetName(),
          i = BF(n, r),
          o = i ? n.hydrateSheet(i, { mode: "window", range: qu() }) : null,
          s = n.createWorkbookShell(i, o?.sheet),
          a = Eh({
            workbook: s,
            workbookUri: this.workbookUri,
            clearPendingEdits: e,
            currentPanelState: OF(s, i, this.state),
            pendingCellEdits: this.pendingCellEdits,
            pendingSheetEdits: this.pendingSheetEdits,
            pendingViewEdits: this.pendingViewEdits,
            documentPendingState: this.document.getPendingState(),
            documentHasPendingEdits: e ? !1 : this.document.hasPendingEdits(),
            canUndoStructuralEdits: this.sheetUndoStack.length > 0,
            canRedoStructuralEdits: this.sheetRedoStack.length > 0,
          }),
          l = new Map();
        if (o) {
          let u = a.workingSheetEntries.find((c) => c.sheet.name === i);
          u && l.set(u.key, o.loadState);
        }
        return { session: a, workbookSource: n, loadedSheetDataStates: l };
      }
      async handleSearchMessage(e) {
        let n = this.getCurrentActiveSheetKey();
        n &&
          (await this.hydrateSheetSnapshotForRequest(n, {
            mode: "full",
            range: null,
          }));
        let r = this.getWorkingWorkbook();
        if (!r) return;
        let i = Sx(this.getSheetEntries(), this.state, e, {
          pendingEdits: this.pendingCellEdits,
        });
        if (i.status === "invalid-pattern") {
          await this.postSearchResult({
            type: "searchResult",
            status: "invalid-pattern",
            scope: e.scope,
            message: Pt().invalidSearchPattern,
          });
          return;
        }
        if (i.status === "no-match" || !i.match) {
          await this.postSearchResult({
            type: "searchResult",
            status: "no-match",
            scope: e.scope,
            message: Pt().noSearchMatches,
          });
          return;
        }
        ((this.state = As(
          r,
          this.state,
          i.match.rowNumber,
          i.match.columnNumber,
          this.getSheetEntries(),
        )),
          await this.postSearchResult({
            type: "searchResult",
            status: "matched",
            scope: e.scope,
            match: i.match,
            matchCount: i.matchCount,
            matchIndex: i.matchIndex,
          }));
      }
      async handleGotoCellMessage(e) {
        if (!this.getWorkingWorkbook()) return;
        let n = yx(
          this.getSheetEntries(),
          this.getCurrentActiveSheetKey(),
          e.reference,
        );
        if (!n) {
          await Sn.window.showInformationMessage(Pt().invalidCellReference);
          return;
        }
        (await this.hydrateSheetSnapshotForRequest(n.sheetKey, {
          mode: "window",
          range: UF({ rowNumber: n.rowNumber, columnNumber: n.columnNumber }),
        }),
          this.revealCell(n.sheetKey, n.rowNumber, n.columnNumber),
          await this.render());
      }
      async handleSetPendingEditsMessage(e) {
        if (!this.workbook) return;
        let n = e.edits.flatMap((r) => {
          let i = this.getSheetEntries().find(
            (o) => o.key === r.sheetKey,
          )?.sheet;
          return i
            ? [
                {
                  sheetName: i.name,
                  rowNumber: r.rowNumber,
                  columnNumber: r.columnNumber,
                  value: r.value,
                },
              ]
            : [];
        });
        ((this.pendingCellEdits = n),
          await this.controller.onPendingStateChanged(
            this.createPendingState(),
          ),
          this.document.hasPendingEdits() ||
            ((this.hasWarnedPendingExternalChange = !1),
            this.hasPendingExternalWorkbookChange &&
              ((this.hasPendingExternalWorkbookChange = !1),
              await this.enqueueReload({ clearPendingEdits: !0 }))));
      }
      async handleReloadMessage() {
        if (this.document.hasPendingEdits()) {
          await this.controller.onRequestRevert();
          return;
        }
        if (this.document.refreshSource) {
          await this.document.refreshSource();
          return;
        }
        await this.enqueueReload({ clearPendingEdits: !0 });
      }
      async commitSavedState() {
        let e = performance.now();
        if (
          (pe("commitSavedState:start", {
            panelId: this.panelId,
            hasWorkbook: !!this.workbook,
            activeSheetKey: this.getCurrentActiveSheetKey(),
            ...we(this.createPendingState()),
          }),
          !this.workbook)
        ) {
          (await this.enqueueReload({ silent: !0, clearPendingEdits: !0 }),
            pe("commitSavedState:reloaded", {
              panelId: this.panelId,
              durationMs: Number((performance.now() - e).toFixed(2)),
              activeSheetKey: this.getCurrentActiveSheetKey(),
            }));
          return;
        }
        ((this.savedCellDrafts = Rs(
          this.document.getSavedState().cellEdits,
          this.workingSheetEntries,
        )),
          (this.workbookSource = null),
          this.document.hasPendingEdits() ||
            ((this.hasWarnedPendingExternalChange = !1),
            (this.hasPendingExternalWorkbookChange = !1)),
          await this.render(void 0, {
            silent: !0,
            replacePendingEdits: this.pendingCellEdits,
            useModelSelection: !0,
          }),
          pe("commitSavedState:done", {
            panelId: this.panelId,
            durationMs: Number((performance.now() - e).toFixed(2)),
            activeSheetKey: this.getCurrentActiveSheetKey(),
            ...we(this.createPendingState()),
          }));
      }
      async confirmSaveIfNeeded() {
        if (
          !this.hasPendingExternalWorkbookChange ||
          !this.document.hasPendingEdits()
        )
          return !0;
        let e = Pt(),
          n = e.externalChangesSaveAnyway,
          r = e.externalChangesReload,
          i = await Sn.window.showWarningMessage(
            e.externalChangesSavePrompt,
            { modal: !0 },
            n,
            r,
          );
        return i === n
          ? !0
          : (i === r && (await this.controller.onRequestRevert()), !1);
      }
      async requestDocumentSave() {
        if (!this.document.hasPendingEdits()) return;
        let e = performance.now();
        if (
          (pe("requestDocumentSave:start", {
            panelId: this.panelId,
            activeSheetKey: this.getCurrentActiveSheetKey(),
            hasPendingExternalWorkbookChange:
              this.hasPendingExternalWorkbookChange,
            ...we(this.createPendingState()),
          }),
          !(await t.confirmDocumentSave(this.document)))
        ) {
          (pe("requestDocumentSave:cancelled", {
            panelId: this.panelId,
            durationMs: Number((performance.now() - e).toFixed(2)),
            activeSheetKey: this.getCurrentActiveSheetKey(),
            hasPendingExternalWorkbookChange:
              this.hasPendingExternalWorkbookChange,
          }),
            this.document.hasPendingEdits() &&
              (await this.render(void 0, {
                silent: !0,
                useModelSelection: !0,
                replacePendingEdits: this.pendingCellEdits,
              })));
          return;
        }
        this.document.hasPendingEdits() &&
          (t.allowNextConfirmedSave(this.document),
          await this.controller.onRequestSave(),
          pe("requestDocumentSave:dispatched", {
            panelId: this.panelId,
            durationMs: Number((performance.now() - e).toFixed(2)),
            activeSheetKey: this.getCurrentActiveSheetKey(),
            ...we(this.createPendingState()),
          }));
      }
      async handleDocumentSave() {
        let e = performance.now();
        if (
          (pe("handleDocumentSave:start", {
            panelId: this.panelId,
            activeSheetKey: this.getCurrentActiveSheetKey(),
            hasPendingExternalWorkbookChange:
              this.hasPendingExternalWorkbookChange,
            ...we(this.createPendingState()),
          }),
          (this.isSavingDocument = !1),
          this.noteLocalSaveCompletion(),
          this.hasPendingExternalWorkbookChange &&
            !this.document.hasPendingEdits())
        ) {
          ((this.hasPendingExternalWorkbookChange = !1),
            await this.enqueueReload({ silent: !0, clearPendingEdits: !0 }),
            pe("handleDocumentSave:reloaded", {
              panelId: this.panelId,
              durationMs: Number((performance.now() - e).toFixed(2)),
              activeSheetKey: this.getCurrentActiveSheetKey(),
            }));
          return;
        }
        (await this.commitSavedState(),
          pe("handleDocumentSave:done", {
            panelId: this.panelId,
            durationMs: Number((performance.now() - e).toFixed(2)),
            activeSheetKey: this.getCurrentActiveSheetKey(),
            ...we(this.createPendingState()),
          }));
      }
      startDocumentSave() {
        ((this.isSavingDocument = !0),
          this.clearAutoRefreshTimer(),
          (this.suppressAutoRefreshUntil = Number.POSITIVE_INFINITY),
          pe("startDocumentSave", {
            panelId: this.panelId,
            activeSheetKey: this.getCurrentActiveSheetKey(),
            ...we(this.createPendingState()),
          }));
      }
      cancelDocumentSave() {
        ((this.isSavingDocument = !1),
          this.clearAutoRefreshTimer(),
          (this.suppressAutoRefreshUntil = Date.now() + 1500),
          pe("cancelDocumentSave", {
            panelId: this.panelId,
            activeSheetKey: this.getCurrentActiveSheetKey(),
            ...we(this.createPendingState()),
          }));
      }
      getSheetEntries() {
        return this.workingSheetEntries;
      }
      getCurrentActiveSheetKey() {
        return this.state?.activeSheetKey ?? null;
      }
      getActiveSheetDataRequestsMap() {
        return (
          (this.activeSheetDataRequests ??= new Map()),
          this.activeSheetDataRequests
        );
      }
      getActiveSheetDataRequestSyncsMap() {
        return (
          (this.activeSheetDataRequestSyncs ??= new Map()),
          this.activeSheetDataRequestSyncs
        );
      }
      createDefaultActiveSheetDataRequest(e) {
        return e.autoFilter
          ? { mode: "full" }
          : {
              mode: "window",
              range:
                e.rowCount <= 0 || e.columnCount <= 0
                  ? null
                  : {
                      startRow: 1,
                      endRow: Math.min(200, e.rowCount),
                      startColumn: 1,
                      endColumn: Math.min(200, e.columnCount),
                    },
            };
      }
      areActiveSheetDataRequestsEqual(e, n) {
        return !e || !n
          ? e === n
          : e.mode !== n.mode
            ? !1
            : e.mode === "full"
              ? !0
              : e.range?.startRow === n.range?.startRow &&
                e.range?.endRow === n.range?.endRow &&
                e.range?.startColumn === n.range?.startColumn &&
                e.range?.endColumn === n.range?.endColumn;
      }
      pruneActiveSheetDataRequests() {
        let e = new Set(this.workingSheetEntries.map((r) => r.key)),
          n = this.getActiveSheetDataRequestsMap();
        for (let r of n.keys()) e.has(r) || n.delete(r);
        for (let r of this.loadedSheetDataStates.keys())
          e.has(r) || this.loadedSheetDataStates.delete(r);
      }
      getActiveSheetDataRequest(e, n) {
        let r = this.getActiveSheetDataRequestsMap(),
          i = r.get(e);
        if (i?.mode === "full") return i;
        if (
          this.workbook?.format === "csv" ||
          this.workbook?.format === "yaml-table" ||
          n.autoFilter
        ) {
          let s = { mode: "full" };
          return (r.set(e, s), s);
        }
        if (i) return i;
        let o = this.createDefaultActiveSheetDataRequest(n);
        return (r.set(e, o), o);
      }
      setActiveSheetDataRequest(e, n) {
        let i = this.findSheetEntry(e)?.sheet,
          o =
            n.mode === "full"
              ? { mode: "full" }
              : n.range
                ? { mode: "window", range: n.range }
                : i
                  ? this.createDefaultActiveSheetDataRequest(i)
                  : { mode: "window", range: null };
        return (this.getActiveSheetDataRequestsMap().set(e, o), o);
      }
      async synchronizeActiveSheetDataRequest(e) {
        let n = this.getActiveSheetDataRequestSyncsMap(),
          r = n.get(e);
        if (r) {
          await r;
          return;
        }
        let i = (async () => {
          let o = performance.now(),
            s = !1,
            a = this.findSheetEntry(e);
          for (
            pe("synchronizeActiveSheetDataRequest:start", {
              panelId: this.panelId,
              sheetKey: e,
              activeSheetKey: this.getCurrentActiveSheetKey(),
              ...Hr(a ? this.getActiveSheetDataRequest(e, a.sheet) : null),
              ...jr(this.getLoadedSheetDataState(e)),
            });
            ;
          ) {
            if (
              !this.getWorkingWorkbook() ||
              e !== this.getCurrentActiveSheetKey()
            )
              return;
            let l = this.findSheetEntry(e);
            if (!l) return;
            let u = this.getActiveSheetDataRequest(e, l.sheet),
              c = await this.hydrateSheetSnapshotForRequest(e, u);
            if (
              ((s = s || c),
              !this.getWorkingWorkbook() ||
                e !== this.getCurrentActiveSheetKey())
            )
              return;
            let d = this.findSheetEntry(e);
            if (!d) return;
            let f = this.getActiveSheetDataRequest(e, d.sheet);
            if (this.doesLoadedSheetDataSatisfyRequest(e, f)) {
              (s &&
                (await this.render(void 0, {
                  silent: !0,
                  reuseActiveSheetData: !0,
                  useModelSelection: !1,
                  activeSheetOnly: !0,
                })),
                pe("synchronizeActiveSheetDataRequest:done", {
                  panelId: this.panelId,
                  sheetKey: e,
                  durationMs: Number((performance.now() - o).toFixed(2)),
                  didHydrateLatestRequest: s,
                  ...Hr(f),
                  ...jr(this.getLoadedSheetDataState(e)),
                }));
              return;
            }
            if (!c && this.areActiveSheetDataRequestsEqual(u, f)) {
              pe("synchronizeActiveSheetDataRequest:stalled", {
                panelId: this.panelId,
                sheetKey: e,
                durationMs: Number((performance.now() - o).toFixed(2)),
                didHydrateLatestRequest: s,
                ...Hr(f),
                ...jr(this.getLoadedSheetDataState(e)),
              });
              return;
            }
          }
        })().finally(() => {
          n.delete(e);
        });
        (n.set(e, i), await i);
      }
      projectRenderModelForWebview(e) {
        let n =
          this.findSheetEntry(e.activeSheet.key) ??
          this.getActiveSheetEntry() ??
          null;
        if (!n) return e;
        this.pruneActiveSheetDataRequests();
        let r = Jx(e, this.getActiveSheetDataRequest(n.key, n.sheet));
        return (
          this.csvColumnWidths &&
            (r.activeSheet.columnWidths = this.csvColumnWidths),
          r
        );
      }
      applyLoadedSheetDataStateToRenderModel(e) {
        let n = this.getLoadedSheetDataState(e.activeSheet.key);
        return n
          ? {
              ...e,
              activeSheet: {
                ...e.activeSheet,
                dataMode: n.mode,
                loadedRange: n.mode === "full" ? pR(e.activeSheet) : n.range,
              },
            }
          : e;
      }
      createPendingState() {
        return zx(
          this.pendingCellEdits,
          this.pendingSheetEdits,
          this.pendingViewEdits,
        );
      }
      clearAutoRefreshTimer() {
        this.autoRefreshTimer &&
          (clearTimeout(this.autoRefreshTimer),
          (this.autoRefreshTimer = void 0));
      }
      noteLocalSaveCompletion() {
        ((this.suppressAutoRefreshUntil =
          Date.now() + t.LOCAL_SAVE_AUTO_REFRESH_DELAY_MS),
          (this.ignoredAutoRefreshTriggerCount = Math.max(
            this.ignoredAutoRefreshTriggerCount,
            t.LOCAL_SAVE_IGNORED_REFRESH_EVENTS,
          )),
          (this.ignoredAutoRefreshUntil = Math.max(
            this.ignoredAutoRefreshUntil,
            Date.now() + t.LOCAL_SAVE_AUTO_REFRESH_DELAY_MS,
          )),
          this.clearAutoRefreshTimer());
      }
      shouldIgnoreAutoRefreshTrigger() {
        return this.ignoredAutoRefreshTriggerCount <= 0
          ? !1
          : Date.now() > this.ignoredAutoRefreshUntil
            ? ((this.ignoredAutoRefreshTriggerCount = 0),
              (this.ignoredAutoRefreshUntil = 0),
              !1)
            : ((this.ignoredAutoRefreshTriggerCount -= 1),
              this.ignoredAutoRefreshTriggerCount === 0 &&
                (this.ignoredAutoRefreshUntil = 0),
              !0);
      }
      captureStructuralSnapshot() {
        return {
          ...Kx(
            this.state,
            this.workingSheetEntries,
            this.pendingCellEdits,
            this.pendingSheetEdits,
            this.pendingViewEdits,
          ),
          loadedSheetDataStates: new Map(this.loadedSheetDataStates),
        };
      }
      restoreStructuralSnapshot(e) {
        let n = Hx(e);
        (e.loadedSheetDataStates &&
          (this.loadedSheetDataStates = new Map(e.loadedSheetDataStates)),
          (this.state = n.state),
          (this.workingSheetEntries = n.sheetEntries),
          (this.pendingCellEdits = n.pendingCellEdits),
          (this.pendingSheetEdits = n.pendingSheetEdits),
          (this.pendingViewEdits = n.pendingViewEdits));
      }
      async commitStructuralMutation(
        e,
        {
          resetPendingHistory: n = !0,
          activeSheetAlignmentRenderPatch: r,
        } = {},
      ) {
        let i = this.captureStructuralSnapshot();
        (e(), (this.workingSheetEntries = xs(this.workingSheetEntries)));
        let o = this.captureStructuralSnapshot();
        (this.sheetUndoStack.push({
          before: i,
          after: o,
          resetPendingHistory: n,
        }),
          (this.sheetRedoStack.length = 0),
          await this.syncPendingState(),
          await this.render(void 0, {
            useModelSelection: !0,
            replacePendingEdits: this.pendingCellEdits,
            resetPendingHistory: n,
            ...(r ? { activeSheetAlignmentRenderPatch: r } : {}),
          }));
      }
      getStructuralBaselineSheetSnapshot(e) {
        if (this.workbook) {
          if (this.pendingSheetEdits.length === 0) {
            let n = /^sheet:(\d+)$/.exec(e),
              r = n ? Number(n[1]) : Number.NaN;
            return Number.isInteger(r) ? this.workbook.sheets[r] : void 0;
          }
          return Lu(this.workbook, {
            cellEdits: [],
            sheetEdits: this.pendingSheetEdits,
            viewEdits: [],
          }).sheetEntries.find((n) => n.key === e)?.sheet;
        }
      }
      createSheetFreezePaneEdit(e) {
        return e.freezePane
          ? {
              columnCount: e.freezePane.columnCount,
              rowCount: e.freezePane.rowCount,
            }
          : null;
      }
      findPendingViewEdit(e) {
        return this.pendingViewEdits.find((n) => n.sheetKey === e);
      }
      ensurePendingViewEdit(e) {
        let n = this.findPendingViewEdit(e.key);
        if (n)
          return (
            (n.sheetName = e.sheet.name),
            (n.freezePane = this.createSheetFreezePaneEdit(e.sheet)),
            n
          );
        let r = {
          sheetKey: e.key,
          sheetName: e.sheet.name,
          freezePane: this.createSheetFreezePaneEdit(e.sheet),
        };
        return ((this.pendingViewEdits = [...this.pendingViewEdits, r]), r);
      }
      cleanupPendingViewEdit(e, n) {
        let r = this.findPendingViewEdit(e.key);
        if (!r) return;
        if (
          !bh(n?.freezePane ?? null, e.sheet.freezePane ?? null) ||
          r.autoFilter !== void 0 ||
          r.columnWidths !== void 0 ||
          r.rowHeights !== void 0 ||
          r.cellAlignments !== void 0 ||
          r.rowAlignments !== void 0 ||
          r.columnAlignments !== void 0
        ) {
          ((r.sheetName = e.sheet.name),
            (r.freezePane = this.createSheetFreezePaneEdit(e.sheet)));
          return;
        }
        this.pendingViewEdits = this.pendingViewEdits.filter(
          (o) => o.sheetKey !== e.key,
        );
      }
      updatePendingAlignmentEditKeys(e, n, r, i, o) {
        if (o.size === 0) {
          (delete e[n], delete e[r]);
          return;
        }
        ((e[n] = i), (e[r] = [...o].sort((s, a) => s.localeCompare(a))));
      }
      syncPendingAlignmentViewEdit(e, n, r, i) {
        let o = this.getStructuralBaselineSheetSnapshot(e.key),
          s = this.ensurePendingViewEdit(e),
          a = () => {
            pe("syncPendingAlignmentViewEdit", {
              perfTraceId: i ?? null,
              target: n,
              selection: r,
              dirtyCellAlignmentKeyCount: s.dirtyCellAlignmentKeys?.length ?? 0,
              dirtyRowAlignmentKeyCount: s.dirtyRowAlignmentKeys?.length ?? 0,
              dirtyColumnAlignmentKeyCount:
                s.dirtyColumnAlignmentKeys?.length ?? 0,
              ...Jn(e.sheet),
            });
          },
          l = new Set(s.dirtyCellAlignmentKeys ?? []),
          u = new Set(s.dirtyRowAlignmentKeys ?? []),
          c = new Set(s.dirtyColumnAlignmentKeys ?? []),
          d = (f, m, h, p) => {
            if (bn(h, p)) {
              f.delete(m);
              return;
            }
            f.add(m);
          };
        if (n === "cell" || n === "range") {
          for (let f = r.startRow; f <= r.endRow; f += 1)
            for (let m = r.startColumn; m <= r.endColumn; m += 1) {
              let h = Z(f, m);
              d(l, h, o?.cellAlignments?.[h], e.sheet.cellAlignments?.[h]);
            }
          (this.updatePendingAlignmentEditKeys(
            s,
            "cellAlignments",
            "dirtyCellAlignmentKeys",
            e.sheet.cellAlignments,
            l,
          ),
            this.cleanupPendingViewEdit(e, o),
            a());
          return;
        }
        if (n === "row") {
          for (let f = r.startRow; f <= r.endRow; f += 1) {
            let m = String(f);
            d(u, m, o?.rowAlignments?.[m], e.sheet.rowAlignments?.[m]);
          }
          (this.updatePendingAlignmentEditKeys(
            s,
            "rowAlignments",
            "dirtyRowAlignmentKeys",
            e.sheet.rowAlignments,
            u,
          ),
            this.cleanupPendingViewEdit(e, o),
            a());
          return;
        }
        for (let f = r.startColumn; f <= r.endColumn; f += 1) {
          let m = String(f);
          d(c, m, o?.columnAlignments?.[m], e.sheet.columnAlignments?.[m]);
        }
        (this.updatePendingAlignmentEditKeys(
          s,
          "columnAlignments",
          "dirtyColumnAlignmentKeys",
          e.sheet.columnAlignments,
          c,
        ),
          this.cleanupPendingViewEdit(e, o),
          a());
      }
      syncPendingSheetViewEdit(e) {
        let n = this.findSheetEntry(e);
        if (!n) {
          this.pendingViewEdits = this.pendingViewEdits.filter(
            (m) => m.sheetKey !== e,
          );
          return;
        }
        let r = this.getStructuralBaselineSheetSnapshot(e),
          i = !bh(r?.freezePane ?? null, n.sheet.freezePane ?? null),
          o = !wh(r?.autoFilter ?? null, n.sheet.autoFilter ?? null),
          s = !Fx(r?.rowHeights, n.sheet.rowHeights),
          a = !Wx(r?.columnWidths, n.sheet.columnWidths),
          l = !Lx(r?.cellAlignments, n.sheet.cellAlignments),
          u = !$x(r?.rowAlignments, n.sheet.rowAlignments),
          c = !Ux(r?.columnAlignments, n.sheet.columnAlignments);
        if (!i && !o && !a && !s && !l && !u && !c) {
          this.pendingViewEdits = this.pendingViewEdits.filter(
            (m) => m.sheetKey !== e,
          );
          return;
        }
        let d = {
            sheetKey: e,
            sheetName: n.sheet.name,
            freezePane: n.sheet.freezePane
              ? {
                  columnCount: n.sheet.freezePane.columnCount,
                  rowCount: n.sheet.freezePane.rowCount,
                }
              : null,
            ...(o ? { autoFilter: wn(n.sheet.autoFilter) } : {}),
            ...(a ? { columnWidths: n.sheet.columnWidths } : {}),
            ...(s ? { rowHeights: n.sheet.rowHeights } : {}),
            ...(l ? { cellAlignments: n.sheet.cellAlignments } : {}),
            ...(u ? { rowAlignments: n.sheet.rowAlignments } : {}),
            ...(c ? { columnAlignments: n.sheet.columnAlignments } : {}),
          },
          f = this.pendingViewEdits.findIndex((m) => m.sheetKey === e);
        if (f >= 0) {
          this.pendingViewEdits = this.pendingViewEdits.map((m, h) =>
            h === f ? d : m,
          );
          return;
        }
        this.pendingViewEdits = [...this.pendingViewEdits, d];
      }
      findSheetEntry(e) {
        return this.getSheetEntries().find((n) => n.key === e);
      }
      getActiveSheetEntry() {
        return this.getSheetEntries().find(
          (e) => e.key === this.getCurrentActiveSheetKey(),
        );
      }
      getEditableActiveSheetEntry() {
        let e = this.getWorkingWorkbook(),
          n = this.getActiveSheetEntry();
        return !e || e.isReadonly || !n ? null : n;
      }
      getNextWorkingSheetKey() {
        let e = `sheet:new:${this.nextNewSheetId}`;
        return ((this.nextNewSheetId += 1), e);
      }
      validateSheetName(e, n) {
        return vx(e, this.workingSheetEntries, Pt(), n);
      }
      validateOptionalPositiveNumber(e, n) {
        let r = e.trim();
        if (r.length === 0) return;
        let i = Number(r);
        if (!Number.isFinite(i) || i <= 0) return n;
      }
      isValidSheetDimensionTarget(e, n) {
        return Number.isInteger(e) && e >= 1 && e <= n;
      }
      async promptPendingDimensionValue({
        currentValue: e,
        prompt: n,
        title: r,
        invalidMessage: i,
        normalize: o,
      }) {
        let s = await Sn.window.showInputBox({
          prompt: n,
          title: r,
          value: e === null ? "" : String(e),
          validateInput: (l) => this.validateOptionalPositiveNumber(l, i),
        });
        if (s === void 0) return;
        let a = s.trim();
        return a.length === 0 ? null : o(Number(a));
      }
      async commitPendingActiveSheetDimensionValue(e) {
        await this.commitStructuralMutation(
          () => {
            let n = this.getActiveSheetEntry();
            n && ((n.sheet = e(n.sheet)), this.syncPendingSheetViewEdit(n.key));
          },
          { resetPendingHistory: !1 },
        );
      }
      updatePendingRename(e, n, r) {
        let i = this.pendingSheetEdits.find(
          (s) => s.type === "addSheet" && s.sheetKey === e,
        );
        if (i?.type === "addSheet") {
          ((i.sheetName = r),
            (this.pendingSheetEdits = this.pendingSheetEdits.filter(
              (s) => !(s.type === "renameSheet" && s.sheetKey === e),
            )));
          return;
        }
        let o = this.pendingSheetEdits.find(
          (s) => s.type === "renameSheet" && s.sheetKey === e,
        );
        if (o?.type === "renameSheet") {
          o.nextSheetName = r;
          return;
        }
        this.pendingSheetEdits = [
          ...this.pendingSheetEdits,
          { type: "renameSheet", sheetKey: e, sheetName: n, nextSheetName: r },
        ];
      }
      updatePendingGridEditRename(e, n) {
        this.pendingSheetEdits = this.pendingSheetEdits.map((r) =>
          vs(r) && r.sheetKey === e ? { ...r, sheetName: n } : r,
        );
      }
      setActiveSheetSelection(e, n) {
        let r = this.getWorkingWorkbook(),
          i = this.getCurrentActiveSheetKey();
        !r ||
          !i ||
          (this.state = As(
            r,
            { ...this.state, activeSheetKey: i },
            e,
            n,
            this.getSheetEntries(),
          ));
      }
      getCommentEditTarget(e, n) {
        if (!Number.isInteger(e) || !Number.isInteger(n) || e < 1 || n < 1)
          return null;
        let r = this.getEditableActiveSheetEntry();
        return r
          ? {
              entry: r,
              currentComment: r.sheet.cells[Z(e, n)]?.comment ?? null,
            }
          : null;
      }
      async showCommentPendingEditsBlockedMessage() {
        await Sn.window.showWarningMessage(Pt().commentBlockedByPendingEdits);
      }
      async saveCommentEdits(e) {
        if (e.length === 0) return;
        let n = this.document.uri,
          r = this.document.uri;
        (await Xr(() => $F(n, r, e), { workbookUri: r }),
          this.noteLocalSaveCompletion(),
          await this.enqueueReload({ silent: !0, clearPendingEdits: !0 }));
      }
      async saveCellComment(e, n, r) {
        let i = this.getCommentEditTarget(e, n);
        if (!i) return;
        if (this.document.hasPendingEdits()) {
          await this.showCommentPendingEditsBlockedMessage();
          return;
        }
        let o = r !== null && r.trim().length === 0 ? null : r;
        if ((i.currentComment?.text ?? null) === o) return;
        let s = {
          sheetName: i.entry.sheet.name,
          rowNumber: e,
          columnNumber: n,
          text: o,
        };
        (o !== null &&
          i.currentComment?.author &&
          (s.author = i.currentComment.author),
          await this.saveCommentEdits([s]));
      }
      async deleteCellComment(e, n) {
        this.getCommentEditTarget(e, n)?.currentComment &&
          (await this.saveCellComment(e, n, null));
      }
      async promptPendingColumnWidth(e) {
        let n = this.getEditableActiveSheetEntry();
        if (!n || !this.isValidSheetDimensionTarget(e, n.sheet.columnCount))
          return;
        let r = Pt(),
          o = (this.csvColumnWidths ?? n.sheet.columnWidths)?.[e - 1] ?? null,
          s = await this.promptPendingDimensionValue({
            currentValue: o,
            prompt: r.setColumnWidthPrompt,
            title: r.setColumnWidthTitle,
            invalidMessage: r.invalidColumnWidth,
            normalize: fR,
          });
        s !== void 0 && (await this.setPendingColumnWidth(e, s));
      }
      async promptPendingRowHeight(e) {
        let n = this.getEditableActiveSheetEntry();
        if (!n || !this.isValidSheetDimensionTarget(e, n.sheet.rowCount))
          return;
        let r = Pt(),
          i = n.sheet.rowHeights?.[String(e)] ?? null,
          o = await this.promptPendingDimensionValue({
            currentValue: i,
            prompt: r.setRowHeightPrompt,
            title: r.setRowHeightTitle,
            invalidMessage: r.invalidRowHeight,
            normalize: mR,
          });
        o !== void 0 && (await this.setPendingRowHeight(e, o));
      }
      async setPendingColumnWidth(e, n) {
        let r = this.getEditableActiveSheetEntry();
        if (!r || !this.isValidSheetDimensionTarget(e, r.sheet.columnCount))
          return;
        let i = this.csvColumnWidths ?? r.sheet.columnWidths,
          o = hR(i?.[e - 1] ?? null, n, fR);
        if (o === void 0) return;
        let s = Ox(i, e, o);
        if (this.workbook?.format === "csv") {
          ((this.csvColumnWidths = s),
            this.controller.csvColumnLayout?.save(s),
            await this.render(void 0, { activeSheetOnly: !0 }));
          return;
        }
        await this.commitPendingActiveSheetDimensionValue((a) => ({
          ...a,
          columnWidths: s,
        }));
      }
      async setPendingRowHeight(e, n) {
        let r = this.getEditableActiveSheetEntry();
        if (!r || !this.isValidSheetDimensionTarget(e, r.sheet.rowCount))
          return;
        let i = hR(r.sheet.rowHeights?.[String(e)] ?? null, n, mR);
        i !== void 0 &&
          (await this.commitPendingActiveSheetDimensionValue((o) => ({
            ...o,
            rowHeights: Bx(o.rowHeights, e, i),
          })));
      }
      async setPendingAlignment(e, n, r, i) {
        let o = performance.now(),
          s = this.getWorkingWorkbook(),
          a = this.getActiveSheetEntry();
        if (!s || s.isReadonly || !a || (!r.horizontal && !r.vertical)) return;
        let l = {
            ...(r.horizontal ? { horizontal: r.horizontal } : {}),
            ...(r.vertical ? { vertical: r.vertical } : {}),
          },
          u = {
            startRow: Math.min(n.startRow, n.endRow),
            endRow: Math.max(n.startRow, n.endRow),
            startColumn: Math.min(n.startColumn, n.endColumn),
            endColumn: Math.max(n.startColumn, n.endColumn),
          };
        if (!(
          Number.isInteger(u.startRow) &&
          Number.isInteger(u.endRow) &&
          Number.isInteger(u.startColumn) &&
          Number.isInteger(u.endColumn) &&
          u.startRow >= 1 &&
          u.startColumn >= 1 &&
          u.endRow <= a.sheet.rowCount &&
          u.endColumn <= a.sheet.columnCount
        ))
          return;
        let d = u.startColumn === 1 && u.endColumn === a.sheet.columnCount,
          f = u.startRow === 1 && u.endRow === a.sheet.rowCount;
        if (
          (e === "cell" &&
            (u.startRow !== u.endRow || u.startColumn !== u.endColumn)) ||
          (e === "row" && !d) ||
          (e === "column" && !f)
        )
          return;
        pe("setPendingAlignment:start", {
          perfTraceId: i ?? null,
          target: e,
          selection: u,
          alignment: l,
          ...Jn(a.sheet),
          ...we(this.createPendingState()),
        });
        let m = Vx(a.sheet, e, u, l);
        if (
          (pe("setPendingAlignment:preview", {
            perfTraceId: i ?? null,
            durationMs: Number((performance.now() - o).toFixed(2)),
            sheetChanged: m !== a.sheet,
            ...Jn(m),
          }),
          m !== a.sheet)
        ) {
          this.activePerfTraceId = i ?? null;
          try {
            await this.commitStructuralMutation(
              () => {
                let h = this.getActiveSheetEntry();
                h &&
                  ((h.sheet = m),
                  this.syncPendingAlignmentViewEdit(h, e, u, i));
              },
              {
                resetPendingHistory: !1,
                activeSheetAlignmentRenderPatch: Yx(a.key, e, u),
              },
            );
          } finally {
            (pe("setPendingAlignment:done", {
              perfTraceId: i ?? null,
              totalDurationMs: Number((performance.now() - o).toFixed(2)),
              ...we(this.createPendingState()),
            }),
              (this.activePerfTraceId = null));
          }
        }
      }
      async toggleViewLock(e, n) {
        let r = this.getWorkingWorkbook(),
          i = this.getActiveSheetEntry();
        if (!r || r.isReadonly || !i) return;
        let o = Rx(i.sheet.freezePane),
          s = Math.max(0, Math.min(e, Math.max(i.sheet.columnCount - 1, 0))),
          a = Math.max(0, Math.min(n, Math.max(i.sheet.rowCount - 1, 0)));
        if (!o && s === 0 && a === 0) return;
        let l = o ? null : gh(s, a);
        await this.commitStructuralMutation(
          () => {
            let u = this.getActiveSheetEntry();
            u &&
              ((u.sheet = { ...u.sheet, freezePane: l }),
              this.syncPendingSheetViewEdit(u.key));
          },
          { resetPendingHistory: !1 },
        );
      }
      async setPendingFilterState(e, n) {
        let r = this.getWorkingWorkbook(),
          i = this.findSheetEntry(e);
        !r ||
          r.isReadonly ||
          !i ||
          wh(i.sheet.autoFilter ?? null, n ?? null) ||
          (await this.commitStructuralMutation(
            () => {
              let o = this.findSheetEntry(e);
              o &&
                ((o.sheet = { ...o.sheet, autoFilter: wn(n) }),
                this.syncPendingSheetViewEdit(o.key));
            },
            { resetPendingHistory: !1 },
          ));
      }
      async undoStructuralEdit() {
        let e = this.sheetUndoStack.pop();
        e &&
          (this.restoreStructuralSnapshot(e.before),
          this.sheetRedoStack.push(e),
          await this.syncPendingState(),
          await this.render(void 0, {
            useModelSelection: !0,
            replacePendingEdits: this.pendingCellEdits,
            resetPendingHistory: e.resetPendingHistory,
          }));
      }
      async redoStructuralEdit() {
        let e = this.sheetRedoStack.pop();
        e &&
          (this.restoreStructuralSnapshot(e.after),
          this.sheetUndoStack.push(e),
          await this.syncPendingState(),
          await this.render(void 0, {
            useModelSelection: !0,
            replacePendingEdits: this.pendingCellEdits,
            resetPendingHistory: e.resetPendingHistory,
          }));
      }
      async syncPendingState() {
        let e = this.createPendingState(),
          n = performance.now();
        (await this.controller.onPendingStateChanged(e),
          this.activePerfTraceId &&
            pe("syncPendingState", {
              perfTraceId: this.activePerfTraceId,
              durationMs: Number((performance.now() - n).toFixed(2)),
              ...we(e),
            }),
          this.document.hasPendingEdits() ||
            ((this.hasWarnedPendingExternalChange = !1),
            this.hasPendingExternalWorkbookChange &&
              ((this.hasPendingExternalWorkbookChange = !1),
              await this.enqueueReload({ clearPendingEdits: !0 }))));
      }
      getNewSheetName() {
        return kx(this.workingSheetEntries, j().workbook.newSheetBaseName);
      }
      getInsertSheetIndex() {
        return Cx(this.workingSheetEntries, this.getCurrentActiveSheetKey());
      }
      async addPendingSheet() {
        let e = this.getWorkingWorkbook();
        if (!e || e.isReadonly) return;
        let n = this.getNewSheetName(),
          r = this.getInsertSheetIndex();
        await this.commitStructuralMutation(() => {
          let i = this.getNextWorkingSheetKey(),
            o = {
              key: i,
              index: r,
              sheet: {
                name: n,
                rowCount: 200,
                columnCount: 26,
                visibility: "visible",
                mergedRanges: [],
                columnWidths: [],
                rowHeights: {},
                cellAlignments: {},
                rowAlignments: {},
                columnAlignments: {},
                cells: {},
                freezePane: null,
                signature: `pending:${i}:${n}`,
              },
            };
          ((this.workingSheetEntries = [
            ...this.workingSheetEntries.slice(0, r),
            o,
            ...this.workingSheetEntries.slice(r),
          ]),
            (this.pendingSheetEdits = [
              ...this.pendingSheetEdits,
              { type: "addSheet", sheetKey: i, sheetName: n, targetIndex: r },
            ]),
            (this.state = Yi(
              this.getWorkingWorkbook(),
              this.state,
              i,
              this.getSheetEntries(),
            )));
        });
      }
      async deletePendingSheet(e) {
        let n = this.getWorkingWorkbook();
        if (!n || n.isReadonly || this.workingSheetEntries.length <= 1) return;
        let r = this.workingSheetEntries.findIndex((o) => o.key === e);
        if (r < 0) return;
        let i = this.workingSheetEntries[r];
        i &&
          (await this.commitStructuralMutation(() => {
            ((this.workingSheetEntries = this.workingSheetEntries.filter(
              (a) => a.key !== e,
            )),
              (this.pendingCellEdits = this.pendingCellEdits.filter(
                (a) => a.sheetName !== i.sheet.name,
              )),
              (this.pendingViewEdits = this.pendingViewEdits.filter(
                (a) => a.sheetKey !== e,
              )),
              this.pendingSheetEdits.findIndex(
                (a) => a.type === "addSheet" && a.sheetKey === e,
              ) >= 0
                ? (this.pendingSheetEdits = this.pendingSheetEdits.filter(
                    (a) => a.sheetKey !== e,
                  ))
                : ((this.pendingSheetEdits = this.pendingSheetEdits.filter(
                    (a) => !(vs(a) && a.sheetKey === e),
                  )),
                  (this.pendingSheetEdits = [
                    ...this.pendingSheetEdits,
                    {
                      type: "deleteSheet",
                      sheetKey: e,
                      sheetName: i.sheet.name,
                      targetIndex: r,
                    },
                  ])));
            let s =
              this.workingSheetEntries[Math.max(0, r - 1)] ??
              this.workingSheetEntries[0];
            this.state = s
              ? Yi(
                  this.getWorkingWorkbook(),
                  this.state,
                  s.key,
                  this.getSheetEntries(),
                )
              : Ps(this.getWorkingWorkbook(), this.getSheetEntries());
          }));
      }
      async renamePendingSheet(e) {
        let n = this.getWorkingWorkbook(),
          r = this.findSheetEntry(e);
        if (!n || n.isReadonly || !r) return;
        let i = Pt(),
          s = (
            await Sn.window.showInputBox({
              prompt: i.renameSheetPrompt,
              title: i.renameSheetTitle,
              value: r.sheet.name,
              validateInput: (a) => this.validateSheetName(a, e),
            })
          )?.trim();
        !s ||
          s === r.sheet.name ||
          (await this.commitStructuralMutation(() => {
            let a = this.findSheetEntry(e);
            if (!a) return;
            let l = a.sheet.name;
            ((a.sheet = {
              ...a.sheet,
              name: s,
              signature: `pending:${e}:${s}`,
            }),
              (this.pendingCellEdits = this.pendingCellEdits.map((u) =>
                u.sheetName === l ? { ...u, sheetName: s } : u,
              )),
              this.updatePendingRename(e, l, s),
              this.updatePendingGridEditRename(e, s),
              this.syncPendingSheetViewEdit(e),
              (this.state = Yi(
                this.getWorkingWorkbook(),
                { ...this.state, activeSheetKey: e },
                e,
                this.getSheetEntries(),
              )));
          }));
      }
      async insertPendingRow(e) {
        let n = this.getWorkingWorkbook(),
          r = this.getActiveSheetEntry();
        !n ||
          n.isReadonly ||
          !r ||
          !Number.isInteger(e) ||
          e < 1 ||
          e > r.sheet.rowCount + 1 ||
          (await this.commitStructuralMutation(() => {
            let i = this.getActiveSheetEntry();
            if (!i) return;
            let o = {
              type: "insertRow",
              sheetKey: i.key,
              sheetName: i.sheet.name,
              rowNumber: e,
              count: 1,
            };
            ((i.sheet = zr(i.sheet, o)),
              (this.pendingCellEdits = ks(this.pendingCellEdits, o)),
              (this.pendingSheetEdits = [...this.pendingSheetEdits, o]),
              this.syncPendingSheetViewEdit(i.key),
              this.setActiveSheetSelection(
                e,
                Math.min(
                  Math.max(this.state.selectedCell?.columnNumber ?? 1, 1),
                  Math.max(i.sheet.columnCount, 1),
                ),
              ));
          }));
      }
      async deletePendingRow(e) {
        let n = this.getWorkingWorkbook(),
          r = this.getActiveSheetEntry();
        !n ||
          n.isReadonly ||
          !r ||
          r.sheet.rowCount <= 1 ||
          !Number.isInteger(e) ||
          e < 1 ||
          e > r.sheet.rowCount ||
          (await this.commitStructuralMutation(() => {
            let i = this.getActiveSheetEntry();
            if (!i) return;
            let o = {
              type: "deleteRow",
              sheetKey: i.key,
              sheetName: i.sheet.name,
              rowNumber: e,
              count: 1,
            };
            ((i.sheet = zr(i.sheet, o)),
              (this.pendingCellEdits = ks(this.pendingCellEdits, o)),
              (this.pendingSheetEdits = [...this.pendingSheetEdits, o]),
              this.syncPendingSheetViewEdit(i.key),
              this.setActiveSheetSelection(
                Math.min(e, Math.max(i.sheet.rowCount, 1)),
                Math.min(
                  Math.max(this.state.selectedCell?.columnNumber ?? 1, 1),
                  Math.max(i.sheet.columnCount, 1),
                ),
              ));
          }));
      }
      async insertPendingColumn(e) {
        let n = this.getWorkingWorkbook(),
          r = this.getActiveSheetEntry();
        !n ||
          n.isReadonly ||
          !r ||
          !Number.isInteger(e) ||
          e < 1 ||
          e > r.sheet.columnCount + 1 ||
          (await this.commitStructuralMutation(() => {
            let i = this.getActiveSheetEntry();
            if (!i) return;
            let o = {
              type: "insertColumn",
              sheetKey: i.key,
              sheetName: i.sheet.name,
              columnNumber: e,
              count: 1,
            };
            ((i.sheet = zr(i.sheet, o)),
              (this.pendingCellEdits = ks(this.pendingCellEdits, o)),
              (this.pendingSheetEdits = [...this.pendingSheetEdits, o]),
              this.syncPendingSheetViewEdit(i.key),
              this.setActiveSheetSelection(
                Math.min(
                  Math.max(this.state.selectedCell?.rowNumber ?? 1, 1),
                  Math.max(i.sheet.rowCount, 1),
                ),
                e,
              ));
          }));
      }
      async deletePendingColumn(e) {
        let n = this.getWorkingWorkbook(),
          r = this.getActiveSheetEntry();
        !n ||
          n.isReadonly ||
          !r ||
          r.sheet.columnCount <= 1 ||
          !Number.isInteger(e) ||
          e < 1 ||
          e > r.sheet.columnCount ||
          (await this.commitStructuralMutation(() => {
            let i = this.getActiveSheetEntry();
            if (!i) return;
            let o = {
              type: "deleteColumn",
              sheetKey: i.key,
              sheetName: i.sheet.name,
              columnNumber: e,
              count: 1,
            };
            ((i.sheet = zr(i.sheet, o)),
              (this.pendingCellEdits = ks(this.pendingCellEdits, o)),
              (this.pendingSheetEdits = [...this.pendingSheetEdits, o]),
              this.syncPendingSheetViewEdit(i.key),
              this.setActiveSheetSelection(
                Math.min(
                  Math.max(this.state.selectedCell?.rowNumber ?? 1, 1),
                  Math.max(i.sheet.rowCount, 1),
                ),
                Math.min(e, Math.max(i.sheet.columnCount, 1)),
              ));
          }));
      }
      async reloadModel({ silent: e = !1, clearPendingEdits: n = !1 } = {}) {
        let r = Pt();
        if (
          (n &&
            (this.document.markReverted?.(),
            (this.savedCellDrafts = []),
            (this.workbookSource = null)),
          e ||
            ((this.panel.title = r.loading),
            this.isWebviewReady &&
              (await this.panel.webview.postMessage(
                pn("editor", "loading", r.loading),
              ))),
          !this.canUseLazyWorkbookLoad(n))
        ) {
          await this.fallbackToFullWorkbookLoad({
            silent: e,
            clearPendingEdits: n,
          });
          return;
        }
        let {
          session: i,
          workbookSource: o,
          loadedSheetDataStates: s,
        } = await this.loadLazyWorkbookSession(n);
        ((this.workbook = i.workbook),
          (this.workingSheetEntries = i.workingSheetEntries),
          (this.pendingCellEdits = i.pendingCellEdits),
          (this.pendingSheetEdits = i.pendingSheetEdits),
          (this.pendingViewEdits = i.pendingViewEdits),
          (this.nextNewSheetId = i.nextNewSheetId),
          this.getActiveSheetDataRequestsMap().clear(),
          (this.loadedSheetDataStates = s),
          (this.workbookSource = o),
          (this.state = i.panelState),
          this.invalidateWorkingWorkbookCache(),
          n &&
            ((this.sheetUndoStack.length = 0),
            (this.sheetRedoStack.length = 0)),
          n &&
            ((this.hasWarnedPendingExternalChange = !1),
            (this.hasPendingExternalWorkbookChange = !1)),
          (this.panel.title = i.renderModel.title),
          await this.render(i.renderModel, {
            silent: e,
            clearPendingEdits: n,
            useModelSelection: !0,
            replacePendingEdits:
              n || i.pendingCellEdits.length === 0
                ? void 0
                : i.pendingCellEdits,
          }));
      }
      async render(
        e,
        {
          silent: n = !1,
          clearPendingEdits: r = !1,
          preservePendingHistory: i = !1,
          reuseActiveSheetData: o = !0,
          useModelSelection: s = !0,
          replacePendingEdits: a,
          resetPendingHistory: l = !1,
          activeSheetAlignmentRenderPatch: u,
          activeSheetOnly: c = !1,
        } = {},
      ) {
        if (!this.workbook) return;
        let d = performance.now(),
          f = this.getWorkingWorkbook();
        if (!f) return;
        let m =
            e ??
            Bu(f, this.state, {
              hasPendingEdits: this.document.hasPendingEdits(),
              sheetEntries: this.getSheetEntries(),
              canUndoStructuralEdits: this.sheetUndoStack.length > 0,
              canRedoStructuralEdits: this.sheetRedoStack.length > 0,
            }),
          h = this.applyLoadedSheetDataStateToRenderModel(m),
          p = this.projectRenderModelForWebview(h);
        if (((this.panel.title = p.title), !this.isWebviewReady)) {
          this.hasPendingRender = !0;
          return;
        }
        let g = Qx({
          renderModel: p,
          previousRenderModel: this.lastRenderedModel,
          reuseActiveSheetData: o,
          alignmentRenderPatch: u,
        });
        (this.activePerfTraceId &&
          pe("render:payload", {
            perfTraceId: this.activePerfTraceId,
            durationMs: Number((performance.now() - d).toFixed(2)),
            reuseActiveSheetData: o,
            payloadHasCells: g.activeSheet.cells !== void 0,
            payloadHasColumns: g.activeSheet.columns !== void 0,
            payloadHasColumnWidths: g.activeSheet.columnWidths !== void 0,
            payloadHasRowHeights: g.activeSheet.rowHeights !== void 0,
            payloadHasCellAlignments: g.activeSheet.cellAlignments !== void 0,
            payloadHasRowAlignments: g.activeSheet.rowAlignments !== void 0,
            payloadHasColumnAlignments:
              g.activeSheet.columnAlignments !== void 0,
            payloadCellAlignmentDirtyKeyCount:
              g.activeSheet.cellAlignmentDirtyKeys?.length ?? 0,
            payloadRowAlignmentDirtyKeyCount:
              g.activeSheet.rowAlignmentDirtyKeys?.length ?? 0,
            payloadColumnAlignmentDirtyKeyCount:
              g.activeSheet.columnAlignmentDirtyKeys?.length ?? 0,
            ...Jn(p.activeSheet),
          }),
          (this.hasPendingRender = !1));
        let S = eR({
          hasSentSessionInit: this.hasSentSessionInit,
          renderPayload: g,
          silent: n,
          clearPendingEdits: r,
          preservePendingHistory: i,
          reuseActiveSheetData: o,
          useModelSelection: s,
          replacePendingEdits: a,
          sheetEntries: this.getSheetEntries(),
          resetPendingHistory: l,
          perfTraceId: this.activePerfTraceId ?? null,
          activeSheetOnly: c,
          savedPendingEdits: this.savedCellDrafts ?? [],
          hasPendingWorkbookEdits:
            this.document.hasPendingWorkbookEdits?.() ??
            this.document.hasPendingEdits(),
        });
        await this.panel.webview.postMessage(S);
        let b = this.document.getStatusMessage?.();
        (b &&
          (await this.panel.webview.postMessage(
            ls([{ kind: "ui:panel", statusMessage: b }]),
          )),
          (this.hasSentSessionInit = !0),
          this.activePerfTraceId &&
            pe("render:postMessage", {
              perfTraceId: this.activePerfTraceId,
              durationMs: Number((performance.now() - d).toFixed(2)),
              ...Jn(p.activeSheet),
            }),
          (this.lastRenderedModel = p));
      }
    };
  });
var gR = {};
Le(gR, { XlsxCustomEditorProvider: () => Dh });
function yn(t, e = {}) {
  qi("provider", t, e);
}
async function Nh() {
  return Promise.resolve().then(() => (_u(), Ah));
}
async function XF() {
  return Promise.resolve().then(() => (nh(), YC));
}
var dt,
  qF,
  Dh,
  bR = C(() => {
    "use strict";
    dt = M(require("vscode"), 1);
    Be();
    gt();
    Vr();
    Ii();
    Ss();
    Ru();
    lt();
    fu();
    ux();
    ys();
    hx();
    ((qF = 5e3),
      (Dh = class t {
        constructor(e, n) {
          this.extensionUri = e;
          this.csvWidths = new Vi("csv", n);
        }
        extensionUri;
        onDidChangeCustomDocumentEmitter = new dt.EventEmitter();
        inFlightSaves = new WeakMap();
        isDisposed = !1;
        recentResolvedEditors = new Map();
        inFlightDiffIntercepts = new Set();
        csvWidths;
        static register(e) {
          let n = new t(e.extensionUri, e.workspaceState);
          return (
            e.subscriptions.push(n),
            dt.window.registerCustomEditorProvider(sn, n, {
              webviewOptions: { retainContextWhenHidden: !0 },
            })
          );
        }
        onDidChangeCustomDocument = this.onDidChangeCustomDocumentEmitter.event;
        dispose() {
          this.isDisposed = !0;
          for (let e of this.recentResolvedEditors.values())
            e.disposeSubscription.dispose();
          (this.recentResolvedEditors.clear(),
            this.onDidChangeCustomDocumentEmitter.dispose());
        }
        async openCustomDocument(e, n) {
          ku(e, "customEditorDocument");
          let r = n.backupId ? dt.Uri.parse(n.backupId) : void 0;
          if (!r) return new Ki(e);
          let i = await lx(r).catch(() => null);
          if (i) {
            let o = new Ki(e, { backupState: i.pendingState });
            return (
              i.sourceBytes && (await o.restoreHistorySource(i.sourceBytes)),
              o
            );
          }
          return new Ki(e, { backupUri: r });
        }
        async resolveCustomEditor(e, n, r) {
          if (
            (this.trackResolvedEditor(e, n),
            await this.maybeInterceptScmEditorPair(e, n))
          )
            return;
          let { XlsxEditorPanel: i } = await Nh(),
            o = Rt(e.uri.fsPath) ? xu(e.uri.fsPath) : null;
          (await i.resolveCustomEditor(this.extensionUri, e, n, {
            csvColumnLayout: o
              ? {
                  initialWidths: this.csvWidths.get(o, Nt) ?? [],
                  save: (s) => this.csvWidths.set(o, Nt, s),
                }
              : void 0,
            onPendingStateChanged: async (s) => {
              let a = performance.now();
              if (!e.replacePendingState(s)) {
                console.info(
                  Xi("provider", "onPendingStateChanged:no-op", {
                    durationMs: Number((performance.now() - a).toFixed(2)),
                    ...we(s),
                  }),
                );
                return;
              }
              (console.info(
                Xi("provider", "onPendingStateChanged:updated", {
                  durationMs: Number((performance.now() - a).toFixed(2)),
                  ...we(s),
                }),
              ),
                this.onDidChangeCustomDocumentEmitter.fire({ document: e }));
            },
            onRequestSave: async () => {
              await dt.commands.executeCommand("workbench.action.files.save");
            },
            onRequestRevert: async () => {
              await dt.commands.executeCommand("workbench.action.files.revert");
            },
          }),
            e.consumeInitialDirtyState() &&
              this.onDidChangeCustomDocumentEmitter.fire({ document: e }));
        }
        trackResolvedEditor(e, n) {
          this.pruneResolvedEditors();
          let r = this.recentResolvedEditors.get(n);
          if (r) {
            ((r.document = e), (r.trackedAt = Date.now()));
            return;
          }
          let i;
          ((i = n.onDidDispose(() => {
            this.removeResolvedEditor(n);
          })),
            this.recentResolvedEditors.set(n, {
              document: e,
              panel: n,
              trackedAt: Date.now(),
              disposeSubscription: i,
            }));
        }
        pruneResolvedEditors() {
          let e = Date.now();
          for (let [n, r] of this.recentResolvedEditors)
            e - r.trackedAt <= qF || this.removeResolvedEditor(n);
        }
        forgetResolvedEditors(e) {
          for (let n of e) this.removeResolvedEditor(n);
        }
        removeResolvedEditor(e) {
          let n = this.recentResolvedEditors.get(e);
          n &&
            (this.recentResolvedEditors.delete(e),
            n.disposeSubscription.dispose());
        }
        async maybeInterceptScmEditorPair(e, n) {
          this.pruneResolvedEditors();
          for (let r of this.recentResolvedEditors.values()) {
            if (r.panel === n) continue;
            let i = La(r.document.uri, e.uri);
            if (!i) continue;
            let o = `${i.original.toString()}::${i.modified.toString()}`;
            if (
              (this.forgetResolvedEditors([r.panel, n]),
              r.panel.dispose(),
              n.dispose(),
              this.inFlightDiffIntercepts.has(o))
            )
              return !0;
            this.inFlightDiffIntercepts.add(o);
            try {
              await this.openDiffPanel(
                i,
                n.viewColumn ?? r.panel.viewColumn ?? dt.ViewColumn.Active,
              );
            } finally {
              this.inFlightDiffIntercepts.delete(o);
            }
            return !0;
          }
          return !1;
        }
        async openDiffPanel(e, n) {
          let { openDiffView: r } = await XF();
          await r(this.extensionUri, e.original, e.modified, n);
        }
        async saveCustomDocument(e, n) {
          await this.saveDocument(e);
        }
        async saveCustomDocumentAs(e, n, r) {
          let i = performance.now(),
            o = e.getPendingState();
          yn("saveDocumentAs:start", {
            sourcePath: e.getReadUri().fsPath,
            destinationPath: n.fsPath,
            ...we(o),
          });
          try {
            (await e.saveTo(n),
              yn("saveDocumentAs:done", {
                durationMs: Number((performance.now() - i).toFixed(2)),
                sourcePath: e.getReadUri().fsPath,
                destinationPath: n.fsPath,
                ...we(o),
              }));
          } catch (s) {
            throw (
              yn("saveDocumentAs:error", {
                durationMs: Number((performance.now() - i).toFixed(2)),
                sourcePath: e.getReadUri().fsPath,
                destinationPath: n.fsPath,
                errorMessage: _i(s),
                ...we(o),
              }),
              s
            );
          }
        }
        async revertCustomDocument(e, n) {
          await this.revertDocument(e);
        }
        async backupCustomDocument(e, n, r) {
          return (
            await ax(
              n.destination,
              e.getPendingState(),
              await e.getBackupSourceBytes(),
            ),
            {
              id: n.destination.toString(),
              delete: () => {
                dt.workspace.fs.delete(n.destination).then(
                  () => {},
                  () => {},
                );
              },
            }
          );
        }
        async revertDocument(e) {
          (await this.inFlightSaves.get(e), e.markReverted());
          let { XlsxEditorPanel: n } = await Nh();
          await n.refreshDocument(e, { clearPendingEdits: !0 });
        }
        async saveDocument(e) {
          let n = this.inFlightSaves.get(e);
          if (n)
            return (
              yn("saveDocument:reuseInFlight", { documentPath: e.uri.fsPath }),
              n
            );
          let r = this.runSaveDocument(e).finally(() => {
            this.inFlightSaves.delete(e);
          });
          return (this.inFlightSaves.set(e, r), r);
        }
        async runSaveDocument(e) {
          if (!e.hasPendingEdits()) return;
          let n = performance.now();
          yn("saveDocument:confirm:start", { documentPath: e.uri.fsPath });
          let { XlsxEditorPanel: r } = await Nh(),
            i = await r.confirmDocumentSave(e);
          if (
            (yn("saveDocument:confirm:done", {
              durationMs: Number((performance.now() - n).toFixed(2)),
              documentPath: e.uri.fsPath,
              confirmed: i,
            }),
            !i || !e.hasPendingEdits())
          )
            return;
          let o = e.getPendingState(),
            s = performance.now();
          (yn("saveDocument:start", { documentPath: e.uri.fsPath, ...we(o) }),
            await r.beginDocumentSave(e));
          try {
            (await Xr(() => e.saveTo(e.uri, o), { workbookUri: e.uri }),
              e.markSaved(o));
            try {
              await r.commitDocumentSave(e);
            } catch (a) {
              (console.error("Saved workbook, but editor refresh failed", a),
                dt.window.showWarningMessage(
                  `${j().workbook.savedRefreshFailed} ${_i(a)}`,
                ));
            }
            (e.hasPendingEdits() &&
              setTimeout(() => {
                !this.isDisposed &&
                  e.hasPendingEdits() &&
                  this.onDidChangeCustomDocumentEmitter.fire({ document: e });
              }, 0),
              yn("saveDocument:done", {
                durationMs: Number((performance.now() - s).toFixed(2)),
                documentPath: e.uri.fsPath,
                ...we(o),
              }));
          } catch (a) {
            throw (
              yn("saveDocument:error", {
                durationMs: Number((performance.now() - s).toFixed(2)),
                documentPath: e.uri.fsPath,
                errorMessage: _i(a),
                ...we(o),
              }),
              await r.failDocumentSave(e),
              a
            );
          }
        }
      }));
  });
function _F() {
  let { commands: t } = j();
  return { [t.workbookFilterLabel]: ["xlsx", "xltx"] };
}
function zF(t) {
  if (t instanceof rt.TabInputText) return t.uri;
  if (t instanceof rt.TabInputTextDiff) return t.modified;
  if (t instanceof rt.TabInputCustom || t instanceof rt.TabInputNotebook)
    return t.uri;
}
function Th(t) {
  return !!(t && jt(t));
}
function KF(t) {
  if (t) return rt.Uri.file(wR.dirname(t.fsPath));
}
async function zu(t, e) {
  return (
    await rt.window.showOpenDialog({
      canSelectFiles: !0,
      canSelectFolders: !1,
      canSelectMany: !1,
      defaultUri: KF(e) ?? e,
      filters: _F(),
      openLabel: t,
    })
  )?.[0];
}
function Zn(t) {
  if (t instanceof rt.Uri) return Th(t) ? t : void 0;
  if (Array.isArray(t)) return t.map((e) => Zn(e)).find((e) => !!e);
  if (typeof t == "object" && t !== null && "resourceUri" in t) {
    let e = t.resourceUri;
    return Zn(e);
  }
}
function Gi() {
  let t = rt.window.activeTextEditor?.document.uri;
  if (Th(t)) return t;
  let e = zF(rt.window.tabGroups.activeTabGroup.activeTab?.input);
  return Th(e) ? e : void 0;
}
var wR,
  rt,
  Ts = C(() => {
    "use strict";
    ((wR = M(require("node:path"), 1)), (rt = M(require("vscode"), 1)));
    Be();
    lt();
  });
var yR = {};
Le(yR, { compareTwoFiles: () => jF, runCompareTwoFiles: () => SR });
async function HF(t, e, n) {
  let { openDiffView: r } = await Promise.resolve().then(() => (ws(), bs));
  await r(t, e, n);
}
async function SR(t, e) {
  let { commands: n } = j(),
    r = await e.pickWorkbook(n.compareTwoFilesSelectLeftWorkbook);
  if (!r) return;
  let i = await e.pickWorkbook(n.compareTwoFilesSelectRightWorkbook, r);
  i && (await e.openDiffPanel(t, r, i));
}
async function jF(t) {
  await SR(t, { pickWorkbook: zu, openDiffPanel: HF });
}
var vR = C(() => {
  "use strict";
  Be();
  Ts();
});
var CR = {};
Le(CR, { openEditor: () => YF, resolveWorkbookUriForOpenEditor: () => kR });
function Is(t) {
  if (t instanceof It.Uri)
    return t.scheme === "file" && Rt(t.path) ? t : void 0;
  if (Array.isArray(t)) return t.map(Is).find((e) => !!e);
  if (typeof t == "object" && t !== null && "resourceUri" in t)
    return Is(t.resourceUri);
}
function kR(t, e) {
  return Zn(t) ?? Is(t) ?? e;
}
async function YF(t) {
  let { commands: e } = j(),
    n = It.window.tabGroups.activeTabGroup.activeTab?.input,
    r =
      Is(It.window.activeTextEditor?.document.uri) ??
      (n instanceof It.TabInputCustom || n instanceof It.TabInputText
        ? Is(n.uri)
        : void 0),
    i = kR(t, r ?? Gi());
  if (!i) {
    await It.window.showErrorMessage(e.openEditorSelectLocalWorkbook);
    return;
  }
  await It.commands.executeCommand("vscode.openWith", i, sn);
}
var It,
  xR = C(() => {
    "use strict";
    It = M(require("vscode"), 1);
    gt();
    Be();
    Ts();
    Vr();
  });
var PR = {};
Le(PR, { compareActiveWith: () => JF, runCompareActiveWith: () => ER });
async function GF(t, e, n) {
  let { openDiffView: r } = await Promise.resolve().then(() => (ws(), bs));
  await r(t, e, n);
}
async function ER(t, e, n) {
  let { commands: r } = j(),
    i = n.getWorkbookUriFromCommandArg(e) ?? n.getActiveWorkbookUri();
  if (!i) {
    await n.showErrorMessage(r.compareActiveWithOpenWorkbookFirst);
    return;
  }
  let o = await n.pickWorkbook(r.compareActiveWithSelectTargetWorkbook, i);
  o && (await n.openDiffPanel(t, i, o));
}
async function JF(t, e) {
  await ER(t, e, {
    getWorkbookUriFromCommandArg: Zn,
    getActiveWorkbookUri: Gi,
    pickWorkbook: zu,
    showErrorMessage: RR.window.showErrorMessage,
    openDiffPanel: GF,
  });
}
var RR,
  AR = C(() => {
    "use strict";
    RR = M(require("vscode"), 1);
    Be();
    Ts();
  });
function ZF(t) {
  switch (t.toLowerCase()) {
    case "working tree":
      return "workingTree";
    case "ours":
      return "ours";
    case "theirs":
      return "theirs";
    case "deleted":
      return "deleted";
    default:
      return;
  }
}
function DR(t) {
  let e = hr(t);
  if (!e) return;
  let n = ZF(e.qualifier);
  if (n) return { basename: e.basename, tabKind: n };
}
function QF(t) {
  switch (t) {
    case it.DELETED_BY_US:
      return "theirs";
    case it.DELETED_BY_THEM:
      return "ours";
    case it.BOTH_DELETED:
      return "deleted";
    case it.ADDED_BY_US:
    case it.ADDED_BY_THEM:
    case it.BOTH_ADDED:
    case it.BOTH_MODIFIED:
      return "workingTree";
    default:
      return;
  }
}
function eL(t) {
  return Object.entries(it).find(([, n]) => n === t)?.[0] ?? `UNKNOWN(${t})`;
}
function Ku(t) {
  let e = Ms.normalize(t);
  return process.platform === "win32" ? e.toLowerCase() : e;
}
function TR(t) {
  return Ms.basename(t.fsPath || t.path).toLowerCase();
}
function tL(t) {
  switch (t) {
    case it.ADDED_BY_US:
    case it.ADDED_BY_THEM:
    case it.DELETED_BY_US:
    case it.DELETED_BY_THEM:
    case it.BOTH_ADDED:
    case it.BOTH_DELETED:
    case it.BOTH_MODIFIED:
      return !0;
    default:
      return !1;
  }
}
function Ih(t) {
  return isExcelWorkbookPath(TR(t.uri)) && tL(t.status);
}
function nL(t) {
  if (t.scheme === "file") return t.fsPath;
  if (t.scheme === "git") return br(t)?.path ?? decodeURIComponent(t.path);
}
function rL(t, e) {
  let n = nL(e);
  if (!n) return !1;
  let r = Ku(n);
  return [t.uri.fsPath, t.originalUri.fsPath, t.renameUri?.fsPath]
    .filter((o) => typeof o == "string" && o.length > 0)
    .some((o) => Ku(o) === r);
}
function IR(t, e) {
  return {
    provider: "git",
    label: Ms.basename(e.uri.fsPath || e.uri.path),
    resultUri: e.uri,
    baseUri: t.toGitUri(e.uri, "~1"),
    oursUri: t.toGitUri(e.uri, "~2"),
    theirsUri: t.toGitUri(e.uri, "~3"),
  };
}
async function MR() {
  let t = NR.extensions.getExtension("vscode.git");
  return t ? (t.isActive ? t.exports : await t.activate()).getAPI(1) : void 0;
}
function iL(t, e) {
  let n = e.repositories
    .flatMap((r) => r.state.mergeChanges)
    .filter((r) => Ih(r) && rL(r, t));
  if (n.length === 1) return IR(e, n[0]);
}
function oL(t, e) {
  if (!si(t.input)) return;
  let n = DR(t.label);
  if (!n) return;
  let r = e.repositories
    .flatMap((i) => i.state.mergeChanges)
    .filter(
      (i) => Ih(i) && QF(i.status) === n.tabKind && TR(i.uri) === n.basename,
    );
  if (r.length === 1) return IR(e, r[0]);
}
async function WR(t) {
  let e = await MR();
  return e ? iL(t, e) : void 0;
}
async function FR(t, e) {
  let n;
  try {
    n = await MR();
  } catch (o) {
    e(
      `git conflict fallback skipped; failed to activate vscode.git: ${String(o)}`,
    );
    return;
  }
  if (!n) {
    e("git conflict fallback skipped; vscode.git extension is unavailable");
    return;
  }
  let r = oL(t, n);
  if (!r) {
    DR(t.label) &&
      e(
        `git conflict fallback skipped; no conflict candidate matched label="${t.label}"`,
      );
    return;
  }
  let i = n.repositories
    .flatMap((o) => o.state.mergeChanges)
    .find((o) => Ih(o) && Ku(o.uri.fsPath) === Ku(r.resultUri.fsPath));
  return (
    i &&
      e(
        `git conflict fallback matched: label="${t.label}" status=${eL(i.status)} result=${r.resultUri.toString()}`,
      ),
    r
  );
}
var Ms,
  NR,
  it,
  LR = C(() => {
    "use strict";
    ((Ms = M(require("node:path"), 1)), (NR = M(require("vscode"), 1)));
    So();
    Tn();
    ai();
    it = {
      INDEX_MODIFIED: 0,
      INDEX_ADDED: 1,
      INDEX_DELETED: 2,
      INDEX_RENAMED: 3,
      INDEX_COPIED: 4,
      MODIFIED: 5,
      DELETED: 6,
      UNTRACKED: 7,
      IGNORED: 8,
      INTENT_TO_ADD: 9,
      INTENT_TO_RENAME: 10,
      TYPE_CHANGED: 11,
      ADDED_BY_US: 12,
      ADDED_BY_THEM: 13,
      DELETED_BY_US: 14,
      DELETED_BY_THEM: 15,
      BOTH_ADDED: 16,
      BOTH_DELETED: 17,
      BOTH_MODIFIED: 18,
    };
  });
function $R(t) {
  let e = Ws.normalize(t);
  return process.platform === "win32" ? e.toLowerCase() : e;
}
function sL(t) {
  return Ws.basename(t.fsPath || t.path).toLowerCase();
}
function UR(t, e) {
  return t.with({
    scheme: "svn",
    query: JSON.stringify({
      action: "SHOW",
      fsPath: t.fsPath,
      extra: { ref: e },
    }),
  });
}
function aL(t) {
  if (!(t.scheme !== "svn" || !t.query))
    try {
      let e = JSON.parse(t.query);
      return {
        action: e.action,
        fsPath: e.fsPath,
        ref:
          typeof e.extra?.ref == "number" ? String(e.extra.ref) : e.extra?.ref,
      };
    } catch {
      return;
    }
}
function lL(t) {
  if (t.scheme === "file") return t.fsPath;
  let e = aL(t);
  if (!(!e || e.action !== "SHOW" || !e.fsPath)) return e.fsPath;
}
function uL(t, e) {
  let n = lL(e);
  if (!n) return !1;
  let r = $R(n);
  return [t.resourceUri.fsPath, t.renameResourceUri?.fsPath]
    .filter((o) => typeof o == "string" && o.length > 0)
    .some((o) => $R(o) === r);
}
function cL(t) {
  return (
    t.resourceUri.scheme === "file" && isExcelWorkbookPath(sL(t.resourceUri))
  );
}
function dL(t) {
  return {
    provider: "svn",
    label: Ws.basename(t.resourceUri.fsPath || t.resourceUri.path),
    resultUri: t.resourceUri,
    baseUri: UR(t.resourceUri, "BASE"),
    oursUri: t.resourceUri,
    theirsUri: UR(t.resourceUri, "HEAD"),
  };
}
async function fL() {
  try {
    return await OR.commands.executeCommand("svn.getSourceControlManager");
  } catch {
    return;
  }
}
function mL(t, e) {
  let n = e
    .flatMap((r) => r.conflicts?.resourceStates ?? [])
    .filter((r) => cL(r) && uL(r, t));
  if (n.length === 1) return dL(n[0]);
}
async function BR(t) {
  let e = await fL();
  if (e) {
    try {
      await e.isInitialized;
    } catch {
      return;
    }
    return mL(t, e.repositories ?? []);
  }
}
var Ws,
  OR,
  VR = C(() => {
    "use strict";
    ((Ws = M(require("node:path"), 1)), (OR = M(require("vscode"), 1)));
  });
function Mh(t, e) {
  e && (t.some((n) => n.toString() === e.toString()) || t.push(e));
}
async function Fh(t) {
  return (await WR(t)) ?? (await BR(t));
}
async function XR(t, e) {
  let n = [];
  for (let r of bt(t.input)) Mh(n, r);
  Mh(n, Wh.window.activeTextEditor?.document.uri);
  for (let r of Wh.window.visibleTextEditors) Mh(n, r.document.uri);
  for (let r of n) {
    let i = await Fh(r);
    if (i) return i;
  }
  return FR(t, e);
}
var Wh,
  Lh = C(() => {
    "use strict";
    Wh = M(require("vscode"), 1);
    LR();
    VR();
    Tn();
  });
var zR = {};
Le(zR, { XlsxMergePanel: () => Fs });
function qR() {
  return j().mergePanel;
}
function hL(t) {
  return t.sheets.reduce((e, n) => e + Object.keys(n.cells).length, 0);
}
function pL(t) {
  return `${new Intl.NumberFormat().format(t)} B`;
}
function _R(t, e) {
  switch (t) {
    case "base":
      return e.base;
    case "ours":
      return e.ours;
    case "theirs":
      return e.theirs;
    case "result":
      return e.result;
  }
}
function gL(t) {
  return t.toUpperCase();
}
async function Hu(t, e, n) {
  try {
    let r = await Vu(e);
    return {
      key: t,
      label: _R(t, n),
      fileName: r.fileName,
      filePath: r.filePath,
      isReadonly: r.isReadonly ?? Ge(e),
      status: "ready",
      statusMessage: null,
      sizeLabel: pL(r.fileSize),
      modifiedTimeLabel: r.modifiedTimeLabel ?? r.modifiedTime,
      detailLabel: r.detailLabel ?? null,
      detailValue: r.detailValue ?? null,
      detailFacts: r.detailFacts ?? [],
      sheetCount: r.sheets.length,
      cellCount: hL(r),
    };
  } catch (r) {
    return {
      key: t,
      label: _R(t, n),
      fileName: Te(e),
      filePath: Wn(e),
      isReadonly: Ge(e),
      status: "error",
      statusMessage: Kt(r) || n.failedToLoad,
      sizeLabel: null,
      modifiedTimeLabel: null,
      detailLabel: null,
      detailValue: null,
      detailFacts: [],
      sheetCount: null,
      cellCount: null,
    };
  }
}
var nn,
  Fs,
  $h = C(() => {
    "use strict";
    nn = M(require("vscode"), 1);
    gt();
    Rh();
    mr();
    po();
    Be();
    cs();
    fs();
    ds();
    lt();
    Fs = class t {
      static panels = new Map();
      panel;
      extensionUri;
      panelKey;
      disposables = [];
      fileWatchers = [];
      queueReload = Ui({
        run: (e) => this.reloadModel(e),
        mergeQueuedRequest: (e, n) => ({
          silent: (e?.silent ?? !0) && n.silent,
          clearPendingEdits:
            (e?.clearPendingEdits ?? !1) || n.clearPendingEdits,
        }),
      });
      conflictSourceSet;
      renderModel = null;
      isWebviewReady = !1;
      hasPendingRender = !1;
      hasSentSessionInit = !1;
      autoRefreshTimer;
      constructor(e, n, r, i) {
        ((this.panel = e),
          (this.extensionUri = n),
          (this.conflictSourceSet = r),
          (this.panelKey = i),
          (this.panel.webview.html = this.getHtml()),
          this.panel.onDidDispose(
            () => {
              (t.panels.delete(this.panelKey), this.dispose());
            },
            null,
            this.disposables,
          ),
          this.panel.webview.onDidReceiveMessage(
            (o) => {
              nC(o) && this.handleMessage(o);
            },
            null,
            this.disposables,
          ),
          this.refreshFileWatchers());
      }
      static async create(e, n, r = nn.ViewColumn.Active) {
        let i = t.getPanelKey(n),
          o = t.panels.get(i);
        if (o) {
          (o.setConflictSourceSet(n),
            o.panel.reveal(r, !0),
            await o.enqueueReload({ silent: !0 }));
          return;
        }
        let s = nn.window.createWebviewPanel(ka, `Merge \xB7 ${n.label}`, r, {
          enableScripts: !0,
          retainContextWhenHidden: !0,
          localResourceRoots: [e],
        });
        s.iconPath = {
          light: nn.Uri.joinPath(e, "media", "icon.png"),
          dark: nn.Uri.joinPath(e, "media", "icon.png"),
        };
        let a = new t(s, e, n, i);
        (t.panels.set(i, a), await a.enqueueReload());
      }
      static async refreshAll() {
        await Promise.all(
          [...t.panels.values()].map((e) =>
            e.refreshForDisplayLanguageChange(),
          ),
        );
      }
      static getPanelKey(e) {
        return `${e.provider}::${e.resultUri.toString()}`;
      }
      dispose() {
        (this.autoRefreshTimer &&
          (clearTimeout(this.autoRefreshTimer),
          (this.autoRefreshTimer = void 0)),
          Zt(this.fileWatchers),
          Zt(this.disposables));
      }
      setConflictSourceSet(e) {
        ((this.conflictSourceSet = e), this.refreshFileWatchers());
      }
      refreshFileWatchers() {
        Yn(this.fileWatchers, [this.conflictSourceSet.resultUri], () => {
          this.scheduleAutoRefresh();
        });
      }
      scheduleAutoRefresh() {
        (this.autoRefreshTimer && clearTimeout(this.autoRefreshTimer),
          (this.autoRefreshTimer = setTimeout(() => {
            ((this.autoRefreshTimer = void 0),
              this.enqueueReload({ silent: !0 }).catch((e) => {
                this.handleError(e);
              }));
          }, 250)));
      }
      async enqueueReload({ silent: e = !1, clearPendingEdits: n = !1 } = {}) {
        await this.queueReload({ silent: e, clearPendingEdits: n });
      }
      async refreshForDisplayLanguageChange() {
        ((this.isWebviewReady = !1),
          (this.hasPendingRender = !!this.renderModel),
          (this.panel.webview.html = this.getHtml()),
          await this.enqueueReload({ silent: !0 }));
      }
      getHtml() {
        let e = this.panel.webview,
          n = Li(),
          r = qR(),
          i = JSON.stringify(r).replace(/</g, "\\u003c"),
          o = e.asWebviewUri(
            nn.Uri.joinPath(this.extensionUri, "media", "merge-panel.js"),
          ),
          s = e.asWebviewUri(
            nn.Uri.joinPath(this.extensionUri, "media", "merge-panel.css"),
          );
        return `<!DOCTYPE html>
<html lang="${ii()}">
<head>
	<meta charset="UTF-8" />
	<meta
		http-equiv="Content-Security-Policy"
		content="default-src 'none'; img-src ${e.cspSource} https: data:; script-src 'nonce-${n}'; style-src ${e.cspSource}; font-src ${e.cspSource};"
	/>
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<link rel="stylesheet" href="${s}" />
	<title>XLSX Merge</title>
</head>
<body>
	<div id="app"></div>
	<script nonce="${n}">window.__XLSX_MERGE_STRINGS__ = ${i};</script>
	<script nonce="${n}" src="${o}"></script>
</body>
</html>`;
      }
      async handleMessage(e) {
        try {
          switch (e.type) {
            case "ready":
              ((this.isWebviewReady = !0),
                (this.hasSentSessionInit = !1),
                this.hasPendingRender && (await this.render()));
              return;
            case "reload":
              await this.enqueueReload();
              return;
          }
        } catch (n) {
          await this.handleError(n);
        }
      }
      async reloadModel({ silent: e = !1 } = {}) {
        let n = qR();
        e ||
          ((this.panel.title = n.loading),
          this.isWebviewReady &&
            (await this.panel.webview.postMessage(
              pn("merge", "loading", n.loading),
            )));
        let r = await Promise.all([
          Hu("base", this.conflictSourceSet.baseUri, n),
          Hu("ours", this.conflictSourceSet.oursUri, n),
          Hu("theirs", this.conflictSourceSet.theirsUri, n),
          Hu("result", this.conflictSourceSet.resultUri, n),
        ]);
        ((this.renderModel = {
          title: `Merge \xB7 ${this.conflictSourceSet.label}`,
          provider: gL(this.conflictSourceSet.provider),
          sourceLabel: this.conflictSourceSet.label,
          roles: r,
        }),
          await this.render());
      }
      async render() {
        if (this.renderModel) {
          if (
            ((this.panel.title = this.renderModel.title), !this.isWebviewReady)
          ) {
            this.hasPendingRender = !0;
            return;
          }
          if (((this.hasPendingRender = !1), this.hasSentSessionInit)) {
            await this.panel.webview.postMessage(
              eC([
                {
                  kind: "document:merge",
                  title: this.renderModel.title,
                  provider: this.renderModel.provider,
                  sourceLabel: this.renderModel.sourceLabel,
                  roles: this.renderModel.roles,
                },
                { kind: "ui:panel", statusMessage: null },
              ]),
            );
            return;
          }
          (await this.panel.webview.postMessage(Qk(this.renderModel, {})),
            (this.hasSentSessionInit = !0));
        }
      }
      async handleError(e) {
        let n = Kt(e);
        (console.error(e),
          await nn.window.showErrorMessage(n),
          this.isWebviewReady &&
            (await this.panel.webview.postMessage(pn("merge", "error", n))));
      }
    };
  });
var Uh = {};
Le(Uh, { XlsxMergePanel: () => Fs });
var Oh = C(() => {
  "use strict";
  $h();
});
var jR = {};
Le(jR, { openMerge: () => wL, runOpenMerge: () => HR });
async function bL(t, e) {
  let { XlsxMergePanel: n } = await Promise.resolve().then(() => (Oh(), Uh));
  await n.create(t, e);
}
async function HR(t, e, n) {
  let { commands: r } = j(),
    i = n.getWorkbookUriFromCommandArg(e) ?? n.getActiveWorkbookUri();
  if (!i) {
    await n.showErrorMessage(r.openMergeOpenConflictFirst);
    return;
  }
  let o = await n.resolveConflictSourceSet(i);
  if (!o) {
    await n.showErrorMessage(r.openMergeNotConflict);
    return;
  }
  await n.openMergePanel(t, o);
}
async function wL(t, e) {
  await HR(t, e, {
    getWorkbookUriFromCommandArg: Zn,
    getActiveWorkbookUri: Gi,
    resolveConflictSourceSet: Fh,
    showErrorMessage: KR.window.showErrorMessage,
    openMergePanel: bL,
  });
}
var KR,
  YR = C(() => {
    "use strict";
    KR = M(require("vscode"), 1);
    Be();
    Ts();
    Lh();
  });
function Q(t) {
  if (!t) return "<none>";
  let e = t.query ? ` query=${t.query}` : "",
    n = t.fragment ? ` fragment=${t.fragment}` : "",
    r = t.scheme === "file" ? ` fsPath=${t.fsPath}` : "";
  return `${t.toString()} [scheme=${t.scheme} path=${t.path}${r}${e}${n}]`;
}
var ju = C(() => {
  "use strict";
});
function SL(t) {
  switch (t.toLowerCase()) {
    case "index":
      return "index";
    case "working tree":
      return "workingTree";
    case "deleted":
      return "deleted";
    case "untracked":
      return "untracked";
    case "intent to add":
      return "intentToAdd";
    case "type changed":
      return "typeChanged";
    case "ours":
      return "ours";
    case "theirs":
      return "theirs";
    default:
      return;
  }
}
function yL(t) {
  let e = hr(t);
  if (!e) return;
  let n = SL(e.qualifier);
  if (n)
    return { resourcePath: e.resourcePath, basename: e.basename, tabKind: n };
}
function vL(t) {
  let e = mb(t);
  if (e)
    return {
      leftResourcePath: e.leftResourcePath,
      leftBasename: e.leftBasename,
      leftRef: e.leftQualifier,
      rightResourcePath: e.rightResourcePath,
      rightBasename: e.rightBasename,
      rightRef: e.rightQualifier,
    };
}
function kL(t) {
  let e = hr(t);
  if (!e) return;
  let n = /^(Added|Deleted) in (.+)$/i.exec(e.qualifier.trim());
  if (n)
    return {
      resourcePath: e.resourcePath,
      basename: e.basename,
      ref: n[2].trim(),
      changeKind: n[1].toLowerCase() === "added" ? "added" : "deleted",
    };
}
function eE(t) {
  return `${t}^`;
}
function tE(t) {
  let e = ot.posix.normalize(t.replace(/\\/g, "/"));
  for (; e.startsWith("./");) e = e.slice(2);
  return e;
}
function Ju(t) {
  let e = tE(t);
  return process.platform === "win32" ? e.toLowerCase() : e;
}
function Zu(t, e) {
  return Ju(t) !== Ju(e);
}
function CL(t, e) {
  !e || t.includes(e) || t.push(e);
}
function qh(t) {
  return Object.entries(ve).find(([, n]) => n === t)?.[0] ?? `UNKNOWN(${t})`;
}
function xL(t, e) {
  if (t === "index")
    switch (e) {
      case ve.INDEX_MODIFIED:
      case ve.INDEX_ADDED:
      case ve.INDEX_RENAMED:
      case ve.INDEX_COPIED:
        return "index";
      case ve.INDEX_DELETED:
        return "deleted";
      default:
        return;
    }
  if (t === "workingTree")
    switch (e) {
      case ve.MODIFIED:
      case ve.BOTH_ADDED:
      case ve.BOTH_MODIFIED:
        return "workingTree";
      case ve.DELETED:
        return "deleted";
      case ve.INTENT_TO_ADD:
      case ve.INTENT_TO_RENAME:
        return "intentToAdd";
      case ve.TYPE_CHANGED:
        return "typeChanged";
      default:
        return;
    }
  if (t === "untracked") return "untracked";
  switch (e) {
    case ve.DELETED_BY_US:
      return "theirs";
    case ve.DELETED_BY_THEM:
      return "ours";
    case ve.BOTH_ADDED:
    case ve.BOTH_MODIFIED:
      return "workingTree";
    default:
      return;
  }
}
function ec(t) {
  return ot.basename(t.fsPath || t.path).toLowerCase();
}
function Qn(t, e) {
  !e || t.some((n) => n.toString() === e.toString()) || t.push(e);
}
function Qu(t) {
  let e = ot.normalize(t);
  return process.platform === "win32" ? e.toLowerCase() : e;
}
function RL(t) {
  return isExcelWorkbookPath(ec(t.uri));
}
function nE(t) {
  return [
    t.change.uri.fsPath,
    t.change.originalUri.fsPath,
    t.change.renameUri?.fsPath,
  ].filter((e) => typeof e == "string" && e.length > 0);
}
function rE(t) {
  if (t.scheme === "file") return t.fsPath;
  let e = br(t);
  if (t.scheme === "git" && e?.path) return e.path;
}
function Yu(t) {
  let e = [];
  for (let n of Cu()) ec(n.uri) === t && Qn(e, n.uri);
  return e;
}
function Bh(t) {
  let e = [];
  Qn(e, Mt.window.activeTextEditor?.document.uri);
  for (let n of Mt.window.visibleTextEditors) Qn(e, n.document.uri);
  for (let n of bt(t.input)) Qn(e, n);
  return e;
}
function qt(t) {
  return t.length > 0 ? t.map((e) => Q(e)).join(", ") : "<none>";
}
function EL(t, e) {
  let n = Qu(e);
  return t.find((r) => {
    let i = Qu(r.rootUri.fsPath);
    return n === i || n.startsWith(`${i}${ot.sep}`);
  });
}
function PL(t) {
  let e = [];
  for (let n of nE(t)) {
    let r = ot.relative(t.repository.rootUri.fsPath, n);
    !r.startsWith("..") && !ot.isAbsolute(r) && CL(e, Ju(r));
  }
  return e;
}
function _h(t, e) {
  let n = tE(e);
  return Mt.Uri.joinPath(t.rootUri, ...n.split("/").filter(Boolean));
}
async function Zi(t, e, n) {
  return Db(t.rootUri.fsPath, e.fsPath, n);
}
function Ji(t, e, n, r) {
  let i = t.toGitUri(e, n);
  return r ? i : Eb(i, { missing: !0 });
}
function GR(t) {
  return t.originalExists && t.modifiedExists
    ? "present in both commits"
    : t.originalExists
      ? "missing on right commit"
      : t.modifiedExists
        ? "missing on left commit"
        : "missing in both commits";
}
function AL(t, e) {
  let n = [];
  for (let r of e) {
    let i = rE(r);
    if (!i) continue;
    let o = EL(t, i);
    o &&
      !n.some((s) => s.rootUri.toString() === o.rootUri.toString()) &&
      n.push(o);
  }
  return n;
}
async function iE(t, e) {
  return (
    await Mt.workspace.findFiles(new Mt.RelativePattern(t.rootUri, `**/${e}`))
  ).filter((r) => ec(r) === e);
}
async function NL(t, e) {
  let n = Zu(e.leftResourcePath, e.leftBasename),
    r = Zu(e.rightResourcePath, e.rightBasename);
  if (n || r)
    return !n || !r
      ? []
      : Promise.all(
          t.repositories.map(async (o) => {
            let s = _h(o, e.leftResourcePath),
              a = _h(o, e.rightResourcePath),
              [l, u] = await Promise.all([
                Zi(o, s, e.leftRef),
                Zi(o, a, e.rightRef),
              ]);
            return {
              repository: o,
              originalWorkbookUri: s,
              modifiedWorkbookUri: a,
              originalExists: l,
              modifiedExists: u,
            };
          }),
        );
  if (e.leftBasename !== e.rightBasename) return [];
  let i = (
    await Promise.all(
      t.repositories.map(async (o) => ({
        repository: o,
        workbookUris: await iE(o, e.leftBasename),
      })),
    )
  ).flatMap(({ repository: o, workbookUris: s }) =>
    s.map((a) => ({
      repository: o,
      originalWorkbookUri: a,
      modifiedWorkbookUri: a,
    })),
  );
  return Promise.all(
    i.map(async (o) => {
      let [s, a] = await Promise.all([
        Zi(o.repository, o.originalWorkbookUri, e.leftRef),
        Zi(o.repository, o.modifiedWorkbookUri, e.rightRef),
      ]);
      return { ...o, originalExists: s, modifiedExists: a };
    }),
  );
}
async function DL(t, e) {
  let n = eE(e.ref),
    r = async (s, a) => {
      let [l, u] =
        e.changeKind === "added"
          ? [!1, await Zi(s, a, e.ref)]
          : [await Zi(s, a, n), !1];
      return {
        repository: s,
        originalWorkbookUri: a,
        modifiedWorkbookUri: a,
        originalExists: l,
        modifiedExists: u,
      };
    };
  if (Zu(e.resourcePath, e.basename))
    return Promise.all(t.repositories.map((s) => r(s, _h(s, e.resourcePath))));
  let o = (
    await Promise.all(
      t.repositories.map(async (s) => ({
        repository: s,
        workbookUris: await iE(s, e.basename),
      })),
    )
  ).flatMap(({ repository: s, workbookUris: a }) =>
    a.map((l) => ({ repository: s, workbookUri: l })),
  );
  return Promise.all(o.map(({ repository: s, workbookUri: a }) => r(s, a)));
}
function oE(t, e) {
  let n = t.map((i) => Qu(i)),
    r = rE(e);
  return r ? n.includes(Qu(r)) : !1;
}
function TL(t, e) {
  return oE(nE(t), e);
}
function JR(t, e) {
  return oE([t.originalWorkbookUri.fsPath, t.modifiedWorkbookUri.fsPath], e);
}
function ZR(t) {
  return `${t.group}:${qh(t.change.status)}:${t.change.uri.fsPath}`;
}
function QR(t) {
  return `${Q(t.repository.rootUri)}:${t.originalWorkbookUri.fsPath}:${t.modifiedWorkbookUri.fsPath}`;
}
function Gu(t, e) {
  let n = ot.relative(t.rootUri.fsPath, e.fsPath);
  return n.startsWith("..") || ot.isAbsolute(n)
    ? e.fsPath
    : n.split(ot.sep).join("/");
}
function Vh(t, e, n, r) {
  let i = t.filter((s) => n.some((a) => r(s, a)));
  if (i.length > 0)
    return {
      narrowedCandidates: i,
      narrowedByPath: !0,
      narrowedByRepository: !1,
    };
  let o = AL(e, n);
  if (o.length > 0) {
    let s = t.filter((a) =>
      o.some((l) => l.rootUri.toString() === a.repository.rootUri.toString()),
    );
    if (s.length > 0)
      return {
        narrowedCandidates: s,
        narrowedByPath: !1,
        narrowedByRepository: !0,
      };
  }
  return {
    narrowedCandidates: [...t],
    narrowedByPath: !1,
    narrowedByRepository: !1,
  };
}
async function Xh(t, e, n, r, i) {
  let o = await Mt.window.showQuickPick(
    e.map((s) => r(s)),
    {
      ignoreFocusOut: !0,
      title: "Choose workbook path for Git compare",
      placeHolder: t,
    },
  );
  if (!o) {
    n(
      `unknown tab fallback picker cancelled: label="${t}" candidates=${e.length}`,
    );
    return;
  }
  return (
    n(
      `unknown tab fallback picker selected: label="${t}" selection=${i(o.candidate)}`,
    ),
    o.candidate
  );
}
async function IL() {
  let t = Mt.extensions.getExtension("vscode.git");
  return t ? (t.isActive ? t.exports : await t.activate()).getAPI(1) : void 0;
}
function ML(t) {
  return [
    ...t.state.indexChanges.map((e) => ({
      repository: t,
      group: "index",
      change: e,
    })),
    ...t.state.workingTreeChanges.map((e) => ({
      repository: t,
      group: "workingTree",
      change: e,
    })),
    ...t.state.mergeChanges.map((e) => ({
      repository: t,
      group: "merge",
      change: e,
    })),
    ...(t.state.untrackedChanges ?? []).map((e) => ({
      repository: t,
      group: "untracked",
      change: e,
    })),
  ];
}
function WL(t, e) {
  let { group: n, change: r } = e;
  if (n === "index")
    switch (r.status) {
      case ve.INDEX_MODIFIED:
      case ve.INDEX_RENAMED:
      case ve.INDEX_COPIED:
        return {
          original: t.toGitUri(r.originalUri, "HEAD"),
          modified: t.toGitUri(r.uri, ""),
        };
      default:
        return;
    }
  if (n === "workingTree")
    switch (r.status) {
      case ve.MODIFIED:
        return { original: t.toGitUri(r.uri, "~"), modified: r.uri };
      case ve.TYPE_CHANGED:
      case ve.INTENT_TO_RENAME:
        return { original: t.toGitUri(r.originalUri, "HEAD"), modified: r.uri };
      default:
        return;
    }
}
async function sE(t, e) {
  if (!si(t.input)) return;
  let n = vL(t.label),
    r = kL(t.label),
    i = yL(t.label);
  if (!i && !n && !r) return;
  let o;
  try {
    o = await IL();
  } catch (b) {
    e(
      `unknown tab fallback skipped; failed to activate vscode.git: ${String(b)}`,
    );
    return;
  }
  if (!o) {
    e("unknown tab fallback skipped; vscode.git extension is unavailable");
    return;
  }
  if (n) {
    let b = Yu(n.leftBasename);
    if (n.rightBasename !== n.leftBasename)
      for (let D of Yu(n.rightBasename)) Qn(b, D);
    for (let D of Bh(t)) Qn(b, D);
    let w = (await NL(o, n)).filter(
      (D) => D.originalExists || D.modifiedExists,
    );
    if (w.length === 0) {
      e(
        `unknown tab history fallback skipped; no workbook candidates for label="${t.label}" context=${qt(b)}`,
      );
      return;
    }
    let {
        narrowedCandidates: v,
        narrowedByPath: x,
        narrowedByRepository: P,
      } = Vh(w, o.repositories, b, JR),
      N =
        v.length === 1
          ? v[0]
          : await Xh(
              t.label,
              v,
              e,
              (D) => {
                let _ = Gu(D.repository, D.originalWorkbookUri),
                  q = Gu(D.repository, D.modifiedWorkbookUri);
                return {
                  label: _ === q ? _ : `${_} \u2194 ${q}`,
                  description: `${n.leftRef} \u2194 ${n.rightRef}`,
                  detail: `${D.repository.rootUri.fsPath} | ${GR(D)}`,
                  candidate: D,
                };
              },
              QR,
            );
    if (!N) {
      e(
        `unknown tab history fallback skipped; no workbook path selected for label="${t.label}" context=${qt(b)}`,
      );
      return;
    }
    x && w.length > 1 && v.length === 1
      ? e(
          `unknown tab history fallback narrowed by context path: label="${t.label}" context=${qt(b)}`,
        )
      : P &&
        w.length > 1 &&
        v.length === 1 &&
        e(
          `unknown tab history fallback narrowed by repository context: label="${t.label}" context=${qt(b)}`,
        );
    let E = {
      original: Ji(o, N.originalWorkbookUri, n.leftRef, N.originalExists),
      modified: Ji(o, N.modifiedWorkbookUri, n.rightRef, N.modifiedExists),
    };
    return (
      e(
        `unknown tab history fallback matched: label="${t.label}" repo=${Q(N.repository.rootUri)} originalWorkbook=${Q(N.originalWorkbookUri)} originalExists=${N.originalExists} modifiedWorkbook=${Q(N.modifiedWorkbookUri)} modifiedExists=${N.modifiedExists} original=${Q(E.original)} modified=${Q(E.modified)}`,
      ),
      E
    );
  }
  if (r) {
    let b = Yu(r.basename);
    for (let _ of Bh(t)) Qn(b, _);
    let w = (await DL(o, r)).filter((_) =>
      r.changeKind === "added" ? _.modifiedExists : _.originalExists,
    );
    if (w.length === 0) {
      e(
        `unknown tab single history fallback skipped; no workbook candidates for label="${t.label}" context=${qt(b)}`,
      );
      return;
    }
    let {
        narrowedCandidates: v,
        narrowedByPath: x,
        narrowedByRepository: P,
      } = Vh(w, o.repositories, b, JR),
      N =
        v.length === 1
          ? v[0]
          : await Xh(
              t.label,
              v,
              e,
              (_) => ({
                label: Gu(_.repository, _.modifiedWorkbookUri),
                description: `${r.changeKind === "added" ? "Added" : "Deleted"} in ${r.ref}`,
                detail: `${_.repository.rootUri.fsPath} | ${GR(_)}`,
                candidate: _,
              }),
              QR,
            );
    if (!N) {
      e(
        `unknown tab single history fallback skipped; no workbook path selected for label="${t.label}" context=${qt(b)}`,
      );
      return;
    }
    x && w.length > 1 && v.length === 1
      ? e(
          `unknown tab single history fallback narrowed by context path: label="${t.label}" context=${qt(b)}`,
        )
      : P &&
        w.length > 1 &&
        v.length === 1 &&
        e(
          `unknown tab single history fallback narrowed by repository context: label="${t.label}" context=${qt(b)}`,
        );
    let E = eE(r.ref),
      D =
        r.changeKind === "added"
          ? {
              original: Ji(o, N.originalWorkbookUri, E, !1),
              modified: Ji(o, N.modifiedWorkbookUri, r.ref, N.modifiedExists),
            }
          : {
              original: Ji(o, N.originalWorkbookUri, E, N.originalExists),
              modified: Ji(o, N.modifiedWorkbookUri, r.ref, !1),
            };
    return (
      e(
        `unknown tab single history fallback matched: label="${t.label}" kind=${r.changeKind} repo=${Q(N.repository.rootUri)} originalWorkbook=${Q(N.originalWorkbookUri)} originalExists=${N.originalExists} modifiedWorkbook=${Q(N.modifiedWorkbookUri)} modifiedExists=${N.modifiedExists} original=${Q(D.original)} modified=${Q(D.modified)}`,
      ),
      D
    );
  }
  if (!i) return;
  let s = Zu(i.resourcePath, i.basename),
    a = Ju(i.resourcePath),
    l = o.repositories
      .flatMap((b) => ML(b))
      .filter((b) => {
        let w = xL(b.group, b.change.status),
          v = s ? PL(b).includes(a) : ec(b.change.uri) === i.basename;
        return w === i.tabKind && RL(b.change) && v;
      }),
    u = l
      .map((b) => ({ candidate: b, diffUris: WL(o, b) }))
      .filter((b) => !!b.diffUris);
  if (u.length === 0) {
    e(
      `unknown tab fallback skipped; no two-sided workbook diff candidate for label="${t.label}" candidates=${l.length}`,
    );
    return;
  }
  let c = Yu(i.basename);
  for (let b of Bh(t)) Qn(c, b);
  let d = u.map((b) => ({ ...b, repository: b.candidate.repository })),
    {
      narrowedCandidates: f,
      narrowedByPath: m,
      narrowedByRepository: h,
    } = Vh(d, o.repositories, c, (b, w) => TL(b.candidate, w)),
    p =
      f.length === 1
        ? f[0]
        : await Xh(
            t.label,
            f,
            e,
            (b) => ({
              label: Gu(b.repository, b.candidate.change.uri),
              description: `${b.candidate.group} ${qh(b.candidate.change.status)}`,
              detail: b.repository.rootUri.fsPath,
              candidate: b,
            }),
            (b) => ZR(b.candidate),
          );
  if (!p) {
    let b = f
      .slice(0, 4)
      .map(({ candidate: w }) => ZR(w))
      .join(", ");
    e(
      `unknown tab fallback skipped; no workbook path selected candidates=${f.length} label="${t.label}" context=${qt(c)} sample=${b}`,
    );
    return;
  }
  let { candidate: g, diffUris: S } = p;
  return (
    m && u.length > 1 && f.length === 1
      ? e(
          `unknown tab fallback narrowed by context path: label="${t.label}" context=${qt(c)}`,
        )
      : h &&
        u.length > 1 &&
        f.length === 1 &&
        e(
          `unknown tab fallback narrowed by repository context: label="${t.label}" context=${qt(c)}`,
        ),
    e(
      `unknown tab fallback matched: label="${t.label}" repo=${Q(g.repository.rootUri)} group=${g.group} status=${qh(g.change.status)} original=${Q(S.original)} modified=${Q(S.modified)}`,
    ),
    S
  );
}
var ot,
  Mt,
  ve,
  aE = C(() => {
    "use strict";
    ((ot = M(require("node:path"), 1)), (Mt = M(require("vscode"), 1)));
    Ss();
    Tn();
    ai();
    ju();
    So();
    ve = {
      INDEX_MODIFIED: 0,
      INDEX_ADDED: 1,
      INDEX_DELETED: 2,
      INDEX_RENAMED: 3,
      INDEX_COPIED: 4,
      MODIFIED: 5,
      DELETED: 6,
      UNTRACKED: 7,
      IGNORED: 8,
      INTENT_TO_ADD: 9,
      INTENT_TO_RENAME: 10,
      TYPE_CHANGED: 11,
      ADDED_BY_US: 12,
      ADDED_BY_THEM: 13,
      DELETED_BY_US: 14,
      DELETED_BY_THEM: 15,
      BOTH_ADDED: 16,
      BOTH_DELETED: 17,
      BOTH_MODIFIED: 18,
    };
  });
function FL(t) {
  let e = hr(t);
  if (e) return { basename: e.basename, ref: e.qualifier.toUpperCase() };
}
function nc(t) {
  return Qi.basename(t.fsPath || t.path).toLowerCase();
}
function tc(t) {
  let e = Qi.normalize(t);
  return process.platform === "win32" ? e.toLowerCase() : e;
}
function lE(t, e) {
  return t.with({
    scheme: "svn",
    query: JSON.stringify({
      action: "SHOW",
      fsPath: t.fsPath,
      extra: { ref: e },
    }),
  });
}
function zh(t) {
  if (!(t.scheme !== "svn" || !t.query))
    try {
      let e = JSON.parse(t.query);
      return {
        action: e.action,
        fsPath: e.fsPath,
        ref:
          typeof e.extra?.ref == "number" ? String(e.extra.ref) : e.extra?.ref,
      };
    } catch {
      return;
    }
}
async function LL() {
  try {
    return await $s.commands.executeCommand("svn.getSourceControlManager");
  } catch {
    return;
  }
}
function $L(t) {
  let e = [];
  (t.changes && e.push({ name: "changes", group: t.changes }),
    t.conflicts && e.push({ name: "conflicts", group: t.conflicts }),
    t.remoteChanges &&
      e.push({ name: "remoteChanges", group: t.remoteChanges }));
  for (let [n, r] of t.changelists ?? [])
    e.push({ name: `changelist:${n}`, group: r });
  return e;
}
function UL(t, e) {
  if (
    e.resourceUri.scheme === "file" &&
    isExcelWorkbookPath(nc(e.resourceUri))
  ) {
    if (t === "remoteChanges")
      switch (e.type) {
        case "modified":
        case "replaced":
        case "conflicted":
        case void 0:
          return {
            original: e.resourceUri,
            modified: lE(e.resourceUri, "HEAD"),
          };
        default:
          return;
      }
    switch (e.type) {
      case "modified":
      case "replaced":
      case "conflicted":
      case void 0:
        return { original: lE(e.resourceUri, "BASE"), modified: e.resourceUri };
      default:
        return;
    }
  }
}
function Ls(t, e) {
  !e || !OL(e) || t.some((n) => n.toString() === e.toString()) || t.push(e);
}
function OL(t) {
  if (t.scheme === "file") return isExcelWorkbookPath(nc(t));
  let e = zh(t);
  return (
    t.scheme === "svn" &&
    e?.action === "SHOW" &&
    typeof e.fsPath == "string" &&
    isExcelWorkbookPath(e.fsPath)
  );
}
function BL(t) {
  let e = [];
  for (let n of Cu()) {
    if (nc(n.uri) !== t.basename) continue;
    if (n.uri.scheme === "file") {
      Ls(e, n.uri);
      continue;
    }
    zh(n.uri)?.ref?.toUpperCase() === t.ref && Ls(e, n.uri);
  }
  return e;
}
function VL(t) {
  let e = [];
  Ls(e, $s.window.activeTextEditor?.document.uri);
  for (let n of $s.window.visibleTextEditors) Ls(e, n.document.uri);
  for (let n of bt(t.input)) Ls(e, n);
  return e;
}
function XL(t, e, n) {
  if (n.scheme === "file") return tc(n.fsPath) === tc(t.resourceUri.fsPath);
  let r = zh(n);
  return !r || r.action !== "SHOW" || !r.fsPath
    ? !1
    : tc(r.fsPath) === tc(t.resourceUri.fsPath) &&
        r.ref?.toUpperCase() === e.toUpperCase();
}
function qL(t) {
  return `${t.group}:${t.resource.type ?? "<unknown>"}:${t.resource.resourceUri.fsPath}`;
}
async function uE(t, e) {
  if (!si(t.input)) return;
  let n = FL(t.label);
  if (!n || n.ref !== "HEAD") return;
  let r = await LL();
  if (!r) {
    e(
      "svn unknown tab fallback skipped; svn.getSourceControlManager is unavailable",
    );
    return;
  }
  try {
    await r.isInitialized;
  } catch (f) {
    e(`svn unknown tab fallback skipped; svn-scm init failed: ${String(f)}`);
    return;
  }
  let i = [];
  for (let f of r.repositories ?? [])
    for (let { name: m, group: h } of $L(f))
      for (let p of h.resourceStates) {
        if (nc(p.resourceUri) !== n.basename) continue;
        let g = UL(m, p);
        g && i.push({ repository: f, group: m, resource: p, diffUris: g });
      }
  if (i.length === 0) {
    e(
      `svn unknown tab fallback skipped; no workbook candidate for label="${t.label}"`,
    );
    return;
  }
  let o = [...BL(n), ...VL(t)].filter(
      (f, m, h) => h.findIndex((p) => p.toString() === f.toString()) === m,
    ),
    s = i.filter((f) => o.some((m) => XL(f.resource, n.ref, m))),
    a = s.length === 1 ? s : i;
  if (a.length > 1) {
    let f = o.length > 0 ? o.map((h) => Q(h)).join(", ") : "<none>",
      m = a
        .slice(0, 4)
        .map((h) => qL(h))
        .join(", ");
    e(
      `svn unknown tab fallback skipped; ambiguous workbook candidates=${a.length} label="${t.label}" context=${f} sample=${m}`,
    );
    return;
  }
  let [{ repository: l, group: u, resource: c, diffUris: d }] = a;
  return (
    s.length === 1 &&
      e(
        `svn unknown tab fallback narrowed by context: label="${t.label}" context=${o.map((f) => Q(f)).join(", ")}`,
      ),
    e(
      `svn unknown tab fallback matched: label="${t.label}" repo=${l.root ?? l.workspaceRoot ?? "<unknown>"} group=${u} type=${c.type ?? "<unknown>"} original=${Q(d.original)} modified=${Q(d.modified)}`,
    ),
    d
  );
}
var Qi,
  $s,
  cE = C(() => {
    "use strict";
    ((Qi = M(require("node:path"), 1)), ($s = M(require("vscode"), 1)));
    Ss();
    Tn();
    ai();
    ju();
  });
function Hh(t) {
  return (
    (t.input instanceof vn.TabInputWebview && t.input.viewType === va) ||
    (t.input instanceof vn.TabInputCustom && t.input.viewType === Nn)
  );
}
function jh(t) {
  return t.input instanceof vn.TabInputWebview && t.input.viewType === ka;
}
function rc(t) {
  return Hh(t) || jh(t);
}
function Yr(t) {
  let e = yr(t.input);
  if (e)
    return [
      Dn(t.input),
      e.original.toString(),
      e.modified.toString(),
      t.group.viewColumn,
    ].join("::");
  let n = Ca(t.input);
  return n
    ? [Dn(t.input), n.toString(), t.group.viewColumn].join("::")
    : [Dn(t.input), t.label, t.group.viewColumn].join("::");
}
function eo(t, e) {
  return t.toString() === e.toString();
}
function _L(t, e, n) {
  return (
    (eo(t.original, e) && eo(t.modified, n)) ||
    (eo(t.original, n) && eo(t.modified, e))
  );
}
function fE(t, e) {
  let n = new Set(e.map((i) => i.toString()));
  return bt(t.input).some((i) => n.has(i.toString()))
    ? t.isPreview || t.input instanceof vn.TabInputText
    : !1;
}
function zL(t) {
  return t.isActive ? !t.group.tabs.some(rc) : !1;
}
function KL(t, e, n) {
  if (t.isDirty || rc(t)) return !1;
  let r = yr(t.input);
  return r ? _L(r, e, n) : fE(t, [e, n]);
}
function HL(t, e) {
  if (t.isDirty || rc(t)) return !1;
  let n = yr(t.input);
  return n ? eo(n.original, e) || eo(n.modified, e) : fE(t, [e]);
}
function mE(t, e) {
  let n = [],
    r = new Set(),
    i = (o) => {
      o.isDirty || rc(o) || zL(o) || r.has(o) || (r.add(o), n.push(o));
    };
  for (let o of t) {
    if (e.extraTabKeys?.has(Yr(o))) {
      i(o);
      continue;
    }
    if (e.original && e.modified && KL(o, e.original, e.modified)) {
      i(o);
      continue;
    }
    e.resourceUri && HL(o, e.resourceUri) && i(o);
  }
  return n;
}
function hE() {
  return vn.window.tabGroups.all.flatMap((t) => t.tabs);
}
var vn,
  Kh,
  dE,
  pE = C(() => {
    "use strict";
    vn = M(require("vscode"), 1);
    gt();
    lt();
    Tn();
    ((Kh = 5e3), (dE = [50, 250, 750]));
  });
var yE = {};
Le(yE, { registerScmWorkbookDiffInterceptor: () => JL });
function gE(t) {
  let e = yr(t.input);
  if (e) {
    let { original: n, modified: r } = e,
      i = jt(n),
      o = jt(r);
    return (
      n.scheme === "git" ||
      n.scheme === "svn" ||
      n.scheme === "svn-tree" ||
      r.scheme === "git" ||
      r.scheme === "svn" ||
      r.scheme === "svn-tree" ||
      i ||
      o
    );
  }
  return bt(t.input).some((n) => jt(n));
}
function jL(t) {
  return Dn(t.input).startsWith("unknown:") && Ra(t.label);
}
function bE(t) {
  let e = `label="${t.label}" active=${t.isActive} preview=${t.isPreview} dirty=${t.isDirty} kind=${Dn(t.input)} column=${t.group.viewColumn}`;
  if (t.input instanceof He.TabInputTextDiff)
    return `${e} original=${Q(t.input.original)} modified=${Q(t.input.modified)}`;
  let n = Ca(t.input);
  return n ? `${e} resource=${Q(n)}` : e;
}
function SE(t) {
  if (!(
    !(t.input instanceof He.TabInputCustom) ||
    t.input.viewType !== sn ||
    !jt(t.input.uri)
  ))
    return { tab: t, uri: t.input.uri };
}
function wE() {
  return He.window.tabGroups.all.flatMap((t) =>
    t.tabs.map((e) => SE(e)).filter((e) => !!e),
  );
}
async function YL(t, e, n, r) {
  let { openDiffView: i } = await Promise.resolve().then(() => (ws(), bs));
  await i(t, e, n, r);
}
async function GL(t, e, n) {
  let { XlsxMergePanel: r } = await Promise.resolve().then(() => (Oh(), Uh));
  await r.create(t, e, n);
}
function JL(t) {
  let e = He.window.createOutputChannel("XLSX Diff"),
    n = new Set(),
    r = new Map(),
    i = new Set(),
    o = new Set(),
    s = new Set(),
    a = new Map(),
    l = new Map(),
    u = new Map(),
    c = new Map(),
    d = new Map(),
    f = !1,
    m = (R) => {
      let T = Date.now(),
        U = u.get(R);
      if (!(U && T - U < 500)) {
        u.set(R, T);
        for (let [X, O] of u) T - O > 5e3 && u.delete(X);
        e.appendLine(`[SCM ${new Date().toISOString()}] ${R}`);
      }
    },
    h = () => {
      let R = Date.now();
      for (let [T, U] of a) R - U > 5e3 && a.delete(T);
    },
    p = () => {
      let R = Date.now();
      for (let [T, U] of l) R - U > 2e3 && l.delete(T);
    },
    g = () => {
      let R = Date.now();
      for (let [T, U] of c) R - U.markedAt > Kh && c.delete(T);
      for (let [T, U] of d) R - U.markedAt > Kh && d.delete(T);
    },
    S = async () => {
      if ((g(), !(f || (c.size === 0 && d.size === 0)))) {
        f = !0;
        try {
          let R = hE(),
            T = new Set(),
            U = [],
            X = (O) => {
              for (let F of mE(R, O)) T.has(F) || (T.add(F), U.push(F));
            };
          for (let O of c.values()) X(O);
          for (let O of d.values())
            X({ extraTabKeys: O.extraTabKeys, resourceUri: O.resultUri });
          if (U.length === 0) return;
          try {
            let O = await He.window.tabGroups.close(U, !0);
            m(
              `close replaced scm tabs requested=${U.length} closed=${O} labels=${U.map((F) => `"${F.label}"`).join(", ")}`,
            );
          } catch (O) {
            m(
              `close replaced scm tabs failed requested=${U.length} error=${O instanceof Error ? O.message : String(O)}`,
            );
          }
        } finally {
          f = !1;
        }
      }
    },
    b = () => {
      for (let R of dE) {
        let T = setTimeout(() => {
          (o.delete(T), S());
        }, R);
        o.add(T);
      }
    },
    w = (R) => {
      let T = Date.now();
      for (let U of R) a.set(Yr(U), T);
    },
    v = (R) => {
      let T = Date.now(),
        U = !1;
      for (let X of R) {
        let O = SE(X);
        O && ((U = !0), r.set(O.uri.toString(), T));
      }
      for (let [X, O] of r) T - O > 2e3 && r.delete(X);
      return U;
    },
    x = async (R, T, U = []) => {
      let X = `${R.original.toString()}::${R.modified.toString()}`;
      if (n.has(X)) {
        m(
          `skip diff panel open; request already in flight original=${Q(R.original)} modified=${Q(R.modified)}`,
        );
        return;
      }
      (n.add(X),
        c.set(X, {
          original: R.original,
          modified: R.modified,
          extraTabKeys: new Set(U.map((O) => Yr(O))),
          markedAt: Date.now(),
        }));
      try {
        (m(
          `open diff panel original=${Q(R.original)} modified=${Q(R.modified)} viewColumn=${T} tabsToClose=${U.length}`,
        ),
          await YL(t, R.original, R.modified, T));
        let O = c.get(X);
        (O && (O.markedAt = Date.now()), await S(), b());
      } finally {
        (n.delete(X),
          r.delete(R.original.toString()),
          r.delete(R.modified.toString()));
      }
    },
    P = async (R, T, U = []) => {
      let X = `merge::${R.provider}::${R.resultUri.toString()}`;
      if (n.has(X)) {
        m(
          `skip merge panel open; request already in flight result=${Q(R.resultUri)}`,
        );
        return;
      }
      (n.add(X),
        d.set(X, {
          resultUri: R.resultUri,
          extraTabKeys: new Set(U.map((O) => Yr(O))),
          markedAt: Date.now(),
        }));
      try {
        (m(
          `open merge panel provider=${R.provider} result=${Q(R.resultUri)} viewColumn=${T} tabsToClose=${U.length}`,
        ),
          await GL(t, R, T));
        let O = d.get(X);
        (O && (O.markedAt = Date.now()), await S(), b());
      } finally {
        (n.delete(X), r.delete(R.resultUri.toString()));
      }
    },
    N = async (R) => (await sE(R, m)) ?? (await uE(R, m)),
    E = async (R) => {
      (h(), p());
      let T = R ? Yr(R) : void 0;
      if (!(!R?.isActive || !T || s.has(T) || a.has(T) || Hh(R) || jh(R))) {
        ((gE(R) || jL(R)) &&
          !l.has(T) &&
          (l.set(T, Date.now()), m(`inspect scm candidate tab: ${bE(R)}`)),
          s.add(T));
        try {
          let U = await XR(R, m);
          if (U) {
            (w([R]), await P(U, R.group.viewColumn, [R]));
            return;
          }
          let X = Zb(R.input);
          if (!X) {
            let O = await N(R);
            if (O) {
              (w([R]), await x(O, R.group.viewColumn, [R]));
              return;
            }
            gE(R) && m(`no scm workbook diff match for tab: ${bE(R)}`);
            return;
          }
          (m(
            `direct scm diff match original=${Q(X.original)} modified=${Q(X.modified)}`,
          ),
            w([R]),
            await x(X, R.group.viewColumn, [R]));
        } finally {
          s.delete(T);
        }
      }
    },
    D = async () => {
      let R = wE();
      if (!(R.length < 2))
        for (let T of R)
          for (let U of R) {
            if (T.tab === U.tab) continue;
            let X = La(T.uri, U.uri);
            if (
              !X ||
              !(
                r.has(T.uri.toString()) ||
                r.has(U.uri.toString()) ||
                T.uri.scheme !== "file" ||
                U.uri.scheme !== "file" ||
                T.tab.isPreview ||
                U.tab.isPreview
              )
            )
              continue;
            let F = T.uri.toString() === X.modified.toString() ? T : U,
              B = [T, U]
                .filter((V) => V.tab.isPreview || r.has(V.uri.toString()))
                .map((V) => V.tab);
            (m(
              `custom editor pair intercept matched: original=${Q(X.original)} modified=${Q(X.modified)} tabsToClose=${B.length}`,
            ),
              w(B),
              await x(X, F.tab.group.viewColumn, B));
            return;
          }
    },
    _ = () => {
      for (let R of [50, 250, 750]) {
        let T = setTimeout(() => {
          (i.delete(T), D());
        }, R);
        i.add(T);
      }
    },
    q = (R) => {
      (h(), g());
      for (let O of R.closed) a.delete(Yr(O));
      S();
      let T = [...R.opened, ...R.changed],
        U = v(T),
        X = new Set();
      for (let O of T) O.isActive && X.add(O);
      for (let O of He.window.tabGroups.all) O.activeTab && X.add(O.activeTab);
      for (let O of X) E(O);
      (U || wE().length >= 2) && (D(), _());
    };
  return (
    E(He.window.tabGroups.activeTabGroup.activeTab),
    D(),
    He.Disposable.from(
      e,
      He.window.tabGroups.onDidChangeTabs(q),
      He.window.tabGroups.onDidChangeTabGroups(() => {
        E(He.window.tabGroups.activeTabGroup.activeTab);
      }),
      new He.Disposable(() => {
        for (let R of i) clearTimeout(R);
        i.clear();
        for (let R of o) clearTimeout(R);
        o.clear();
      }),
    )
  );
}
var He,
  vE = C(() => {
    "use strict";
    He = M(require("vscode"), 1);
    gt();
    aE();
    Lh();
    cE();
    pE();
    lt();
    Tn();
    ai();
    ju();
  });
var te = I((Ve) => {
  "use strict";
  var Zh = Symbol.for("yaml.alias"),
    TE = Symbol.for("yaml.document"),
    oc = Symbol.for("yaml.map"),
    IE = Symbol.for("yaml.pair"),
    Qh = Symbol.for("yaml.scalar"),
    sc = Symbol.for("yaml.seq"),
    kn = Symbol.for("yaml.node.type"),
    t$ = (t) => !!t && typeof t == "object" && t[kn] === Zh,
    n$ = (t) => !!t && typeof t == "object" && t[kn] === TE,
    r$ = (t) => !!t && typeof t == "object" && t[kn] === oc,
    i$ = (t) => !!t && typeof t == "object" && t[kn] === IE,
    ME = (t) => !!t && typeof t == "object" && t[kn] === Qh,
    o$ = (t) => !!t && typeof t == "object" && t[kn] === sc;
  function WE(t) {
    if (t && typeof t == "object")
      switch (t[kn]) {
        case oc:
        case sc:
          return !0;
      }
    return !1;
  }
  function s$(t) {
    if (t && typeof t == "object")
      switch (t[kn]) {
        case Zh:
        case oc:
        case Qh:
        case sc:
          return !0;
      }
    return !1;
  }
  var a$ = (t) => (ME(t) || WE(t)) && !!t.anchor;
  Ve.ALIAS = Zh;
  Ve.DOC = TE;
  Ve.MAP = oc;
  Ve.NODE_TYPE = kn;
  Ve.PAIR = IE;
  Ve.SCALAR = Qh;
  Ve.SEQ = sc;
  Ve.hasAnchor = a$;
  Ve.isAlias = t$;
  Ve.isCollection = WE;
  Ve.isDocument = n$;
  Ve.isMap = r$;
  Ve.isNode = s$;
  Ve.isPair = i$;
  Ve.isScalar = ME;
  Ve.isSeq = o$;
});
var Us = I((ep) => {
  "use strict";
  var Fe = te(),
    ft = Symbol("break visit"),
    FE = Symbol("skip children"),
    rn = Symbol("remove node");
  function ac(t, e) {
    let n = LE(e);
    Fe.isDocument(t)
      ? to(null, t.contents, n, Object.freeze([t])) === rn &&
        (t.contents = null)
      : to(null, t, n, Object.freeze([]));
  }
  ac.BREAK = ft;
  ac.SKIP = FE;
  ac.REMOVE = rn;
  function to(t, e, n, r) {
    let i = $E(t, e, n, r);
    if (Fe.isNode(i) || Fe.isPair(i)) return (UE(t, r, i), to(t, i, n, r));
    if (typeof i != "symbol") {
      if (Fe.isCollection(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          let s = to(o, e.items[o], n, r);
          if (typeof s == "number") o = s - 1;
          else {
            if (s === ft) return ft;
            s === rn && (e.items.splice(o, 1), (o -= 1));
          }
        }
      } else if (Fe.isPair(e)) {
        r = Object.freeze(r.concat(e));
        let o = to("key", e.key, n, r);
        if (o === ft) return ft;
        o === rn && (e.key = null);
        let s = to("value", e.value, n, r);
        if (s === ft) return ft;
        s === rn && (e.value = null);
      }
    }
    return i;
  }
  async function lc(t, e) {
    let n = LE(e);
    Fe.isDocument(t)
      ? (await no(null, t.contents, n, Object.freeze([t]))) === rn &&
        (t.contents = null)
      : await no(null, t, n, Object.freeze([]));
  }
  lc.BREAK = ft;
  lc.SKIP = FE;
  lc.REMOVE = rn;
  async function no(t, e, n, r) {
    let i = await $E(t, e, n, r);
    if (Fe.isNode(i) || Fe.isPair(i)) return (UE(t, r, i), no(t, i, n, r));
    if (typeof i != "symbol") {
      if (Fe.isCollection(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          let s = await no(o, e.items[o], n, r);
          if (typeof s == "number") o = s - 1;
          else {
            if (s === ft) return ft;
            s === rn && (e.items.splice(o, 1), (o -= 1));
          }
        }
      } else if (Fe.isPair(e)) {
        r = Object.freeze(r.concat(e));
        let o = await no("key", e.key, n, r);
        if (o === ft) return ft;
        o === rn && (e.key = null);
        let s = await no("value", e.value, n, r);
        if (s === ft) return ft;
        s === rn && (e.value = null);
      }
    }
    return i;
  }
  function LE(t) {
    return typeof t == "object" && (t.Collection || t.Node || t.Value)
      ? Object.assign(
          { Alias: t.Node, Map: t.Node, Scalar: t.Node, Seq: t.Node },
          t.Value && { Map: t.Value, Scalar: t.Value, Seq: t.Value },
          t.Collection && { Map: t.Collection, Seq: t.Collection },
          t,
        )
      : t;
  }
  function $E(t, e, n, r) {
    if (typeof n == "function") return n(t, e, r);
    if (Fe.isMap(e)) return n.Map?.(t, e, r);
    if (Fe.isSeq(e)) return n.Seq?.(t, e, r);
    if (Fe.isPair(e)) return n.Pair?.(t, e, r);
    if (Fe.isScalar(e)) return n.Scalar?.(t, e, r);
    if (Fe.isAlias(e)) return n.Alias?.(t, e, r);
  }
  function UE(t, e, n) {
    let r = e[e.length - 1];
    if (Fe.isCollection(r)) r.items[t] = n;
    else if (Fe.isPair(r)) t === "key" ? (r.key = n) : (r.value = n);
    else if (Fe.isDocument(r)) r.contents = n;
    else {
      let i = Fe.isAlias(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  ep.visit = ac;
  ep.visitAsync = lc;
});
var tp = I((BE) => {
  "use strict";
  var OE = te(),
    l$ = Us(),
    u$ = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D",
    },
    c$ = (t) => t.replace(/[!,[\]{}]/g, (e) => u$[e]),
    Os = class t {
      constructor(e, n) {
        ((this.docStart = null),
          (this.docEnd = !1),
          (this.yaml = Object.assign({}, t.defaultYaml, e)),
          (this.tags = Object.assign({}, t.defaultTags, n)));
      }
      clone() {
        let e = new t(this.yaml, this.tags);
        return ((e.docStart = this.docStart), e);
      }
      atDocument() {
        let e = new t(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = !0;
            break;
          case "1.2":
            ((this.atNextDocument = !1),
              (this.yaml = {
                explicit: t.defaultYaml.explicit,
                version: "1.2",
              }),
              (this.tags = Object.assign({}, t.defaultTags)));
            break;
        }
        return e;
      }
      add(e, n) {
        this.atNextDocument &&
          ((this.yaml = { explicit: t.defaultYaml.explicit, version: "1.1" }),
          (this.tags = Object.assign({}, t.defaultTags)),
          (this.atNextDocument = !1));
        let r = e.trim().split(/[ \t]+/),
          i = r.shift();
        switch (i) {
          case "%TAG": {
            if (
              r.length !== 2 &&
              (n(0, "%TAG directive should contain exactly two parts"),
              r.length < 2)
            )
              return !1;
            let [o, s] = r;
            return ((this.tags[o] = s), !0);
          }
          case "%YAML": {
            if (((this.yaml.explicit = !0), r.length !== 1))
              return (
                n(0, "%YAML directive should contain exactly one part"),
                !1
              );
            let [o] = r;
            if (o === "1.1" || o === "1.2")
              return ((this.yaml.version = o), !0);
            {
              let s = /^\d+\.\d+$/.test(o);
              return (n(6, `Unsupported YAML version ${o}`, s), !1);
            }
          }
          default:
            return (n(0, `Unknown directive ${i}`, !0), !1);
        }
      }
      tagName(e, n) {
        if (e === "!") return "!";
        if (e[0] !== "!") return (n(`Not a valid tag: ${e}`), null);
        if (e[1] === "<") {
          let s = e.slice(2, -1);
          return s === "!" || s === "!!"
            ? (n(`Verbatim tags aren't resolved, so ${e} is invalid.`), null)
            : (e[e.length - 1] !== ">" && n("Verbatim tags must end with a >"),
              s);
        }
        let [, r, i] = e.match(/^(.*!)([^!]*)$/s);
        i || n(`The ${e} tag has no suffix`);
        let o = this.tags[r];
        if (o)
          try {
            return o + decodeURIComponent(i);
          } catch (s) {
            return (n(String(s)), null);
          }
        return r === "!" ? e : (n(`Could not resolve tag: ${e}`), null);
      }
      tagString(e) {
        for (let [n, r] of Object.entries(this.tags))
          if (e.startsWith(r)) return n + c$(e.substring(r.length));
        return e[0] === "!" ? e : `!<${e}>`;
      }
      toString(e) {
        let n = this.yaml.explicit
            ? [`%YAML ${this.yaml.version || "1.2"}`]
            : [],
          r = Object.entries(this.tags),
          i;
        if (e && r.length > 0 && OE.isNode(e.contents)) {
          let o = {};
          (l$.visit(e.contents, (s, a) => {
            OE.isNode(a) && a.tag && (o[a.tag] = !0);
          }),
            (i = Object.keys(o)));
        } else i = [];
        for (let [o, s] of r)
          (o === "!!" && s === "tag:yaml.org,2002:") ||
            ((!e || i.some((a) => a.startsWith(s))) &&
              n.push(`%TAG ${o} ${s}`));
        return n.join(`
`);
      }
    };
  Os.defaultYaml = { explicit: !1, version: "1.2" };
  Os.defaultTags = { "!!": "tag:yaml.org,2002:" };
  BE.Directives = Os;
});
var uc = I((Bs) => {
  "use strict";
  var VE = te(),
    d$ = Us();
  function f$(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      let n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return !0;
  }
  function XE(t) {
    let e = new Set();
    return (
      d$.visit(t, {
        Value(n, r) {
          r.anchor && e.add(r.anchor);
        },
      }),
      e
    );
  }
  function qE(t, e) {
    for (let n = 1; ; ++n) {
      let r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function m$(t, e) {
    let n = [],
      r = new Map(),
      i = null;
    return {
      onAnchor: (o) => {
        (n.push(o), i ?? (i = XE(t)));
        let s = qE(e, i);
        return (i.add(s), s);
      },
      setAnchors: () => {
        for (let o of n) {
          let s = r.get(o);
          if (
            typeof s == "object" &&
            s.anchor &&
            (VE.isScalar(s.node) || VE.isCollection(s.node))
          )
            s.node.anchor = s.anchor;
          else {
            let a = new Error(
              "Failed to resolve repeated object (this should not happen)",
            );
            throw ((a.source = o), a);
          }
        }
      },
      sourceObjects: r,
    };
  }
  Bs.anchorIsValid = f$;
  Bs.anchorNames = XE;
  Bs.createNodeAnchors = m$;
  Bs.findNewAnchor = qE;
});
var np = I((_E) => {
  "use strict";
  function Vs(t, e, n, r) {
    if (r && typeof r == "object")
      if (Array.isArray(r))
        for (let i = 0, o = r.length; i < o; ++i) {
          let s = r[i],
            a = Vs(t, r, String(i), s);
          a === void 0 ? delete r[i] : a !== s && (r[i] = a);
        }
      else if (r instanceof Map)
        for (let i of Array.from(r.keys())) {
          let o = r.get(i),
            s = Vs(t, r, i, o);
          s === void 0 ? r.delete(i) : s !== o && r.set(i, s);
        }
      else if (r instanceof Set)
        for (let i of Array.from(r)) {
          let o = Vs(t, r, i, i);
          o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
        }
      else
        for (let [i, o] of Object.entries(r)) {
          let s = Vs(t, r, i, o);
          s === void 0 ? delete r[i] : s !== o && (r[i] = s);
        }
    return t.call(e, n, r);
  }
  _E.applyReviver = Vs;
});
var er = I((KE) => {
  "use strict";
  var h$ = te();
  function zE(t, e, n) {
    if (Array.isArray(t)) return t.map((r, i) => zE(r, String(i), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !h$.hasAnchor(t)) return t.toJSON(e, n);
      let r = { aliasCount: 0, count: 1, res: void 0 };
      (n.anchors.set(t, r),
        (n.onCreate = (o) => {
          ((r.res = o), delete n.onCreate);
        }));
      let i = t.toJSON(e, n);
      return (n.onCreate && n.onCreate(i), i);
    }
    return typeof t == "bigint" && !n?.keep ? Number(t) : t;
  }
  KE.toJS = zE;
});
var cc = I((jE) => {
  "use strict";
  var p$ = np(),
    HE = te(),
    g$ = er(),
    rp = class {
      constructor(e) {
        Object.defineProperty(this, HE.NODE_TYPE, { value: e });
      }
      clone() {
        let e = Object.create(
          Object.getPrototypeOf(this),
          Object.getOwnPropertyDescriptors(this),
        );
        return (this.range && (e.range = this.range.slice()), e);
      }
      toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
        if (!HE.isDocument(e))
          throw new TypeError("A document argument is required");
        let s = {
            anchors: new Map(),
            doc: e,
            keep: !0,
            mapAsMap: n === !0,
            mapKeyWarned: !1,
            maxAliasCount: typeof r == "number" ? r : 100,
          },
          a = g$.toJS(this, "", s);
        if (typeof i == "function")
          for (let { count: l, res: u } of s.anchors.values()) i(u, l);
        return typeof o == "function"
          ? p$.applyReviver(o, { "": a }, "", a)
          : a;
      }
    };
  jE.NodeBase = rp;
});
var Xs = I((YE) => {
  "use strict";
  var b$ = uc(),
    w$ = Us(),
    ro = te(),
    S$ = cc(),
    y$ = er(),
    ip = class extends S$.NodeBase {
      constructor(e) {
        (super(ro.ALIAS),
          (this.source = e),
          Object.defineProperty(this, "tag", {
            set() {
              throw new Error("Alias nodes cannot have tags");
            },
          }));
      }
      resolve(e, n) {
        let r;
        n?.aliasResolveCache
          ? (r = n.aliasResolveCache)
          : ((r = []),
            w$.visit(e, {
              Node: (o, s) => {
                (ro.isAlias(s) || ro.hasAnchor(s)) && r.push(s);
              },
            }),
            n && (n.aliasResolveCache = r));
        let i;
        for (let o of r) {
          if (o === this) break;
          o.anchor === this.source && (i = o);
        }
        return i;
      }
      toJSON(e, n) {
        if (!n) return { source: this.source };
        let { anchors: r, doc: i, maxAliasCount: o } = n,
          s = this.resolve(i, n);
        if (!s) {
          let l = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(l);
        }
        let a = r.get(s);
        if ((a || (y$.toJS(s, null, n), (a = r.get(s))), a?.res === void 0)) {
          let l = "This should not happen: Alias anchor was not resolved?";
          throw new ReferenceError(l);
        }
        if (
          o >= 0 &&
          ((a.count += 1),
          a.aliasCount === 0 && (a.aliasCount = dc(i, s, r)),
          a.count * a.aliasCount > o)
        ) {
          let l =
            "Excessive alias count indicates a resource exhaustion attack";
          throw new ReferenceError(l);
        }
        return a.res;
      }
      toString(e, n, r) {
        let i = `*${this.source}`;
        if (e) {
          if (
            (b$.anchorIsValid(this.source),
            e.options.verifyAliasOrder && !e.anchors.has(this.source))
          ) {
            let o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(o);
          }
          if (e.implicitKey) return `${i} `;
        }
        return i;
      }
    };
  function dc(t, e, n) {
    if (ro.isAlias(e)) {
      let r = e.resolve(t),
        i = n && r && n.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (ro.isCollection(e)) {
      let r = 0;
      for (let i of e.items) {
        let o = dc(t, i, n);
        o > r && (r = o);
      }
      return r;
    } else if (ro.isPair(e)) {
      let r = dc(t, e.key, n),
        i = dc(t, e.value, n);
      return Math.max(r, i);
    }
    return 1;
  }
  YE.Alias = ip;
});
var De = I((op) => {
  "use strict";
  var v$ = te(),
    k$ = cc(),
    C$ = er(),
    x$ = (t) => !t || (typeof t != "function" && typeof t != "object"),
    tr = class extends k$.NodeBase {
      constructor(e) {
        (super(v$.SCALAR), (this.value = e));
      }
      toJSON(e, n) {
        return n?.keep ? this.value : C$.toJS(this.value, e, n);
      }
      toString() {
        return String(this.value);
      }
    };
  tr.BLOCK_FOLDED = "BLOCK_FOLDED";
  tr.BLOCK_LITERAL = "BLOCK_LITERAL";
  tr.PLAIN = "PLAIN";
  tr.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  tr.QUOTE_SINGLE = "QUOTE_SINGLE";
  op.Scalar = tr;
  op.isScalarValue = x$;
});
var qs = I((JE) => {
  "use strict";
  var R$ = Xs(),
    Gr = te(),
    GE = De(),
    E$ = "tag:yaml.org,2002:";
  function P$(t, e, n) {
    if (e) {
      let r = n.filter((o) => o.tag === e),
        i = r.find((o) => !o.format) ?? r[0];
      if (!i) throw new Error(`Tag ${e} not found`);
      return i;
    }
    return n.find((r) => r.identify?.(t) && !r.format);
  }
  function A$(t, e, n) {
    if ((Gr.isDocument(t) && (t = t.contents), Gr.isNode(t))) return t;
    if (Gr.isPair(t)) {
      let d = n.schema[Gr.MAP].createNode?.(n.schema, null, n);
      return (d.items.push(t), d);
    }
    (t instanceof String ||
      t instanceof Number ||
      t instanceof Boolean ||
      (typeof BigInt < "u" && t instanceof BigInt)) &&
      (t = t.valueOf());
    let {
        aliasDuplicateObjects: r,
        onAnchor: i,
        onTagObj: o,
        schema: s,
        sourceObjects: a,
      } = n,
      l;
    if (r && t && typeof t == "object") {
      if (((l = a.get(t)), l))
        return (l.anchor ?? (l.anchor = i(t)), new R$.Alias(l.anchor));
      ((l = { anchor: null, node: null }), a.set(t, l));
    }
    e?.startsWith("!!") && (e = E$ + e.slice(2));
    let u = P$(t, e, s.tags);
    if (!u) {
      if (
        (t && typeof t.toJSON == "function" && (t = t.toJSON()),
        !t || typeof t != "object")
      ) {
        let d = new GE.Scalar(t);
        return (l && (l.node = d), d);
      }
      u =
        t instanceof Map
          ? s[Gr.MAP]
          : Symbol.iterator in Object(t)
            ? s[Gr.SEQ]
            : s[Gr.MAP];
    }
    o && (o(u), delete n.onTagObj);
    let c = u?.createNode
      ? u.createNode(n.schema, t, n)
      : typeof u?.nodeClass?.from == "function"
        ? u.nodeClass.from(n.schema, t, n)
        : new GE.Scalar(t);
    return (
      e ? (c.tag = e) : u.default || (c.tag = u.tag),
      l && (l.node = c),
      c
    );
  }
  JE.createNode = A$;
});
var mc = I((fc) => {
  "use strict";
  var N$ = qs(),
    on = te(),
    D$ = cc();
  function sp(t, e, n) {
    let r = n;
    for (let i = e.length - 1; i >= 0; --i) {
      let o = e[i];
      if (typeof o == "number" && Number.isInteger(o) && o >= 0) {
        let s = [];
        ((s[o] = r), (r = s));
      } else r = new Map([[o, r]]);
    }
    return N$.createNode(r, void 0, {
      aliasDuplicateObjects: !1,
      keepUndefined: !1,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: new Map(),
    });
  }
  var ZE = (t) =>
      t == null || (typeof t == "object" && !!t[Symbol.iterator]().next().done),
    ap = class extends D$.NodeBase {
      constructor(e, n) {
        (super(e),
          Object.defineProperty(this, "schema", {
            value: n,
            configurable: !0,
            enumerable: !1,
            writable: !0,
          }));
      }
      clone(e) {
        let n = Object.create(
          Object.getPrototypeOf(this),
          Object.getOwnPropertyDescriptors(this),
        );
        return (
          e && (n.schema = e),
          (n.items = n.items.map((r) =>
            on.isNode(r) || on.isPair(r) ? r.clone(e) : r,
          )),
          this.range && (n.range = this.range.slice()),
          n
        );
      }
      addIn(e, n) {
        if (ZE(e)) this.add(n);
        else {
          let [r, ...i] = e,
            o = this.get(r, !0);
          if (on.isCollection(o)) o.addIn(i, n);
          else if (o === void 0 && this.schema)
            this.set(r, sp(this.schema, i, n));
          else
            throw new Error(
              `Expected YAML collection at ${r}. Remaining path: ${i}`,
            );
        }
      }
      deleteIn(e) {
        let [n, ...r] = e;
        if (r.length === 0) return this.delete(n);
        let i = this.get(n, !0);
        if (on.isCollection(i)) return i.deleteIn(r);
        throw new Error(
          `Expected YAML collection at ${n}. Remaining path: ${r}`,
        );
      }
      getIn(e, n) {
        let [r, ...i] = e,
          o = this.get(r, !0);
        return i.length === 0
          ? !n && on.isScalar(o)
            ? o.value
            : o
          : on.isCollection(o)
            ? o.getIn(i, n)
            : void 0;
      }
      hasAllNullValues(e) {
        return this.items.every((n) => {
          if (!on.isPair(n)) return !1;
          let r = n.value;
          return (
            r == null ||
            (e &&
              on.isScalar(r) &&
              r.value == null &&
              !r.commentBefore &&
              !r.comment &&
              !r.tag)
          );
        });
      }
      hasIn(e) {
        let [n, ...r] = e;
        if (r.length === 0) return this.has(n);
        let i = this.get(n, !0);
        return on.isCollection(i) ? i.hasIn(r) : !1;
      }
      setIn(e, n) {
        let [r, ...i] = e;
        if (i.length === 0) this.set(r, n);
        else {
          let o = this.get(r, !0);
          if (on.isCollection(o)) o.setIn(i, n);
          else if (o === void 0 && this.schema)
            this.set(r, sp(this.schema, i, n));
          else
            throw new Error(
              `Expected YAML collection at ${r}. Remaining path: ${i}`,
            );
        }
      }
    };
  fc.Collection = ap;
  fc.collectionFromPath = sp;
  fc.isEmptyPath = ZE;
});
var _s = I((hc) => {
  "use strict";
  var T$ = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function lp(t, e) {
    return /^\n+$/.test(t)
      ? t.substring(1)
      : e
        ? t.replace(/^(?! *$)/gm, e)
        : t;
  }
  var I$ = (t, e, n) =>
    t.endsWith(`
`)
      ? lp(n, e)
      : n.includes(`
`)
        ? `
` + lp(n, e)
        : (t.endsWith(" ") ? "" : " ") + n;
  hc.indentComment = lp;
  hc.lineComment = I$;
  hc.stringifyComment = T$;
});
var eP = I((zs) => {
  "use strict";
  var M$ = "flow",
    up = "block",
    pc = "quoted";
  function W$(
    t,
    e,
    n = "flow",
    {
      indentAtStart: r,
      lineWidth: i = 80,
      minContentWidth: o = 20,
      onFold: s,
      onOverflow: a,
    } = {},
  ) {
    if (!i || i < 0) return t;
    i < o && (o = 0);
    let l = Math.max(1 + o, 1 + i - e.length);
    if (t.length <= l) return t;
    let u = [],
      c = {},
      d = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? u.push(0) : (d = i - r));
    let f,
      m,
      h = !1,
      p = -1,
      g = -1,
      S = -1;
    n === up && ((p = QE(t, p, e.length)), p !== -1 && (d = p + l));
    for (let w; (w = t[(p += 1)]);) {
      if (n === pc && w === "\\") {
        switch (((g = p), t[p + 1])) {
          case "x":
            p += 3;
            break;
          case "u":
            p += 5;
            break;
          case "U":
            p += 9;
            break;
          default:
            p += 1;
        }
        S = p;
      }
      if (
        w ===
        `
`
      )
        (n === up && (p = QE(t, p, e.length)),
          (d = p + e.length + l),
          (f = void 0));
      else {
        if (
          w === " " &&
          m &&
          m !== " " &&
          m !==
            `
` &&
          m !== "	"
        ) {
          let v = t[p + 1];
          v &&
            v !== " " &&
            v !==
              `
` &&
            v !== "	" &&
            (f = p);
        }
        if (p >= d)
          if (f) (u.push(f), (d = f + l), (f = void 0));
          else if (n === pc) {
            for (; m === " " || m === "	";)
              ((m = w), (w = t[(p += 1)]), (h = !0));
            let v = p > S + 1 ? p - 2 : g - 1;
            if (c[v]) return t;
            (u.push(v), (c[v] = !0), (d = v + l), (f = void 0));
          } else h = !0;
      }
      m = w;
    }
    if ((h && a && a(), u.length === 0)) return t;
    s && s();
    let b = t.slice(0, u[0]);
    for (let w = 0; w < u.length; ++w) {
      let v = u[w],
        x = u[w + 1] || t.length;
      v === 0
        ? (b = `
${e}${t.slice(0, x)}`)
        : (n === pc && c[v] && (b += `${t[v]}\\`),
          (b += `
${e}${t.slice(v + 1, x)}`));
    }
    return b;
  }
  function QE(t, e, n) {
    let r = e,
      i = e + 1,
      o = t[i];
    for (; o === " " || o === "	";)
      if (e < i + n) o = t[++e];
      else {
        do o = t[++e];
        while (
          o &&
          o !==
            `
`
        );
        ((r = e), (i = e + 1), (o = t[i]));
      }
    return r;
  }
  zs.FOLD_BLOCK = up;
  zs.FOLD_FLOW = M$;
  zs.FOLD_QUOTED = pc;
  zs.foldFlowLines = W$;
});
var Hs = I((tP) => {
  "use strict";
  var _t = De(),
    nr = eP(),
    bc = (t, e) => ({
      indentAtStart: e ? t.indent.length : t.indentAtStart,
      lineWidth: t.options.lineWidth,
      minContentWidth: t.options.minContentWidth,
    }),
    wc = (t) => /^(%|---|\.\.\.)/m.test(t);
  function F$(t, e, n) {
    if (!e || e < 0) return !1;
    let r = e - n,
      i = t.length;
    if (i <= r) return !1;
    for (let o = 0, s = 0; o < i; ++o)
      if (
        t[o] ===
        `
`
      ) {
        if (o - s > r) return !0;
        if (((s = o + 1), i - s <= r)) return !1;
      }
    return !0;
  }
  function Ks(t, e) {
    let n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    let { implicitKey: r } = e,
      i = e.options.doubleQuotedMinMultiLineLength,
      o = e.indent || (wc(t) ? "  " : ""),
      s = "",
      a = 0;
    for (let l = 0, u = n[l]; u; u = n[++l])
      if (
        (u === " " &&
          n[l + 1] === "\\" &&
          n[l + 2] === "n" &&
          ((s += n.slice(a, l) + "\\ "), (l += 1), (a = l), (u = "\\")),
        u === "\\")
      )
        switch (n[l + 1]) {
          case "u":
            {
              s += n.slice(a, l);
              let c = n.substr(l + 2, 4);
              switch (c) {
                case "0000":
                  s += "\\0";
                  break;
                case "0007":
                  s += "\\a";
                  break;
                case "000b":
                  s += "\\v";
                  break;
                case "001b":
                  s += "\\e";
                  break;
                case "0085":
                  s += "\\N";
                  break;
                case "00a0":
                  s += "\\_";
                  break;
                case "2028":
                  s += "\\L";
                  break;
                case "2029":
                  s += "\\P";
                  break;
                default:
                  c.substr(0, 2) === "00"
                    ? (s += "\\x" + c.substr(2))
                    : (s += n.substr(l, 6));
              }
              ((l += 5), (a = l + 1));
            }
            break;
          case "n":
            if (r || n[l + 2] === '"' || n.length < i) l += 1;
            else {
              for (
                s +=
                  n.slice(a, l) +
                  `

`;
                n[l + 2] === "\\" && n[l + 3] === "n" && n[l + 4] !== '"';
              )
                ((s += `
`),
                  (l += 2));
              ((s += o),
                n[l + 2] === " " && (s += "\\"),
                (l += 1),
                (a = l + 1));
            }
            break;
          default:
            l += 1;
        }
    return (
      (s = a ? s + n.slice(a) : n),
      r ? s : nr.foldFlowLines(s, o, nr.FOLD_QUOTED, bc(e, !1))
    );
  }
  function cp(t, e) {
    if (
      e.options.singleQuote === !1 ||
      (e.implicitKey &&
        t.includes(`
`)) ||
      /[ \t]\n|\n[ \t]/.test(t)
    )
      return Ks(t, e);
    let n = e.indent || (wc(t) ? "  " : ""),
      r =
        "'" +
        t.replace(/'/g, "''").replace(
          /\n+/g,
          `$&
${n}`,
        ) +
        "'";
    return e.implicitKey ? r : nr.foldFlowLines(r, n, nr.FOLD_FLOW, bc(e, !1));
  }
  function io(t, e) {
    let { singleQuote: n } = e.options,
      r;
    if (n === !1) r = Ks;
    else {
      let i = t.includes('"'),
        o = t.includes("'");
      i && !o ? (r = cp) : o && !i ? (r = Ks) : (r = n ? cp : Ks);
    }
    return r(t, e);
  }
  var dp;
  try {
    dp = new RegExp(
      `(^|(?<!
))
+(?!
|$)`,
      "g",
    );
  } catch {
    dp = /\n+(?!\n|$)/g;
  }
  function gc({ comment: t, type: e, value: n }, r, i, o) {
    let { blockQuote: s, commentString: a, lineWidth: l } = r.options;
    if (!s || /\n[\t ]+$/.test(n)) return io(n, r);
    let u = r.indent || (r.forceBlockIndent || wc(n) ? "  " : ""),
      c =
        s === "literal"
          ? !0
          : s === "folded" || e === _t.Scalar.BLOCK_FOLDED
            ? !1
            : e === _t.Scalar.BLOCK_LITERAL
              ? !0
              : !F$(n, l, u.length);
    if (!n)
      return c
        ? `|
`
        : `>
`;
    let d, f;
    for (f = n.length; f > 0; --f) {
      let x = n[f - 1];
      if (
        x !==
          `
` &&
        x !== "	" &&
        x !== " "
      )
        break;
    }
    let m = n.substring(f),
      h = m.indexOf(`
`);
    (h === -1
      ? (d = "-")
      : n === m || h !== m.length - 1
        ? ((d = "+"), o && o())
        : (d = ""),
      m &&
        ((n = n.slice(0, -m.length)),
        m[m.length - 1] ===
          `
` && (m = m.slice(0, -1)),
        (m = m.replace(dp, `$&${u}`))));
    let p = !1,
      g,
      S = -1;
    for (g = 0; g < n.length; ++g) {
      let x = n[g];
      if (x === " ") p = !0;
      else if (
        x ===
        `
`
      )
        S = g;
      else break;
    }
    let b = n.substring(0, S < g ? S + 1 : g);
    b && ((n = n.substring(b.length)), (b = b.replace(/\n+/g, `$&${u}`)));
    let v = (p ? (u ? "2" : "1") : "") + d;
    if ((t && ((v += " " + a(t.replace(/ ?[\r\n]+/g, " "))), i && i()), !c)) {
      let x = n
          .replace(
            /\n+/g,
            `
$&`,
          )
          .replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2")
          .replace(/\n+/g, `$&${u}`),
        P = !1,
        N = bc(r, !0);
      s !== "folded" &&
        e !== _t.Scalar.BLOCK_FOLDED &&
        (N.onOverflow = () => {
          P = !0;
        });
      let E = nr.foldFlowLines(`${b}${x}${m}`, u, nr.FOLD_BLOCK, N);
      if (!P)
        return `>${v}
${u}${E}`;
    }
    return (
      (n = n.replace(/\n+/g, `$&${u}`)),
      `|${v}
${u}${b}${n}${m}`
    );
  }
  function L$(t, e, n, r) {
    let { type: i, value: o } = t,
      {
        actualString: s,
        implicitKey: a,
        indent: l,
        indentStep: u,
        inFlow: c,
      } = e;
    if (
      (a &&
        o.includes(`
`)) ||
      (c && /[[\]{},]/.test(o))
    )
      return io(o, e);
    if (
      /^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(
        o,
      )
    )
      return a ||
        c ||
        !o.includes(`
`)
        ? io(o, e)
        : gc(t, e, n, r);
    if (
      !a &&
      !c &&
      i !== _t.Scalar.PLAIN &&
      o.includes(`
`)
    )
      return gc(t, e, n, r);
    if (wc(o)) {
      if (l === "") return ((e.forceBlockIndent = !0), gc(t, e, n, r));
      if (a && l === u) return io(o, e);
    }
    let d = o.replace(
      /\n+/g,
      `$&
${l}`,
    );
    if (s) {
      let f = (p) =>
          p.default && p.tag !== "tag:yaml.org,2002:str" && p.test?.test(d),
        { compat: m, tags: h } = e.doc.schema;
      if (h.some(f) || m?.some(f)) return io(o, e);
    }
    return a ? d : nr.foldFlowLines(d, l, nr.FOLD_FLOW, bc(e, !1));
  }
  function $$(t, e, n, r) {
    let { implicitKey: i, inFlow: o } = e,
      s =
        typeof t.value == "string"
          ? t
          : Object.assign({}, t, { value: String(t.value) }),
      { type: a } = t;
    a !== _t.Scalar.QUOTE_DOUBLE &&
      /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value) &&
      (a = _t.Scalar.QUOTE_DOUBLE);
    let l = (c) => {
        switch (c) {
          case _t.Scalar.BLOCK_FOLDED:
          case _t.Scalar.BLOCK_LITERAL:
            return i || o ? io(s.value, e) : gc(s, e, n, r);
          case _t.Scalar.QUOTE_DOUBLE:
            return Ks(s.value, e);
          case _t.Scalar.QUOTE_SINGLE:
            return cp(s.value, e);
          case _t.Scalar.PLAIN:
            return L$(s, e, n, r);
          default:
            return null;
        }
      },
      u = l(a);
    if (u === null) {
      let { defaultKeyType: c, defaultStringType: d } = e.options,
        f = (i && c) || d;
      if (((u = l(f)), u === null))
        throw new Error(`Unsupported default string type ${f}`);
    }
    return u;
  }
  tP.stringifyString = $$;
});
var js = I((fp) => {
  "use strict";
  var U$ = uc(),
    rr = te(),
    O$ = _s(),
    B$ = Hs();
  function V$(t, e) {
    let n = Object.assign(
        {
          blockQuote: !0,
          commentString: O$.stringifyComment,
          defaultKeyType: null,
          defaultStringType: "PLAIN",
          directives: null,
          doubleQuotedAsJSON: !1,
          doubleQuotedMinMultiLineLength: 40,
          falseStr: "false",
          flowCollectionPadding: !0,
          indentSeq: !0,
          lineWidth: 80,
          minContentWidth: 20,
          nullStr: "null",
          simpleKeys: !1,
          singleQuote: null,
          trueStr: "true",
          verifyAliasOrder: !0,
        },
        t.schema.toStringOptions,
        e,
      ),
      r;
    switch (n.collectionStyle) {
      case "block":
        r = !1;
        break;
      case "flow":
        r = !0;
        break;
      default:
        r = null;
    }
    return {
      anchors: new Set(),
      doc: t,
      flowCollectionPadding: n.flowCollectionPadding ? " " : "",
      indent: "",
      indentStep: typeof n.indent == "number" ? " ".repeat(n.indent) : "  ",
      inFlow: r,
      options: n,
    };
  }
  function X$(t, e) {
    if (e.tag) {
      let i = t.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let n, r;
    if (rr.isScalar(e)) {
      r = e.value;
      let i = t.filter((o) => o.identify?.(r));
      if (i.length > 1) {
        let o = i.filter((s) => s.test);
        o.length > 0 && (i = o);
      }
      n = i.find((o) => o.format === e.format) ?? i.find((o) => !o.format);
    } else
      ((r = e), (n = t.find((i) => i.nodeClass && r instanceof i.nodeClass)));
    if (!n) {
      let i = r?.constructor?.name ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${i} value`);
    }
    return n;
  }
  function q$(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    let i = [],
      o = (rr.isScalar(t) || rr.isCollection(t)) && t.anchor;
    o && U$.anchorIsValid(o) && (n.add(o), i.push(`&${o}`));
    let s = t.tag ?? (e.default ? null : e.tag);
    return (s && i.push(r.directives.tagString(s)), i.join(" "));
  }
  function _$(t, e, n, r) {
    if (rr.isPair(t)) return t.toString(e, n, r);
    if (rr.isAlias(t)) {
      if (e.doc.directives) return t.toString(e);
      if (e.resolvedAliases?.has(t))
        throw new TypeError(
          "Cannot stringify circular structure without alias nodes",
        );
      (e.resolvedAliases
        ? e.resolvedAliases.add(t)
        : (e.resolvedAliases = new Set([t])),
        (t = t.resolve(e.doc)));
    }
    let i,
      o = rr.isNode(t) ? t : e.doc.createNode(t, { onTagObj: (l) => (i = l) });
    i ?? (i = X$(e.doc.schema.tags, o));
    let s = q$(o, i, e);
    s.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + s.length + 1);
    let a =
      typeof i.stringify == "function"
        ? i.stringify(o, e, n, r)
        : rr.isScalar(o)
          ? B$.stringifyString(o, e, n, r)
          : o.toString(e, n, r);
    return s
      ? rr.isScalar(o) || a[0] === "{" || a[0] === "["
        ? `${s} ${a}`
        : `${s}
${e.indent}${a}`
      : a;
  }
  fp.createStringifyContext = V$;
  fp.stringify = _$;
});
var oP = I((iP) => {
  "use strict";
  var Cn = te(),
    nP = De(),
    rP = js(),
    Ys = _s();
  function z$({ key: t, value: e }, n, r, i) {
    let {
        allNullValues: o,
        doc: s,
        indent: a,
        indentStep: l,
        options: { commentString: u, indentSeq: c, simpleKeys: d },
      } = n,
      f = (Cn.isNode(t) && t.comment) || null;
    if (d) {
      if (f)
        throw new Error("With simple keys, key nodes cannot have comments");
      if (Cn.isCollection(t) || (!Cn.isNode(t) && typeof t == "object")) {
        let N = "With simple keys, collection cannot be used as a key value";
        throw new Error(N);
      }
    }
    let m =
      !d &&
      (!t ||
        (f && e == null && !n.inFlow) ||
        Cn.isCollection(t) ||
        (Cn.isScalar(t)
          ? t.type === nP.Scalar.BLOCK_FOLDED ||
            t.type === nP.Scalar.BLOCK_LITERAL
          : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: !1,
      implicitKey: !m && (d || !o),
      indent: a + l,
    });
    let h = !1,
      p = !1,
      g = rP.stringify(
        t,
        n,
        () => (h = !0),
        () => (p = !0),
      );
    if (!m && !n.inFlow && g.length > 1024) {
      if (d)
        throw new Error(
          "With simple keys, single line scalar must not span more than 1024 characters",
        );
      m = !0;
    }
    if (n.inFlow) {
      if (o || e == null)
        return (h && r && r(), g === "" ? "?" : m ? `? ${g}` : g);
    } else if ((o && !d) || (e == null && m))
      return (
        (g = `? ${g}`),
        f && !h ? (g += Ys.lineComment(g, n.indent, u(f))) : p && i && i(),
        g
      );
    (h && (f = null),
      m
        ? (f && (g += Ys.lineComment(g, n.indent, u(f))),
          (g = `? ${g}
${a}:`))
        : ((g = `${g}:`), f && (g += Ys.lineComment(g, n.indent, u(f)))));
    let S, b, w;
    (Cn.isNode(e)
      ? ((S = !!e.spaceBefore), (b = e.commentBefore), (w = e.comment))
      : ((S = !1),
        (b = null),
        (w = null),
        e && typeof e == "object" && (e = s.createNode(e))),
      (n.implicitKey = !1),
      !m && !f && Cn.isScalar(e) && (n.indentAtStart = g.length + 1),
      (p = !1),
      !c &&
        l.length >= 2 &&
        !n.inFlow &&
        !m &&
        Cn.isSeq(e) &&
        !e.flow &&
        !e.tag &&
        !e.anchor &&
        (n.indent = n.indent.substring(2)));
    let v = !1,
      x = rP.stringify(
        e,
        n,
        () => (v = !0),
        () => (p = !0),
      ),
      P = " ";
    if (f || S || b) {
      if (
        ((P = S
          ? `
`
          : ""),
        b)
      ) {
        let N = u(b);
        P += `
${Ys.indentComment(N, n.indent)}`;
      }
      x === "" && !n.inFlow
        ? P ===
            `
` &&
          w &&
          (P = `

`)
        : (P += `
${n.indent}`);
    } else if (!m && Cn.isCollection(e)) {
      let N = x[0],
        E = x.indexOf(`
`),
        D = E !== -1,
        _ = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (D || !_) {
        let q = !1;
        if (D && (N === "&" || N === "!")) {
          let R = x.indexOf(" ");
          (N === "&" &&
            R !== -1 &&
            R < E &&
            x[R + 1] === "!" &&
            (R = x.indexOf(" ", R + 1)),
            (R === -1 || E < R) && (q = !0));
        }
        q ||
          (P = `
${n.indent}`);
      }
    } else
      (x === "" ||
        x[0] ===
          `
`) &&
        (P = "");
    return (
      (g += P + x),
      n.inFlow
        ? v && r && r()
        : w && !v
          ? (g += Ys.lineComment(g, n.indent, u(w)))
          : p && i && i(),
      g
    );
  }
  iP.stringifyPair = z$;
});
var hp = I((mp) => {
  "use strict";
  var sP = require("process");
  function K$(t, ...e) {
    t === "debug" && console.log(...e);
  }
  function H$(t, e) {
    (t === "debug" || t === "warn") &&
      (typeof sP.emitWarning == "function"
        ? sP.emitWarning(e)
        : console.warn(e));
  }
  mp.debug = K$;
  mp.warn = H$;
});
var kc = I((vc) => {
  "use strict";
  var Gs = te(),
    aP = De(),
    Sc = "<<",
    yc = {
      identify: (t) =>
        t === Sc || (typeof t == "symbol" && t.description === Sc),
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () =>
        Object.assign(new aP.Scalar(Symbol(Sc)), { addToJSMap: lP }),
      stringify: () => Sc,
    },
    j$ = (t, e) =>
      (yc.identify(e) ||
        (Gs.isScalar(e) &&
          (!e.type || e.type === aP.Scalar.PLAIN) &&
          yc.identify(e.value))) &&
      t?.doc.schema.tags.some((n) => n.tag === yc.tag && n.default);
  function lP(t, e, n) {
    if (((n = t && Gs.isAlias(n) ? n.resolve(t.doc) : n), Gs.isSeq(n)))
      for (let r of n.items) pp(t, e, r);
    else if (Array.isArray(n)) for (let r of n) pp(t, e, r);
    else pp(t, e, n);
  }
  function pp(t, e, n) {
    let r = t && Gs.isAlias(n) ? n.resolve(t.doc) : n;
    if (!Gs.isMap(r))
      throw new Error("Merge sources must be maps or map aliases");
    let i = r.toJSON(null, t, Map);
    for (let [o, s] of i)
      e instanceof Map
        ? e.has(o) || e.set(o, s)
        : e instanceof Set
          ? e.add(o)
          : Object.prototype.hasOwnProperty.call(e, o) ||
            Object.defineProperty(e, o, {
              value: s,
              writable: !0,
              enumerable: !0,
              configurable: !0,
            });
    return e;
  }
  vc.addMergeToJSMap = lP;
  vc.isMergeKey = j$;
  vc.merge = yc;
});
var bp = I((dP) => {
  "use strict";
  var Y$ = hp(),
    uP = kc(),
    G$ = js(),
    cP = te(),
    gp = er();
  function J$(t, e, { key: n, value: r }) {
    if (cP.isNode(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (uP.isMergeKey(t, n)) uP.addMergeToJSMap(t, e, r);
    else {
      let i = gp.toJS(n, "", t);
      if (e instanceof Map) e.set(i, gp.toJS(r, i, t));
      else if (e instanceof Set) e.add(i);
      else {
        let o = Z$(n, i, t),
          s = gp.toJS(r, o, t);
        o in e
          ? Object.defineProperty(e, o, {
              value: s,
              writable: !0,
              enumerable: !0,
              configurable: !0,
            })
          : (e[o] = s);
      }
    }
    return e;
  }
  function Z$(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (cP.isNode(t) && n?.doc) {
      let r = G$.createStringifyContext(n.doc, {});
      r.anchors = new Set();
      for (let o of n.anchors.keys()) r.anchors.add(o.anchor);
      ((r.inFlow = !0), (r.inStringifyKey = !0));
      let i = t.toString(r);
      if (!n.mapKeyWarned) {
        let o = JSON.stringify(i);
        (o.length > 40 && (o = o.substring(0, 36) + '..."'),
          Y$.warn(
            n.doc.options.logLevel,
            `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`,
          ),
          (n.mapKeyWarned = !0));
      }
      return i;
    }
    return JSON.stringify(e);
  }
  dP.addPairToJSMap = J$;
});
var ir = I((wp) => {
  "use strict";
  var fP = qs(),
    Q$ = oP(),
    eU = bp(),
    Cc = te();
  function tU(t, e, n) {
    let r = fP.createNode(t, void 0, n),
      i = fP.createNode(e, void 0, n);
    return new xc(r, i);
  }
  var xc = class t {
    constructor(e, n = null) {
      (Object.defineProperty(this, Cc.NODE_TYPE, { value: Cc.PAIR }),
        (this.key = e),
        (this.value = n));
    }
    clone(e) {
      let { key: n, value: r } = this;
      return (
        Cc.isNode(n) && (n = n.clone(e)),
        Cc.isNode(r) && (r = r.clone(e)),
        new t(n, r)
      );
    }
    toJSON(e, n) {
      let r = n?.mapAsMap ? new Map() : {};
      return eU.addPairToJSMap(n, r, this);
    }
    toString(e, n, r) {
      return e?.doc ? Q$.stringifyPair(this, e, n, r) : JSON.stringify(this);
    }
  };
  wp.Pair = xc;
  wp.createPair = tU;
});
var Sp = I((hP) => {
  "use strict";
  var Jr = te(),
    mP = js(),
    Rc = _s();
  function nU(t, e, n) {
    return ((e.inFlow ?? t.flow) ? iU : rU)(t, e, n);
  }
  function rU(
    { comment: t, items: e },
    n,
    {
      blockItemPrefix: r,
      flowChars: i,
      itemIndent: o,
      onChompKeep: s,
      onComment: a,
    },
  ) {
    let {
        indent: l,
        options: { commentString: u },
      } = n,
      c = Object.assign({}, n, { indent: o, type: null }),
      d = !1,
      f = [];
    for (let h = 0; h < e.length; ++h) {
      let p = e[h],
        g = null;
      if (Jr.isNode(p))
        (!d && p.spaceBefore && f.push(""),
          Ec(n, f, p.commentBefore, d),
          p.comment && (g = p.comment));
      else if (Jr.isPair(p)) {
        let b = Jr.isNode(p.key) ? p.key : null;
        b && (!d && b.spaceBefore && f.push(""), Ec(n, f, b.commentBefore, d));
      }
      d = !1;
      let S = mP.stringify(
        p,
        c,
        () => (g = null),
        () => (d = !0),
      );
      (g && (S += Rc.lineComment(S, o, u(g))),
        d && g && (d = !1),
        f.push(r + S));
    }
    let m;
    if (f.length === 0) m = i.start + i.end;
    else {
      m = f[0];
      for (let h = 1; h < f.length; ++h) {
        let p = f[h];
        m += p
          ? `
${l}${p}`
          : `
`;
      }
    }
    return (
      t
        ? ((m +=
            `
` + Rc.indentComment(u(t), l)),
          a && a())
        : d && s && s(),
      m
    );
  }
  function iU({ items: t }, e, { flowChars: n, itemIndent: r }) {
    let {
      indent: i,
      indentStep: o,
      flowCollectionPadding: s,
      options: { commentString: a },
    } = e;
    r += o;
    let l = Object.assign({}, e, { indent: r, inFlow: !0, type: null }),
      u = !1,
      c = 0,
      d = [];
    for (let h = 0; h < t.length; ++h) {
      let p = t[h],
        g = null;
      if (Jr.isNode(p))
        (p.spaceBefore && d.push(""),
          Ec(e, d, p.commentBefore, !1),
          p.comment && (g = p.comment));
      else if (Jr.isPair(p)) {
        let b = Jr.isNode(p.key) ? p.key : null;
        b &&
          (b.spaceBefore && d.push(""),
          Ec(e, d, b.commentBefore, !1),
          b.comment && (u = !0));
        let w = Jr.isNode(p.value) ? p.value : null;
        w
          ? (w.comment && (g = w.comment), w.commentBefore && (u = !0))
          : p.value == null && b?.comment && (g = b.comment);
      }
      g && (u = !0);
      let S = mP.stringify(p, l, () => (g = null));
      (h < t.length - 1 && (S += ","),
        g && (S += Rc.lineComment(S, r, a(g))),
        !u &&
          (d.length > c ||
            S.includes(`
`)) &&
          (u = !0),
        d.push(S),
        (c = d.length));
    }
    let { start: f, end: m } = n;
    if (d.length === 0) return f + m;
    if (!u) {
      let h = d.reduce((p, g) => p + g.length + 2, 2);
      u = e.options.lineWidth > 0 && h > e.options.lineWidth;
    }
    if (u) {
      let h = f;
      for (let p of d)
        h += p
          ? `
${o}${i}${p}`
          : `
`;
      return `${h}
${i}${m}`;
    } else return `${f}${s}${d.join(" ")}${s}${m}`;
  }
  function Ec({ indent: t, options: { commentString: e } }, n, r, i) {
    if ((r && i && (r = r.replace(/^\n+/, "")), r)) {
      let o = Rc.indentComment(e(r), t);
      n.push(o.trimStart());
    }
  }
  hP.stringifyCollection = nU;
});
var sr = I((vp) => {
  "use strict";
  var oU = Sp(),
    sU = bp(),
    aU = mc(),
    or = te(),
    Pc = ir(),
    lU = De();
  function Js(t, e) {
    let n = or.isScalar(e) ? e.value : e;
    for (let r of t)
      if (
        or.isPair(r) &&
        (r.key === e ||
          r.key === n ||
          (or.isScalar(r.key) && r.key.value === n))
      )
        return r;
  }
  var yp = class extends aU.Collection {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      (super(or.MAP, e), (this.items = []));
    }
    static from(e, n, r) {
      let { keepUndefined: i, replacer: o } = r,
        s = new this(e),
        a = (l, u) => {
          if (typeof o == "function") u = o.call(n, l, u);
          else if (Array.isArray(o) && !o.includes(l)) return;
          (u !== void 0 || i) && s.items.push(Pc.createPair(l, u, r));
        };
      if (n instanceof Map) for (let [l, u] of n) a(l, u);
      else if (n && typeof n == "object")
        for (let l of Object.keys(n)) a(l, n[l]);
      return (
        typeof e.sortMapEntries == "function" && s.items.sort(e.sortMapEntries),
        s
      );
    }
    add(e, n) {
      let r;
      or.isPair(e)
        ? (r = e)
        : !e || typeof e != "object" || !("key" in e)
          ? (r = new Pc.Pair(e, e?.value))
          : (r = new Pc.Pair(e.key, e.value));
      let i = Js(this.items, r.key),
        o = this.schema?.sortMapEntries;
      if (i) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        or.isScalar(i.value) && lU.isScalarValue(r.value)
          ? (i.value.value = r.value)
          : (i.value = r.value);
      } else if (o) {
        let s = this.items.findIndex((a) => o(r, a) < 0);
        s === -1 ? this.items.push(r) : this.items.splice(s, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      let n = Js(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : !1;
    }
    get(e, n) {
      let i = Js(this.items, e)?.value;
      return (!n && or.isScalar(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Js(this.items, e);
    }
    set(e, n) {
      this.add(new Pc.Pair(e, n), !0);
    }
    toJSON(e, n, r) {
      let i = r ? new r() : n?.mapAsMap ? new Map() : {};
      n?.onCreate && n.onCreate(i);
      for (let o of this.items) sU.addPairToJSMap(n, i, o);
      return i;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (let i of this.items)
        if (!or.isPair(i))
          throw new Error(
            `Map items must all be pairs; found ${JSON.stringify(i)} instead`,
          );
      return (
        !e.allNullValues &&
          this.hasAllNullValues(!1) &&
          (e = Object.assign({}, e, { allNullValues: !0 })),
        oU.stringifyCollection(this, e, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: e.indent || "",
          onChompKeep: r,
          onComment: n,
        })
      );
    }
  };
  vp.YAMLMap = yp;
  vp.findPair = Js;
});
var oo = I((gP) => {
  "use strict";
  var uU = te(),
    pP = sr(),
    cU = {
      collection: "map",
      default: !0,
      nodeClass: pP.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(t, e) {
        return (uU.isMap(t) || e("Expected a mapping for this tag"), t);
      },
      createNode: (t, e, n) => pP.YAMLMap.from(t, e, n),
    };
  gP.map = cU;
});
var ar = I((bP) => {
  "use strict";
  var dU = qs(),
    fU = Sp(),
    mU = mc(),
    Nc = te(),
    hU = De(),
    pU = er(),
    kp = class extends mU.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(e) {
        (super(Nc.SEQ, e), (this.items = []));
      }
      add(e) {
        this.items.push(e);
      }
      delete(e) {
        let n = Ac(e);
        return typeof n != "number" ? !1 : this.items.splice(n, 1).length > 0;
      }
      get(e, n) {
        let r = Ac(e);
        if (typeof r != "number") return;
        let i = this.items[r];
        return !n && Nc.isScalar(i) ? i.value : i;
      }
      has(e) {
        let n = Ac(e);
        return typeof n == "number" && n < this.items.length;
      }
      set(e, n) {
        let r = Ac(e);
        if (typeof r != "number")
          throw new Error(`Expected a valid index, not ${e}.`);
        let i = this.items[r];
        Nc.isScalar(i) && hU.isScalarValue(n)
          ? (i.value = n)
          : (this.items[r] = n);
      }
      toJSON(e, n) {
        let r = [];
        n?.onCreate && n.onCreate(r);
        let i = 0;
        for (let o of this.items) r.push(pU.toJS(o, String(i++), n));
        return r;
      }
      toString(e, n, r) {
        return e
          ? fU.stringifyCollection(this, e, {
              blockItemPrefix: "- ",
              flowChars: { start: "[", end: "]" },
              itemIndent: (e.indent || "") + "  ",
              onChompKeep: r,
              onComment: n,
            })
          : JSON.stringify(this);
      }
      static from(e, n, r) {
        let { replacer: i } = r,
          o = new this(e);
        if (n && Symbol.iterator in Object(n)) {
          let s = 0;
          for (let a of n) {
            if (typeof i == "function") {
              let l = n instanceof Set ? a : String(s++);
              a = i.call(n, l, a);
            }
            o.items.push(dU.createNode(a, void 0, r));
          }
        }
        return o;
      }
    };
  function Ac(t) {
    let e = Nc.isScalar(t) ? t.value : t;
    return (
      e && typeof e == "string" && (e = Number(e)),
      typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null
    );
  }
  bP.YAMLSeq = kp;
});
var so = I((SP) => {
  "use strict";
  var gU = te(),
    wP = ar(),
    bU = {
      collection: "seq",
      default: !0,
      nodeClass: wP.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(t, e) {
        return (gU.isSeq(t) || e("Expected a sequence for this tag"), t);
      },
      createNode: (t, e, n) => wP.YAMLSeq.from(t, e, n),
    };
  SP.seq = bU;
});
var Zs = I((yP) => {
  "use strict";
  var wU = Hs(),
    SU = {
      identify: (t) => typeof t == "string",
      default: !0,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify(t, e, n, r) {
        return (
          (e = Object.assign({ actualString: !0 }, e)),
          wU.stringifyString(t, e, n, r)
        );
      },
    };
  yP.string = SU;
});
var Dc = I((CP) => {
  "use strict";
  var vP = De(),
    kP = {
      identify: (t) => t == null,
      createNode: () => new vP.Scalar(null),
      default: !0,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new vP.Scalar(null),
      stringify: ({ source: t }, e) =>
        typeof t == "string" && kP.test.test(t) ? t : e.options.nullStr,
    };
  CP.nullTag = kP;
});
var Cp = I((RP) => {
  "use strict";
  var yU = De(),
    xP = {
      identify: (t) => typeof t == "boolean",
      default: !0,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (t) => new yU.Scalar(t[0] === "t" || t[0] === "T"),
      stringify({ source: t, value: e }, n) {
        if (t && xP.test.test(t)) {
          let r = t[0] === "t" || t[0] === "T";
          if (e === r) return t;
        }
        return e ? n.options.trueStr : n.options.falseStr;
      },
    };
  RP.boolTag = xP;
});
var ao = I((EP) => {
  "use strict";
  function vU({ format: t, minFractionDigits: e, tag: n, value: r }) {
    if (typeof r == "bigint") return String(r);
    let i = typeof r == "number" ? r : Number(r);
    if (!isFinite(i)) return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
    let o = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!t && e && (!n || n === "tag:yaml.org,2002:float") && /^\d/.test(o)) {
      let s = o.indexOf(".");
      s < 0 && ((s = o.length), (o += "."));
      let a = e - (o.length - s - 1);
      for (; a-- > 0;) o += "0";
    }
    return o;
  }
  EP.stringifyNumber = vU;
});
var Rp = I((Tc) => {
  "use strict";
  var kU = De(),
    xp = ao(),
    CU = {
      identify: (t) => typeof t == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (t) =>
        t.slice(-3).toLowerCase() === "nan"
          ? NaN
          : t[0] === "-"
            ? Number.NEGATIVE_INFINITY
            : Number.POSITIVE_INFINITY,
      stringify: xp.stringifyNumber,
    },
    xU = {
      identify: (t) => typeof t == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (t) => parseFloat(t),
      stringify(t) {
        let e = Number(t.value);
        return isFinite(e) ? e.toExponential() : xp.stringifyNumber(t);
      },
    },
    RU = {
      identify: (t) => typeof t == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(t) {
        let e = new kU.Scalar(parseFloat(t)),
          n = t.indexOf(".");
        return (
          n !== -1 &&
            t[t.length - 1] === "0" &&
            (e.minFractionDigits = t.length - n - 1),
          e
        );
      },
      stringify: xp.stringifyNumber,
    };
  Tc.float = RU;
  Tc.floatExp = xU;
  Tc.floatNaN = CU;
});
var Pp = I((Mc) => {
  "use strict";
  var PP = ao(),
    Ic = (t) => typeof t == "bigint" || Number.isInteger(t),
    Ep = (t, e, n, { intAsBigInt: r }) =>
      r ? BigInt(t) : parseInt(t.substring(e), n);
  function AP(t, e, n) {
    let { value: r } = t;
    return Ic(r) && r >= 0 ? n + r.toString(e) : PP.stringifyNumber(t);
  }
  var EU = {
      identify: (t) => Ic(t) && t >= 0,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (t, e, n) => Ep(t, 2, 8, n),
      stringify: (t) => AP(t, 8, "0o"),
    },
    PU = {
      identify: Ic,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (t, e, n) => Ep(t, 0, 10, n),
      stringify: PP.stringifyNumber,
    },
    AU = {
      identify: (t) => Ic(t) && t >= 0,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (t, e, n) => Ep(t, 2, 16, n),
      stringify: (t) => AP(t, 16, "0x"),
    };
  Mc.int = PU;
  Mc.intHex = AU;
  Mc.intOct = EU;
});
var DP = I((NP) => {
  "use strict";
  var NU = oo(),
    DU = Dc(),
    TU = so(),
    IU = Zs(),
    MU = Cp(),
    Ap = Rp(),
    Np = Pp(),
    WU = [
      NU.map,
      TU.seq,
      IU.string,
      DU.nullTag,
      MU.boolTag,
      Np.intOct,
      Np.int,
      Np.intHex,
      Ap.floatNaN,
      Ap.floatExp,
      Ap.float,
    ];
  NP.schema = WU;
});
var MP = I((IP) => {
  "use strict";
  var FU = De(),
    LU = oo(),
    $U = so();
  function TP(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  var Wc = ({ value: t }) => JSON.stringify(t),
    UU = [
      {
        identify: (t) => typeof t == "string",
        default: !0,
        tag: "tag:yaml.org,2002:str",
        resolve: (t) => t,
        stringify: Wc,
      },
      {
        identify: (t) => t == null,
        createNode: () => new FU.Scalar(null),
        default: !0,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: Wc,
      },
      {
        identify: (t) => typeof t == "boolean",
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (t) => t === "true",
        stringify: Wc,
      },
      {
        identify: TP,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (t, e, { intAsBigInt: n }) =>
          n ? BigInt(t) : parseInt(t, 10),
        stringify: ({ value: t }) => (TP(t) ? t.toString() : JSON.stringify(t)),
      },
      {
        identify: (t) => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (t) => parseFloat(t),
        stringify: Wc,
      },
    ],
    OU = {
      default: !0,
      tag: "",
      test: /^/,
      resolve(t, e) {
        return (e(`Unresolved plain scalar ${JSON.stringify(t)}`), t);
      },
    },
    BU = [LU.map, $U.seq].concat(UU, OU);
  IP.schema = BU;
});
var Tp = I((WP) => {
  "use strict";
  var Qs = require("buffer"),
    Dp = De(),
    VU = Hs(),
    XU = {
      identify: (t) => t instanceof Uint8Array,
      default: !1,
      tag: "tag:yaml.org,2002:binary",
      resolve(t, e) {
        if (typeof Qs.Buffer == "function") return Qs.Buffer.from(t, "base64");
        if (typeof atob == "function") {
          let n = atob(t.replace(/[\n\r]/g, "")),
            r = new Uint8Array(n.length);
          for (let i = 0; i < n.length; ++i) r[i] = n.charCodeAt(i);
          return r;
        } else
          return (
            e(
              "This environment does not support reading binary tags; either Buffer or atob is required",
            ),
            t
          );
      },
      stringify({ comment: t, type: e, value: n }, r, i, o) {
        if (!n) return "";
        let s = n,
          a;
        if (typeof Qs.Buffer == "function")
          a =
            s instanceof Qs.Buffer
              ? s.toString("base64")
              : Qs.Buffer.from(s.buffer).toString("base64");
        else if (typeof btoa == "function") {
          let l = "";
          for (let u = 0; u < s.length; ++u) l += String.fromCharCode(s[u]);
          a = btoa(l);
        } else
          throw new Error(
            "This environment does not support writing binary tags; either Buffer or btoa is required",
          );
        if (
          (e ?? (e = Dp.Scalar.BLOCK_LITERAL), e !== Dp.Scalar.QUOTE_DOUBLE)
        ) {
          let l = Math.max(
              r.options.lineWidth - r.indent.length,
              r.options.minContentWidth,
            ),
            u = Math.ceil(a.length / l),
            c = new Array(u);
          for (let d = 0, f = 0; d < u; ++d, f += l) c[d] = a.substr(f, l);
          a = c.join(
            e === Dp.Scalar.BLOCK_LITERAL
              ? `
`
              : " ",
          );
        }
        return VU.stringifyString({ comment: t, type: e, value: a }, r, i, o);
      },
    };
  WP.binary = XU;
});
var $c = I((Lc) => {
  "use strict";
  var Fc = te(),
    Ip = ir(),
    qU = De(),
    _U = ar();
  function FP(t, e) {
    if (Fc.isSeq(t))
      for (let n = 0; n < t.items.length; ++n) {
        let r = t.items[n];
        if (!Fc.isPair(r)) {
          if (Fc.isMap(r)) {
            r.items.length > 1 &&
              e("Each pair must have its own sequence indicator");
            let i = r.items[0] || new Ip.Pair(new qU.Scalar(null));
            if (
              (r.commentBefore &&
                (i.key.commentBefore = i.key.commentBefore
                  ? `${r.commentBefore}
${i.key.commentBefore}`
                  : r.commentBefore),
              r.comment)
            ) {
              let o = i.value ?? i.key;
              o.comment = o.comment
                ? `${r.comment}
${o.comment}`
                : r.comment;
            }
            r = i;
          }
          t.items[n] = Fc.isPair(r) ? r : new Ip.Pair(r);
        }
      }
    else e("Expected a sequence for this tag");
    return t;
  }
  function LP(t, e, n) {
    let { replacer: r } = n,
      i = new _U.YAMLSeq(t);
    i.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e))
      for (let s of e) {
        typeof r == "function" && (s = r.call(e, String(o++), s));
        let a, l;
        if (Array.isArray(s))
          if (s.length === 2) ((a = s[0]), (l = s[1]));
          else throw new TypeError(`Expected [key, value] tuple: ${s}`);
        else if (s && s instanceof Object) {
          let u = Object.keys(s);
          if (u.length === 1) ((a = u[0]), (l = s[a]));
          else
            throw new TypeError(
              `Expected tuple with one key, not ${u.length} keys`,
            );
        } else a = s;
        i.items.push(Ip.createPair(a, l, n));
      }
    return i;
  }
  var zU = {
    collection: "seq",
    default: !1,
    tag: "tag:yaml.org,2002:pairs",
    resolve: FP,
    createNode: LP,
  };
  Lc.createPairs = LP;
  Lc.pairs = zU;
  Lc.resolvePairs = FP;
});
var Fp = I((Wp) => {
  "use strict";
  var $P = te(),
    Mp = er(),
    ea = sr(),
    KU = ar(),
    UP = $c(),
    Zr = class t extends KU.YAMLSeq {
      constructor() {
        (super(),
          (this.add = ea.YAMLMap.prototype.add.bind(this)),
          (this.delete = ea.YAMLMap.prototype.delete.bind(this)),
          (this.get = ea.YAMLMap.prototype.get.bind(this)),
          (this.has = ea.YAMLMap.prototype.has.bind(this)),
          (this.set = ea.YAMLMap.prototype.set.bind(this)),
          (this.tag = t.tag));
      }
      toJSON(e, n) {
        if (!n) return super.toJSON(e);
        let r = new Map();
        n?.onCreate && n.onCreate(r);
        for (let i of this.items) {
          let o, s;
          if (
            ($P.isPair(i)
              ? ((o = Mp.toJS(i.key, "", n)), (s = Mp.toJS(i.value, o, n)))
              : (o = Mp.toJS(i, "", n)),
            r.has(o))
          )
            throw new Error("Ordered maps must not include duplicate keys");
          r.set(o, s);
        }
        return r;
      }
      static from(e, n, r) {
        let i = UP.createPairs(e, n, r),
          o = new this();
        return ((o.items = i.items), o);
      }
    };
  Zr.tag = "tag:yaml.org,2002:omap";
  var HU = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Zr,
    default: !1,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      let n = UP.resolvePairs(t, e),
        r = [];
      for (let { key: i } of n.items)
        $P.isScalar(i) &&
          (r.includes(i.value)
            ? e(`Ordered maps must not include duplicate keys: ${i.value}`)
            : r.push(i.value));
      return Object.assign(new Zr(), n);
    },
    createNode: (t, e, n) => Zr.from(t, e, n),
  };
  Wp.YAMLOMap = Zr;
  Wp.omap = HU;
});
var qP = I((Lp) => {
  "use strict";
  var OP = De();
  function BP({ value: t, source: e }, n) {
    return e && (t ? VP : XP).test.test(e)
      ? e
      : t
        ? n.options.trueStr
        : n.options.falseStr;
  }
  var VP = {
      identify: (t) => t === !0,
      default: !0,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new OP.Scalar(!0),
      stringify: BP,
    },
    XP = {
      identify: (t) => t === !1,
      default: !0,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new OP.Scalar(!1),
      stringify: BP,
    };
  Lp.falseTag = XP;
  Lp.trueTag = VP;
});
var _P = I((Uc) => {
  "use strict";
  var jU = De(),
    $p = ao(),
    YU = {
      identify: (t) => typeof t == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (t) =>
        t.slice(-3).toLowerCase() === "nan"
          ? NaN
          : t[0] === "-"
            ? Number.NEGATIVE_INFINITY
            : Number.POSITIVE_INFINITY,
      stringify: $p.stringifyNumber,
    },
    GU = {
      identify: (t) => typeof t == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (t) => parseFloat(t.replace(/_/g, "")),
      stringify(t) {
        let e = Number(t.value);
        return isFinite(e) ? e.toExponential() : $p.stringifyNumber(t);
      },
    },
    JU = {
      identify: (t) => typeof t == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(t) {
        let e = new jU.Scalar(parseFloat(t.replace(/_/g, ""))),
          n = t.indexOf(".");
        if (n !== -1) {
          let r = t.substring(n + 1).replace(/_/g, "");
          r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
        }
        return e;
      },
      stringify: $p.stringifyNumber,
    };
  Uc.float = JU;
  Uc.floatExp = GU;
  Uc.floatNaN = YU;
});
var KP = I((na) => {
  "use strict";
  var zP = ao(),
    ta = (t) => typeof t == "bigint" || Number.isInteger(t);
  function Oc(t, e, n, { intAsBigInt: r }) {
    let i = t[0];
    if (
      ((i === "-" || i === "+") && (e += 1),
      (t = t.substring(e).replace(/_/g, "")),
      r)
    ) {
      switch (n) {
        case 2:
          t = `0b${t}`;
          break;
        case 8:
          t = `0o${t}`;
          break;
        case 16:
          t = `0x${t}`;
          break;
      }
      let s = BigInt(t);
      return i === "-" ? BigInt(-1) * s : s;
    }
    let o = parseInt(t, n);
    return i === "-" ? -1 * o : o;
  }
  function Up(t, e, n) {
    let { value: r } = t;
    if (ta(r)) {
      let i = r.toString(e);
      return r < 0 ? "-" + n + i.substr(1) : n + i;
    }
    return zP.stringifyNumber(t);
  }
  var ZU = {
      identify: ta,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (t, e, n) => Oc(t, 2, 2, n),
      stringify: (t) => Up(t, 2, "0b"),
    },
    QU = {
      identify: ta,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (t, e, n) => Oc(t, 1, 8, n),
      stringify: (t) => Up(t, 8, "0"),
    },
    eO = {
      identify: ta,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (t, e, n) => Oc(t, 0, 10, n),
      stringify: zP.stringifyNumber,
    },
    tO = {
      identify: ta,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (t, e, n) => Oc(t, 2, 16, n),
      stringify: (t) => Up(t, 16, "0x"),
    };
  na.int = eO;
  na.intBin = ZU;
  na.intHex = tO;
  na.intOct = QU;
});
var Bp = I((Op) => {
  "use strict";
  var Xc = te(),
    Bc = ir(),
    Vc = sr(),
    Qr = class t extends Vc.YAMLMap {
      constructor(e) {
        (super(e), (this.tag = t.tag));
      }
      add(e) {
        let n;
        (Xc.isPair(e)
          ? (n = e)
          : e &&
              typeof e == "object" &&
              "key" in e &&
              "value" in e &&
              e.value === null
            ? (n = new Bc.Pair(e.key, null))
            : (n = new Bc.Pair(e, null)),
          Vc.findPair(this.items, n.key) || this.items.push(n));
      }
      get(e, n) {
        let r = Vc.findPair(this.items, e);
        return !n && Xc.isPair(r)
          ? Xc.isScalar(r.key)
            ? r.key.value
            : r.key
          : r;
      }
      set(e, n) {
        if (typeof n != "boolean")
          throw new Error(
            `Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`,
          );
        let r = Vc.findPair(this.items, e);
        r && !n
          ? this.items.splice(this.items.indexOf(r), 1)
          : !r && n && this.items.push(new Bc.Pair(e));
      }
      toJSON(e, n) {
        return super.toJSON(e, n, Set);
      }
      toString(e, n, r) {
        if (!e) return JSON.stringify(this);
        if (this.hasAllNullValues(!0))
          return super.toString(
            Object.assign({}, e, { allNullValues: !0 }),
            n,
            r,
          );
        throw new Error("Set items must all have null values");
      }
      static from(e, n, r) {
        let { replacer: i } = r,
          o = new this(e);
        if (n && Symbol.iterator in Object(n))
          for (let s of n)
            (typeof i == "function" && (s = i.call(n, s, s)),
              o.items.push(Bc.createPair(s, null, r)));
        return o;
      }
    };
  Qr.tag = "tag:yaml.org,2002:set";
  var nO = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Qr,
    default: !1,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Qr.from(t, e, n),
    resolve(t, e) {
      if (Xc.isMap(t)) {
        if (t.hasAllNullValues(!0)) return Object.assign(new Qr(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    },
  };
  Op.YAMLSet = Qr;
  Op.set = nO;
});
var Xp = I((qc) => {
  "use strict";
  var rO = ao();
  function Vp(t, e) {
    let n = t[0],
      r = n === "-" || n === "+" ? t.substring(1) : t,
      i = (s) => (e ? BigInt(s) : Number(s)),
      o = r
        .replace(/_/g, "")
        .split(":")
        .reduce((s, a) => s * i(60) + i(a), i(0));
    return n === "-" ? i(-1) * o : o;
  }
  function HP(t) {
    let { value: e } = t,
      n = (s) => s;
    if (typeof e == "bigint") n = (s) => BigInt(s);
    else if (isNaN(e) || !isFinite(e)) return rO.stringifyNumber(t);
    let r = "";
    e < 0 && ((r = "-"), (e *= n(-1)));
    let i = n(60),
      o = [e % i];
    return (
      e < 60
        ? o.unshift(0)
        : ((e = (e - o[0]) / i),
          o.unshift(e % i),
          e >= 60 && ((e = (e - o[0]) / i), o.unshift(e))),
      r +
        o
          .map((s) => String(s).padStart(2, "0"))
          .join(":")
          .replace(/000000\d*$/, "")
    );
  }
  var iO = {
      identify: (t) => typeof t == "bigint" || Number.isInteger(t),
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (t, e, { intAsBigInt: n }) => Vp(t, n),
      stringify: HP,
    },
    oO = {
      identify: (t) => typeof t == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (t) => Vp(t, !1),
      stringify: HP,
    },
    jP = {
      identify: (t) => t instanceof Date,
      default: !0,
      tag: "tag:yaml.org,2002:timestamp",
      test: RegExp(
        "^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$",
      ),
      resolve(t) {
        let e = t.match(jP.test);
        if (!e)
          throw new Error(
            "!!timestamp expects a date, starting with yyyy-mm-dd",
          );
        let [, n, r, i, o, s, a] = e.map(Number),
          l = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0,
          u = Date.UTC(n, r - 1, i, o || 0, s || 0, a || 0, l),
          c = e[8];
        if (c && c !== "Z") {
          let d = Vp(c, !1);
          (Math.abs(d) < 30 && (d *= 60), (u -= 6e4 * d));
        }
        return new Date(u);
      },
      stringify: ({ value: t }) =>
        t?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? "",
    };
  qc.floatTime = oO;
  qc.intTime = iO;
  qc.timestamp = jP;
});
var JP = I((GP) => {
  "use strict";
  var sO = oo(),
    aO = Dc(),
    lO = so(),
    uO = Zs(),
    cO = Tp(),
    YP = qP(),
    qp = _P(),
    _c = KP(),
    dO = kc(),
    fO = Fp(),
    mO = $c(),
    hO = Bp(),
    _p = Xp(),
    pO = [
      sO.map,
      lO.seq,
      uO.string,
      aO.nullTag,
      YP.trueTag,
      YP.falseTag,
      _c.intBin,
      _c.intOct,
      _c.int,
      _c.intHex,
      qp.floatNaN,
      qp.floatExp,
      qp.float,
      cO.binary,
      dO.merge,
      fO.omap,
      mO.pairs,
      hO.set,
      _p.intTime,
      _p.floatTime,
      _p.timestamp,
    ];
  GP.schema = pO;
});
var aA = I((Hp) => {
  "use strict";
  var tA = oo(),
    gO = Dc(),
    nA = so(),
    bO = Zs(),
    wO = Cp(),
    zp = Rp(),
    Kp = Pp(),
    SO = DP(),
    yO = MP(),
    rA = Tp(),
    ra = kc(),
    iA = Fp(),
    oA = $c(),
    ZP = JP(),
    sA = Bp(),
    zc = Xp(),
    QP = new Map([
      ["core", SO.schema],
      ["failsafe", [tA.map, nA.seq, bO.string]],
      ["json", yO.schema],
      ["yaml11", ZP.schema],
      ["yaml-1.1", ZP.schema],
    ]),
    eA = {
      binary: rA.binary,
      bool: wO.boolTag,
      float: zp.float,
      floatExp: zp.floatExp,
      floatNaN: zp.floatNaN,
      floatTime: zc.floatTime,
      int: Kp.int,
      intHex: Kp.intHex,
      intOct: Kp.intOct,
      intTime: zc.intTime,
      map: tA.map,
      merge: ra.merge,
      null: gO.nullTag,
      omap: iA.omap,
      pairs: oA.pairs,
      seq: nA.seq,
      set: sA.set,
      timestamp: zc.timestamp,
    },
    vO = {
      "tag:yaml.org,2002:binary": rA.binary,
      "tag:yaml.org,2002:merge": ra.merge,
      "tag:yaml.org,2002:omap": iA.omap,
      "tag:yaml.org,2002:pairs": oA.pairs,
      "tag:yaml.org,2002:set": sA.set,
      "tag:yaml.org,2002:timestamp": zc.timestamp,
    };
  function kO(t, e, n) {
    let r = QP.get(e);
    if (r && !t)
      return n && !r.includes(ra.merge) ? r.concat(ra.merge) : r.slice();
    let i = r;
    if (!i)
      if (Array.isArray(t)) i = [];
      else {
        let o = Array.from(QP.keys())
          .filter((s) => s !== "yaml11")
          .map((s) => JSON.stringify(s))
          .join(", ");
        throw new Error(
          `Unknown schema "${e}"; use one of ${o} or define customTags array`,
        );
      }
    if (Array.isArray(t)) for (let o of t) i = i.concat(o);
    else typeof t == "function" && (i = t(i.slice()));
    return (
      n && (i = i.concat(ra.merge)),
      i.reduce((o, s) => {
        let a = typeof s == "string" ? eA[s] : s;
        if (!a) {
          let l = JSON.stringify(s),
            u = Object.keys(eA)
              .map((c) => JSON.stringify(c))
              .join(", ");
          throw new Error(`Unknown custom tag ${l}; use one of ${u}`);
        }
        return (o.includes(a) || o.push(a), o);
      }, [])
    );
  }
  Hp.coreKnownTags = vO;
  Hp.getTags = kO;
});
var Gp = I((lA) => {
  "use strict";
  var jp = te(),
    CO = oo(),
    xO = so(),
    RO = Zs(),
    Kc = aA(),
    EO = (t, e) => (t.key < e.key ? -1 : t.key > e.key ? 1 : 0),
    Yp = class t {
      constructor({
        compat: e,
        customTags: n,
        merge: r,
        resolveKnownTags: i,
        schema: o,
        sortMapEntries: s,
        toStringDefaults: a,
      }) {
        ((this.compat = Array.isArray(e)
          ? Kc.getTags(e, "compat")
          : e
            ? Kc.getTags(null, e)
            : null),
          (this.name = (typeof o == "string" && o) || "core"),
          (this.knownTags = i ? Kc.coreKnownTags : {}),
          (this.tags = Kc.getTags(n, this.name, r)),
          (this.toStringOptions = a ?? null),
          Object.defineProperty(this, jp.MAP, { value: CO.map }),
          Object.defineProperty(this, jp.SCALAR, { value: RO.string }),
          Object.defineProperty(this, jp.SEQ, { value: xO.seq }),
          (this.sortMapEntries =
            typeof s == "function" ? s : s === !0 ? EO : null));
      }
      clone() {
        let e = Object.create(
          t.prototype,
          Object.getOwnPropertyDescriptors(this),
        );
        return ((e.tags = this.tags.slice()), e);
      }
    };
  lA.Schema = Yp;
});
var cA = I((uA) => {
  "use strict";
  var PO = te(),
    Jp = js(),
    ia = _s();
  function AO(t, e) {
    let n = [],
      r = e.directives === !0;
    if (e.directives !== !1 && t.directives) {
      let l = t.directives.toString(t);
      l ? (n.push(l), (r = !0)) : t.directives.docStart && (r = !0);
    }
    r && n.push("---");
    let i = Jp.createStringifyContext(t, e),
      { commentString: o } = i.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      let l = o(t.commentBefore);
      n.unshift(ia.indentComment(l, ""));
    }
    let s = !1,
      a = null;
    if (t.contents) {
      if (PO.isNode(t.contents)) {
        if (
          (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore)
        ) {
          let c = o(t.contents.commentBefore);
          n.push(ia.indentComment(c, ""));
        }
        ((i.forceBlockIndent = !!t.comment), (a = t.contents.comment));
      }
      let l = a ? void 0 : () => (s = !0),
        u = Jp.stringify(t.contents, i, () => (a = null), l);
      (a && (u += ia.lineComment(u, "", o(a))),
        (u[0] === "|" || u[0] === ">") && n[n.length - 1] === "---"
          ? (n[n.length - 1] = `--- ${u}`)
          : n.push(u));
    } else n.push(Jp.stringify(t.contents, i));
    if (t.directives?.docEnd)
      if (t.comment) {
        let l = o(t.comment);
        l.includes(`
`)
          ? (n.push("..."), n.push(ia.indentComment(l, "")))
          : n.push(`... ${l}`);
      } else n.push("...");
    else {
      let l = t.comment;
      (l && s && (l = l.replace(/^\n+/, "")),
        l &&
          ((!s || a) && n[n.length - 1] !== "" && n.push(""),
          n.push(ia.indentComment(o(l), ""))));
    }
    return (
      n.join(`
`) +
      `
`
    );
  }
  uA.stringifyDocument = AO;
});
var oa = I((dA) => {
  "use strict";
  var NO = Xs(),
    lo = mc(),
    Wt = te(),
    DO = ir(),
    TO = er(),
    IO = Gp(),
    MO = cA(),
    Zp = uc(),
    WO = np(),
    FO = qs(),
    Qp = tp(),
    eg = class t {
      constructor(e, n, r) {
        ((this.commentBefore = null),
          (this.comment = null),
          (this.errors = []),
          (this.warnings = []),
          Object.defineProperty(this, Wt.NODE_TYPE, { value: Wt.DOC }));
        let i = null;
        typeof n == "function" || Array.isArray(n)
          ? (i = n)
          : r === void 0 && n && ((r = n), (n = void 0));
        let o = Object.assign(
          {
            intAsBigInt: !1,
            keepSourceTokens: !1,
            logLevel: "warn",
            prettyErrors: !0,
            strict: !0,
            stringKeys: !1,
            uniqueKeys: !0,
            version: "1.2",
          },
          r,
        );
        this.options = o;
        let { version: s } = o;
        (r?._directives
          ? ((this.directives = r._directives.atDocument()),
            this.directives.yaml.explicit && (s = this.directives.yaml.version))
          : (this.directives = new Qp.Directives({ version: s })),
          this.setSchema(s, r),
          (this.contents = e === void 0 ? null : this.createNode(e, i, r)));
      }
      clone() {
        let e = Object.create(t.prototype, {
          [Wt.NODE_TYPE]: { value: Wt.DOC },
        });
        return (
          (e.commentBefore = this.commentBefore),
          (e.comment = this.comment),
          (e.errors = this.errors.slice()),
          (e.warnings = this.warnings.slice()),
          (e.options = Object.assign({}, this.options)),
          this.directives && (e.directives = this.directives.clone()),
          (e.schema = this.schema.clone()),
          (e.contents = Wt.isNode(this.contents)
            ? this.contents.clone(e.schema)
            : this.contents),
          this.range && (e.range = this.range.slice()),
          e
        );
      }
      add(e) {
        uo(this.contents) && this.contents.add(e);
      }
      addIn(e, n) {
        uo(this.contents) && this.contents.addIn(e, n);
      }
      createAlias(e, n) {
        if (!e.anchor) {
          let r = Zp.anchorNames(this);
          e.anchor = !n || r.has(n) ? Zp.findNewAnchor(n || "a", r) : n;
        }
        return new NO.Alias(e.anchor);
      }
      createNode(e, n, r) {
        let i;
        if (typeof n == "function") ((e = n.call({ "": e }, "", e)), (i = n));
        else if (Array.isArray(n)) {
          let g = (b) =>
              typeof b == "number" ||
              b instanceof String ||
              b instanceof Number,
            S = n.filter(g).map(String);
          (S.length > 0 && (n = n.concat(S)), (i = n));
        } else r === void 0 && n && ((r = n), (n = void 0));
        let {
            aliasDuplicateObjects: o,
            anchorPrefix: s,
            flow: a,
            keepUndefined: l,
            onTagObj: u,
            tag: c,
          } = r ?? {},
          {
            onAnchor: d,
            setAnchors: f,
            sourceObjects: m,
          } = Zp.createNodeAnchors(this, s || "a"),
          h = {
            aliasDuplicateObjects: o ?? !0,
            keepUndefined: l ?? !1,
            onAnchor: d,
            onTagObj: u,
            replacer: i,
            schema: this.schema,
            sourceObjects: m,
          },
          p = FO.createNode(e, c, h);
        return (a && Wt.isCollection(p) && (p.flow = !0), f(), p);
      }
      createPair(e, n, r = {}) {
        let i = this.createNode(e, null, r),
          o = this.createNode(n, null, r);
        return new DO.Pair(i, o);
      }
      delete(e) {
        return uo(this.contents) ? this.contents.delete(e) : !1;
      }
      deleteIn(e) {
        return lo.isEmptyPath(e)
          ? this.contents == null
            ? !1
            : ((this.contents = null), !0)
          : uo(this.contents)
            ? this.contents.deleteIn(e)
            : !1;
      }
      get(e, n) {
        return Wt.isCollection(this.contents)
          ? this.contents.get(e, n)
          : void 0;
      }
      getIn(e, n) {
        return lo.isEmptyPath(e)
          ? !n && Wt.isScalar(this.contents)
            ? this.contents.value
            : this.contents
          : Wt.isCollection(this.contents)
            ? this.contents.getIn(e, n)
            : void 0;
      }
      has(e) {
        return Wt.isCollection(this.contents) ? this.contents.has(e) : !1;
      }
      hasIn(e) {
        return lo.isEmptyPath(e)
          ? this.contents !== void 0
          : Wt.isCollection(this.contents)
            ? this.contents.hasIn(e)
            : !1;
      }
      set(e, n) {
        this.contents == null
          ? (this.contents = lo.collectionFromPath(this.schema, [e], n))
          : uo(this.contents) && this.contents.set(e, n);
      }
      setIn(e, n) {
        lo.isEmptyPath(e)
          ? (this.contents = n)
          : this.contents == null
            ? (this.contents = lo.collectionFromPath(
                this.schema,
                Array.from(e),
                n,
              ))
            : uo(this.contents) && this.contents.setIn(e, n);
      }
      setSchema(e, n = {}) {
        typeof e == "number" && (e = String(e));
        let r;
        switch (e) {
          case "1.1":
            (this.directives
              ? (this.directives.yaml.version = "1.1")
              : (this.directives = new Qp.Directives({ version: "1.1" })),
              (r = { resolveKnownTags: !1, schema: "yaml-1.1" }));
            break;
          case "1.2":
          case "next":
            (this.directives
              ? (this.directives.yaml.version = e)
              : (this.directives = new Qp.Directives({ version: e })),
              (r = { resolveKnownTags: !0, schema: "core" }));
            break;
          case null:
            (this.directives && delete this.directives, (r = null));
            break;
          default: {
            let i = JSON.stringify(e);
            throw new Error(
              `Expected '1.1', '1.2' or null as first argument, but found: ${i}`,
            );
          }
        }
        if (n.schema instanceof Object) this.schema = n.schema;
        else if (r) this.schema = new IO.Schema(Object.assign(r, n));
        else
          throw new Error(
            "With a null YAML version, the { schema: Schema } option is required",
          );
      }
      toJS({
        json: e,
        jsonArg: n,
        mapAsMap: r,
        maxAliasCount: i,
        onAnchor: o,
        reviver: s,
      } = {}) {
        let a = {
            anchors: new Map(),
            doc: this,
            keep: !e,
            mapAsMap: r === !0,
            mapKeyWarned: !1,
            maxAliasCount: typeof i == "number" ? i : 100,
          },
          l = TO.toJS(this.contents, n ?? "", a);
        if (typeof o == "function")
          for (let { count: u, res: c } of a.anchors.values()) o(c, u);
        return typeof s == "function"
          ? WO.applyReviver(s, { "": l }, "", l)
          : l;
      }
      toJSON(e, n) {
        return this.toJS({ json: !0, jsonArg: e, mapAsMap: !1, onAnchor: n });
      }
      toString(e = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if (
          "indent" in e &&
          (!Number.isInteger(e.indent) || Number(e.indent) <= 0)
        ) {
          let n = JSON.stringify(e.indent);
          throw new Error(
            `"indent" option must be a positive integer, not ${n}`,
          );
        }
        return MO.stringifyDocument(this, e);
      }
    };
  function uo(t) {
    if (Wt.isCollection(t)) return !0;
    throw new Error("Expected a YAML collection as document contents");
  }
  dA.Document = eg;
});
var la = I((aa) => {
  "use strict";
  var sa = class extends Error {
      constructor(e, n, r, i) {
        (super(),
          (this.name = e),
          (this.code = r),
          (this.message = i),
          (this.pos = n));
      }
    },
    tg = class extends sa {
      constructor(e, n, r) {
        super("YAMLParseError", e, n, r);
      }
    },
    ng = class extends sa {
      constructor(e, n, r) {
        super("YAMLWarning", e, n, r);
      }
    },
    LO = (t, e) => (n) => {
      if (n.pos[0] === -1) return;
      n.linePos = n.pos.map((a) => e.linePos(a));
      let { line: r, col: i } = n.linePos[0];
      n.message += ` at line ${r}, column ${i}`;
      let o = i - 1,
        s = t
          .substring(e.lineStarts[r - 1], e.lineStarts[r])
          .replace(/[\n\r]+$/, "");
      if (o >= 60 && s.length > 80) {
        let a = Math.min(o - 39, s.length - 79);
        ((s = "\u2026" + s.substring(a)), (o -= a - 1));
      }
      if (
        (s.length > 80 && (s = s.substring(0, 79) + "\u2026"),
        r > 1 && /^ *$/.test(s.substring(0, o)))
      ) {
        let a = t.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
        (a.length > 80 &&
          (a =
            a.substring(0, 79) +
            `\u2026
`),
          (s = a + s));
      }
      if (/[^ ]/.test(s)) {
        let a = 1,
          l = n.linePos[1];
        l?.line === r &&
          l.col > i &&
          (a = Math.max(1, Math.min(l.col - i, 80 - o)));
        let u = " ".repeat(o) + "^".repeat(a);
        n.message += `:

${s}
${u}
`;
      }
    };
  aa.YAMLError = sa;
  aa.YAMLParseError = tg;
  aa.YAMLWarning = ng;
  aa.prettifyError = LO;
});
var ua = I((fA) => {
  "use strict";
  function $O(
    t,
    {
      flow: e,
      indicator: n,
      next: r,
      offset: i,
      onError: o,
      parentIndent: s,
      startOnNewline: a,
    },
  ) {
    let l = !1,
      u = a,
      c = a,
      d = "",
      f = "",
      m = !1,
      h = !1,
      p = null,
      g = null,
      S = null,
      b = null,
      w = null,
      v = null,
      x = null;
    for (let E of t)
      switch (
        (h &&
          (E.type !== "space" &&
            E.type !== "newline" &&
            E.type !== "comma" &&
            o(
              E.offset,
              "MISSING_CHAR",
              "Tags and anchors must be separated from the next token by white space",
            ),
          (h = !1)),
        p &&
          (u &&
            E.type !== "comment" &&
            E.type !== "newline" &&
            o(p, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
          (p = null)),
        E.type)
      ) {
        case "space":
          (!e &&
            (n !== "doc-start" || r?.type !== "flow-collection") &&
            E.source.includes("	") &&
            (p = E),
            (c = !0));
          break;
        case "comment": {
          c ||
            o(
              E,
              "MISSING_CHAR",
              "Comments must be separated from other tokens by white space characters",
            );
          let D = E.source.substring(1) || " ";
          (d ? (d += f + D) : (d = D), (f = ""), (u = !1));
          break;
        }
        case "newline":
          (u
            ? d
              ? (d += E.source)
              : (!v || n !== "seq-item-ind") && (l = !0)
            : (f += E.source),
            (u = !0),
            (m = !0),
            (g || S) && (b = E),
            (c = !0));
          break;
        case "anchor":
          (g && o(E, "MULTIPLE_ANCHORS", "A node can have at most one anchor"),
            E.source.endsWith(":") &&
              o(
                E.offset + E.source.length - 1,
                "BAD_ALIAS",
                "Anchor ending in : is ambiguous",
                !0,
              ),
            (g = E),
            x ?? (x = E.offset),
            (u = !1),
            (c = !1),
            (h = !0));
          break;
        case "tag": {
          (S && o(E, "MULTIPLE_TAGS", "A node can have at most one tag"),
            (S = E),
            x ?? (x = E.offset),
            (u = !1),
            (c = !1),
            (h = !0));
          break;
        }
        case n:
          ((g || S) &&
            o(
              E,
              "BAD_PROP_ORDER",
              `Anchors and tags must be after the ${E.source} indicator`,
            ),
            v &&
              o(
                E,
                "UNEXPECTED_TOKEN",
                `Unexpected ${E.source} in ${e ?? "collection"}`,
              ),
            (v = E),
            (u = n === "seq-item-ind" || n === "explicit-key-ind"),
            (c = !1));
          break;
        case "comma":
          if (e) {
            (w && o(E, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`),
              (w = E),
              (u = !1),
              (c = !1));
            break;
          }
        default:
          (o(E, "UNEXPECTED_TOKEN", `Unexpected ${E.type} token`),
            (u = !1),
            (c = !1));
      }
    let P = t[t.length - 1],
      N = P ? P.offset + P.source.length : i;
    return (
      h &&
        r &&
        r.type !== "space" &&
        r.type !== "newline" &&
        r.type !== "comma" &&
        (r.type !== "scalar" || r.source !== "") &&
        o(
          r.offset,
          "MISSING_CHAR",
          "Tags and anchors must be separated from the next token by white space",
        ),
      p &&
        ((u && p.indent <= s) ||
          r?.type === "block-map" ||
          r?.type === "block-seq") &&
        o(p, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
      {
        comma: w,
        found: v,
        spaceBefore: l,
        comment: d,
        hasNewline: m,
        anchor: g,
        tag: S,
        newlineAfterProp: b,
        end: N,
        start: x ?? N,
      }
    );
  }
  fA.resolveProps = $O;
});
var Hc = I((mA) => {
  "use strict";
  function rg(t) {
    if (!t) return null;
    switch (t.type) {
      case "alias":
      case "scalar":
      case "double-quoted-scalar":
      case "single-quoted-scalar":
        if (
          t.source.includes(`
`)
        )
          return !0;
        if (t.end) {
          for (let e of t.end) if (e.type === "newline") return !0;
        }
        return !1;
      case "flow-collection":
        for (let e of t.items) {
          for (let n of e.start) if (n.type === "newline") return !0;
          if (e.sep) {
            for (let n of e.sep) if (n.type === "newline") return !0;
          }
          if (rg(e.key) || rg(e.value)) return !0;
        }
        return !1;
      default:
        return !0;
    }
  }
  mA.containsNewline = rg;
});
var ig = I((hA) => {
  "use strict";
  var UO = Hc();
  function OO(t, e, n) {
    if (e?.type === "flow-collection") {
      let r = e.end[0];
      r.indent === t &&
        (r.source === "]" || r.source === "}") &&
        UO.containsNewline(e) &&
        n(
          r,
          "BAD_INDENT",
          "Flow end indicator should be more indented than parent",
          !0,
        );
    }
  }
  hA.flowIndentCheck = OO;
});
var og = I((gA) => {
  "use strict";
  var pA = te();
  function BO(t, e, n) {
    let { uniqueKeys: r } = t.options;
    if (r === !1) return !1;
    let i =
      typeof r == "function"
        ? r
        : (o, s) =>
            o === s ||
            (pA.isScalar(o) && pA.isScalar(s) && o.value === s.value);
    return e.some((o) => i(o.key, n));
  }
  gA.mapIncludes = BO;
});
var kA = I((vA) => {
  "use strict";
  var bA = ir(),
    VO = sr(),
    wA = ua(),
    XO = Hc(),
    SA = ig(),
    qO = og(),
    yA = "All mapping items must start at the same column";
  function _O({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    let s = o?.nodeClass ?? VO.YAMLMap,
      a = new s(n.schema);
    n.atRoot && (n.atRoot = !1);
    let l = r.offset,
      u = null;
    for (let c of r.items) {
      let { start: d, key: f, sep: m, value: h } = c,
        p = wA.resolveProps(d, {
          indicator: "explicit-key-ind",
          next: f ?? m?.[0],
          offset: l,
          onError: i,
          parentIndent: r.indent,
          startOnNewline: !0,
        }),
        g = !p.found;
      if (g) {
        if (
          (f &&
            (f.type === "block-seq"
              ? i(
                  l,
                  "BLOCK_AS_IMPLICIT_KEY",
                  "A block sequence may not be used as an implicit map key",
                )
              : "indent" in f &&
                f.indent !== r.indent &&
                i(l, "BAD_INDENT", yA)),
          !p.anchor && !p.tag && !m)
        ) {
          ((u = p.end),
            p.comment &&
              (a.comment
                ? (a.comment +=
                    `
` + p.comment)
                : (a.comment = p.comment)));
          continue;
        }
        (p.newlineAfterProp || XO.containsNewline(f)) &&
          i(
            f ?? d[d.length - 1],
            "MULTILINE_IMPLICIT_KEY",
            "Implicit keys need to be on a single line",
          );
      } else p.found?.indent !== r.indent && i(l, "BAD_INDENT", yA);
      n.atKey = !0;
      let S = p.end,
        b = f ? t(n, f, p, i) : e(n, S, d, null, p, i);
      (n.schema.compat && SA.flowIndentCheck(r.indent, f, i),
        (n.atKey = !1),
        qO.mapIncludes(n, a.items, b) &&
          i(S, "DUPLICATE_KEY", "Map keys must be unique"));
      let w = wA.resolveProps(m ?? [], {
        indicator: "map-value-ind",
        next: h,
        offset: b.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !f || f.type === "block-scalar",
      });
      if (((l = w.end), w.found)) {
        g &&
          (h?.type === "block-map" &&
            !w.hasNewline &&
            i(
              l,
              "BLOCK_AS_IMPLICIT_KEY",
              "Nested mappings are not allowed in compact mappings",
            ),
          n.options.strict &&
            p.start < w.found.offset - 1024 &&
            i(
              b.range,
              "KEY_OVER_1024_CHARS",
              "The : indicator must be at most 1024 chars after the start of an implicit block mapping key",
            ));
        let v = h ? t(n, h, w, i) : e(n, l, m, null, w, i);
        (n.schema.compat && SA.flowIndentCheck(r.indent, h, i),
          (l = v.range[2]));
        let x = new bA.Pair(b, v);
        (n.options.keepSourceTokens && (x.srcToken = c), a.items.push(x));
      } else {
        (g &&
          i(
            b.range,
            "MISSING_CHAR",
            "Implicit map keys need to be followed by map values",
          ),
          w.comment &&
            (b.comment
              ? (b.comment +=
                  `
` + w.comment)
              : (b.comment = w.comment)));
        let v = new bA.Pair(b);
        (n.options.keepSourceTokens && (v.srcToken = c), a.items.push(v));
      }
    }
    return (
      u && u < l && i(u, "IMPOSSIBLE", "Map comment with trailing content"),
      (a.range = [r.offset, l, u ?? l]),
      a
    );
  }
  vA.resolveBlockMap = _O;
});
var xA = I((CA) => {
  "use strict";
  var zO = ar(),
    KO = ua(),
    HO = ig();
  function jO({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    let s = o?.nodeClass ?? zO.YAMLSeq,
      a = new s(n.schema);
    (n.atRoot && (n.atRoot = !1), n.atKey && (n.atKey = !1));
    let l = r.offset,
      u = null;
    for (let { start: c, value: d } of r.items) {
      let f = KO.resolveProps(c, {
        indicator: "seq-item-ind",
        next: d,
        offset: l,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !0,
      });
      if (!f.found)
        if (f.anchor || f.tag || d)
          d?.type === "block-seq"
            ? i(
                f.end,
                "BAD_INDENT",
                "All sequence items must start at the same column",
              )
            : i(l, "MISSING_CHAR", "Sequence item without - indicator");
        else {
          ((u = f.end), f.comment && (a.comment = f.comment));
          continue;
        }
      let m = d ? t(n, d, f, i) : e(n, f.end, c, null, f, i);
      (n.schema.compat && HO.flowIndentCheck(r.indent, d, i),
        (l = m.range[2]),
        a.items.push(m));
    }
    return ((a.range = [r.offset, l, u ?? l]), a);
  }
  CA.resolveBlockSeq = jO;
});
var co = I((RA) => {
  "use strict";
  function YO(t, e, n, r) {
    let i = "";
    if (t) {
      let o = !1,
        s = "";
      for (let a of t) {
        let { source: l, type: u } = a;
        switch (u) {
          case "space":
            o = !0;
            break;
          case "comment": {
            n &&
              !o &&
              r(
                a,
                "MISSING_CHAR",
                "Comments must be separated from other tokens by white space characters",
              );
            let c = l.substring(1) || " ";
            (i ? (i += s + c) : (i = c), (s = ""));
            break;
          }
          case "newline":
            (i && (s += l), (o = !0));
            break;
          default:
            r(a, "UNEXPECTED_TOKEN", `Unexpected ${u} at node end`);
        }
        e += l.length;
      }
    }
    return { comment: i, offset: e };
  }
  RA.resolveEnd = YO;
});
var NA = I((AA) => {
  "use strict";
  var GO = te(),
    JO = ir(),
    EA = sr(),
    ZO = ar(),
    QO = co(),
    PA = ua(),
    eB = Hc(),
    tB = og(),
    sg = "Block collections are not allowed within flow collections",
    ag = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function nB({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    let s = r.start.source === "{",
      a = s ? "flow map" : "flow sequence",
      l = o?.nodeClass ?? (s ? EA.YAMLMap : ZO.YAMLSeq),
      u = new l(n.schema);
    u.flow = !0;
    let c = n.atRoot;
    (c && (n.atRoot = !1), n.atKey && (n.atKey = !1));
    let d = r.offset + r.start.source.length;
    for (let g = 0; g < r.items.length; ++g) {
      let S = r.items[g],
        { start: b, key: w, sep: v, value: x } = S,
        P = PA.resolveProps(b, {
          flow: a,
          indicator: "explicit-key-ind",
          next: w ?? v?.[0],
          offset: d,
          onError: i,
          parentIndent: r.indent,
          startOnNewline: !1,
        });
      if (!P.found) {
        if (!P.anchor && !P.tag && !v && !x) {
          (g === 0 && P.comma
            ? i(P.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`)
            : g < r.items.length - 1 &&
              i(P.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${a}`),
            P.comment &&
              (u.comment
                ? (u.comment +=
                    `
` + P.comment)
                : (u.comment = P.comment)),
            (d = P.end));
          continue;
        }
        !s &&
          n.options.strict &&
          eB.containsNewline(w) &&
          i(
            w,
            "MULTILINE_IMPLICIT_KEY",
            "Implicit keys of flow sequence pairs need to be on a single line",
          );
      }
      if (g === 0)
        P.comma && i(P.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`);
      else if (
        (P.comma || i(P.start, "MISSING_CHAR", `Missing , between ${a} items`),
        P.comment)
      ) {
        let N = "";
        e: for (let E of b)
          switch (E.type) {
            case "comma":
            case "space":
              break;
            case "comment":
              N = E.source.substring(1);
              break e;
            default:
              break e;
          }
        if (N) {
          let E = u.items[u.items.length - 1];
          (GO.isPair(E) && (E = E.value ?? E.key),
            E.comment
              ? (E.comment +=
                  `
` + N)
              : (E.comment = N),
            (P.comment = P.comment.substring(N.length + 1)));
        }
      }
      if (!s && !v && !P.found) {
        let N = x ? t(n, x, P, i) : e(n, P.end, v, null, P, i);
        (u.items.push(N),
          (d = N.range[2]),
          ag(x) && i(N.range, "BLOCK_IN_FLOW", sg));
      } else {
        n.atKey = !0;
        let N = P.end,
          E = w ? t(n, w, P, i) : e(n, N, b, null, P, i);
        (ag(w) && i(E.range, "BLOCK_IN_FLOW", sg), (n.atKey = !1));
        let D = PA.resolveProps(v ?? [], {
          flow: a,
          indicator: "map-value-ind",
          next: x,
          offset: E.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: !1,
        });
        if (D.found) {
          if (!s && !P.found && n.options.strict) {
            if (v)
              for (let R of v) {
                if (R === D.found) break;
                if (R.type === "newline") {
                  i(
                    R,
                    "MULTILINE_IMPLICIT_KEY",
                    "Implicit keys of flow sequence pairs need to be on a single line",
                  );
                  break;
                }
              }
            P.start < D.found.offset - 1024 &&
              i(
                D.found,
                "KEY_OVER_1024_CHARS",
                "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key",
              );
          }
        } else
          x &&
            ("source" in x && x.source?.[0] === ":"
              ? i(x, "MISSING_CHAR", `Missing space after : in ${a}`)
              : i(
                  D.start,
                  "MISSING_CHAR",
                  `Missing , or : between ${a} items`,
                ));
        let _ = x ? t(n, x, D, i) : D.found ? e(n, D.end, v, null, D, i) : null;
        _
          ? ag(x) && i(_.range, "BLOCK_IN_FLOW", sg)
          : D.comment &&
            (E.comment
              ? (E.comment +=
                  `
` + D.comment)
              : (E.comment = D.comment));
        let q = new JO.Pair(E, _);
        if ((n.options.keepSourceTokens && (q.srcToken = S), s)) {
          let R = u;
          (tB.mapIncludes(n, R.items, E) &&
            i(N, "DUPLICATE_KEY", "Map keys must be unique"),
            R.items.push(q));
        } else {
          let R = new EA.YAMLMap(n.schema);
          ((R.flow = !0), R.items.push(q));
          let T = (_ ?? E).range;
          ((R.range = [E.range[0], T[1], T[2]]), u.items.push(R));
        }
        d = _ ? _.range[2] : D.end;
      }
    }
    let f = s ? "}" : "]",
      [m, ...h] = r.end,
      p = d;
    if (m?.source === f) p = m.offset + m.source.length;
    else {
      let g = a[0].toUpperCase() + a.substring(1),
        S = c
          ? `${g} must end with a ${f}`
          : `${g} in block collection must be sufficiently indented and end with a ${f}`;
      (i(d, c ? "MISSING_CHAR" : "BAD_INDENT", S),
        m && m.source.length !== 1 && h.unshift(m));
    }
    if (h.length > 0) {
      let g = QO.resolveEnd(h, p, n.options.strict, i);
      (g.comment &&
        (u.comment
          ? (u.comment +=
              `
` + g.comment)
          : (u.comment = g.comment)),
        (u.range = [r.offset, p, g.offset]));
    } else u.range = [r.offset, p, p];
    return u;
  }
  AA.resolveFlowCollection = nB;
});
var TA = I((DA) => {
  "use strict";
  var rB = te(),
    iB = De(),
    oB = sr(),
    sB = ar(),
    aB = kA(),
    lB = xA(),
    uB = NA();
  function lg(t, e, n, r, i, o) {
    let s =
        n.type === "block-map"
          ? aB.resolveBlockMap(t, e, n, r, o)
          : n.type === "block-seq"
            ? lB.resolveBlockSeq(t, e, n, r, o)
            : uB.resolveFlowCollection(t, e, n, r, o),
      a = s.constructor;
    return i === "!" || i === a.tagName
      ? ((s.tag = a.tagName), s)
      : (i && (s.tag = i), s);
  }
  function cB(t, e, n, r, i) {
    let o = r.tag,
      s = o
        ? e.directives.tagName(o.source, (f) => i(o, "TAG_RESOLVE_FAILED", f))
        : null;
    if (n.type === "block-seq") {
      let { anchor: f, newlineAfterProp: m } = r,
        h = f && o ? (f.offset > o.offset ? f : o) : (f ?? o);
      h &&
        (!m || m.offset < h.offset) &&
        i(h, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    let a =
      n.type === "block-map"
        ? "map"
        : n.type === "block-seq"
          ? "seq"
          : n.start.source === "{"
            ? "map"
            : "seq";
    if (
      !o ||
      !s ||
      s === "!" ||
      (s === oB.YAMLMap.tagName && a === "map") ||
      (s === sB.YAMLSeq.tagName && a === "seq")
    )
      return lg(t, e, n, i, s);
    let l = e.schema.tags.find((f) => f.tag === s && f.collection === a);
    if (!l) {
      let f = e.schema.knownTags[s];
      if (f?.collection === a)
        (e.schema.tags.push(Object.assign({}, f, { default: !1 })), (l = f));
      else
        return (
          f
            ? i(
                o,
                "BAD_COLLECTION_TYPE",
                `${f.tag} used for ${a} collection, but expects ${f.collection ?? "scalar"}`,
                !0,
              )
            : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${s}`, !0),
          lg(t, e, n, i, s)
        );
    }
    let u = lg(t, e, n, i, s, l),
      c = l.resolve?.(u, (f) => i(o, "TAG_RESOLVE_FAILED", f), e.options) ?? u,
      d = rB.isNode(c) ? c : new iB.Scalar(c);
    return (
      (d.range = u.range),
      (d.tag = s),
      l?.format && (d.format = l.format),
      d
    );
  }
  DA.composeCollection = cB;
});
var cg = I((IA) => {
  "use strict";
  var ug = De();
  function dB(t, e, n) {
    let r = e.offset,
      i = fB(e, t.options.strict, n);
    if (!i) return { value: "", type: null, comment: "", range: [r, r, r] };
    let o = i.mode === ">" ? ug.Scalar.BLOCK_FOLDED : ug.Scalar.BLOCK_LITERAL,
      s = e.source ? mB(e.source) : [],
      a = s.length;
    for (let p = s.length - 1; p >= 0; --p) {
      let g = s[p][1];
      if (g === "" || g === "\r") a = p;
      else break;
    }
    if (a === 0) {
      let p =
          i.chomp === "+" && s.length > 0
            ? `
`.repeat(Math.max(1, s.length - 1))
            : "",
        g = r + i.length;
      return (
        e.source && (g += e.source.length),
        { value: p, type: o, comment: i.comment, range: [r, g, g] }
      );
    }
    let l = e.indent + i.indent,
      u = e.offset + i.length,
      c = 0;
    for (let p = 0; p < a; ++p) {
      let [g, S] = s[p];
      if (S === "" || S === "\r")
        i.indent === 0 && g.length > l && (l = g.length);
      else {
        (g.length < l &&
          n(
            u + g.length,
            "MISSING_CHAR",
            "Block scalars with more-indented leading empty lines must use an explicit indentation indicator",
          ),
          i.indent === 0 && (l = g.length),
          (c = p),
          l === 0 &&
            !t.atRoot &&
            n(
              u,
              "BAD_INDENT",
              "Block scalar values in collections must be indented",
            ));
        break;
      }
      u += g.length + S.length + 1;
    }
    for (let p = s.length - 1; p >= a; --p) s[p][0].length > l && (a = p + 1);
    let d = "",
      f = "",
      m = !1;
    for (let p = 0; p < c; ++p)
      d +=
        s[p][0].slice(l) +
        `
`;
    for (let p = c; p < a; ++p) {
      let [g, S] = s[p];
      u += g.length + S.length + 1;
      let b = S[S.length - 1] === "\r";
      if ((b && (S = S.slice(0, -1)), S && g.length < l)) {
        let v = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        (n(u - S.length - (b ? 2 : 1), "BAD_INDENT", v), (g = ""));
      }
      o === ug.Scalar.BLOCK_LITERAL
        ? ((d += f + g.slice(l) + S),
          (f = `
`))
        : g.length > l || S[0] === "	"
          ? (f === " "
              ? (f = `
`)
              : !m &&
                f ===
                  `
` &&
                (f = `

`),
            (d += f + g.slice(l) + S),
            (f = `
`),
            (m = !0))
          : S === ""
            ? f ===
              `
`
              ? (d += `
`)
              : (f = `
`)
            : ((d += f + S), (f = " "), (m = !1));
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let p = a; p < s.length; ++p)
          d +=
            `
` + s[p][0].slice(l);
        d[d.length - 1] !==
          `
` &&
          (d += `
`);
        break;
      default:
        d += `
`;
    }
    let h = r + i.length + e.source.length;
    return { value: d, type: o, comment: i.comment, range: [r, h, h] };
  }
  function fB({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header")
      return (r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null);
    let { source: i } = e[0],
      o = i[0],
      s = 0,
      a = "",
      l = -1;
    for (let f = 1; f < i.length; ++f) {
      let m = i[f];
      if (!a && (m === "-" || m === "+")) a = m;
      else {
        let h = Number(m);
        !s && h ? (s = h) : l === -1 && (l = t + f);
      }
    }
    l !== -1 &&
      r(
        l,
        "UNEXPECTED_TOKEN",
        `Block scalar header includes extra characters: ${i}`,
      );
    let u = !1,
      c = "",
      d = i.length;
    for (let f = 1; f < e.length; ++f) {
      let m = e[f];
      switch (m.type) {
        case "space":
          u = !0;
        case "newline":
          d += m.source.length;
          break;
        case "comment":
          (n &&
            !u &&
            r(
              m,
              "MISSING_CHAR",
              "Comments must be separated from other tokens by white space characters",
            ),
            (d += m.source.length),
            (c = m.source.substring(1)));
          break;
        case "error":
          (r(m, "UNEXPECTED_TOKEN", m.message), (d += m.source.length));
          break;
        default: {
          let h = `Unexpected token in block scalar header: ${m.type}`;
          r(m, "UNEXPECTED_TOKEN", h);
          let p = m.source;
          p && typeof p == "string" && (d += p.length);
        }
      }
    }
    return { mode: o, indent: s, chomp: a, comment: c, length: d };
  }
  function mB(t) {
    let e = t.split(/\n( *)/),
      n = e[0],
      r = n.match(/^( *)/),
      o = [r?.[1] ? [r[1], n.slice(r[1].length)] : ["", n]];
    for (let s = 1; s < e.length; s += 2) o.push([e[s], e[s + 1]]);
    return o;
  }
  IA.resolveBlockScalar = dB;
});
var fg = I((WA) => {
  "use strict";
  var dg = De(),
    hB = co();
  function pB(t, e, n) {
    let { offset: r, type: i, source: o, end: s } = t,
      a,
      l,
      u = (f, m, h) => n(r + f, m, h);
    switch (i) {
      case "scalar":
        ((a = dg.Scalar.PLAIN), (l = gB(o, u)));
        break;
      case "single-quoted-scalar":
        ((a = dg.Scalar.QUOTE_SINGLE), (l = bB(o, u)));
        break;
      case "double-quoted-scalar":
        ((a = dg.Scalar.QUOTE_DOUBLE), (l = wB(o, u)));
        break;
      default:
        return (
          n(
            t,
            "UNEXPECTED_TOKEN",
            `Expected a flow scalar value, but found: ${i}`,
          ),
          {
            value: "",
            type: null,
            comment: "",
            range: [r, r + o.length, r + o.length],
          }
        );
    }
    let c = r + o.length,
      d = hB.resolveEnd(s, c, e, n);
    return { value: l, type: a, comment: d.comment, range: [r, c, d.offset] };
  }
  function gB(t, e) {
    let n = "";
    switch (t[0]) {
      case "	":
        n = "a tab character";
        break;
      case ",":
        n = "flow indicator character ,";
        break;
      case "%":
        n = "directive indicator character %";
        break;
      case "|":
      case ">": {
        n = `block scalar indicator ${t[0]}`;
        break;
      }
      case "@":
      case "`": {
        n = `reserved character ${t[0]}`;
        break;
      }
    }
    return (
      n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`),
      MA(t)
    );
  }
  function bB(t, e) {
    return (
      (t[t.length - 1] !== "'" || t.length === 1) &&
        e(t.length, "MISSING_CHAR", "Missing closing 'quote"),
      MA(t.slice(1, -1)).replace(/''/g, "'")
    );
  }
  function MA(t) {
    let e, n;
    try {
      ((e = new RegExp(
        `(.*?)(?<![ 	])[ 	]*\r?
`,
        "sy",
      )),
        (n = new RegExp(
          `[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,
          "sy",
        )));
    } catch {
      ((e = /(.*?)[ \t]*\r?\n/sy), (n = /[ \t]*(.*?)[ \t]*\r?\n/sy));
    }
    let r = e.exec(t);
    if (!r) return t;
    let i = r[1],
      o = " ",
      s = e.lastIndex;
    for (n.lastIndex = s; (r = n.exec(t));)
      (r[1] === ""
        ? o ===
          `
`
          ? (i += o)
          : (o = `
`)
        : ((i += o + r[1]), (o = " ")),
        (s = n.lastIndex));
    let a = /[ \t]*(.*)/sy;
    return ((a.lastIndex = s), (r = a.exec(t)), i + o + (r?.[1] ?? ""));
  }
  function wB(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      let i = t[r];
      if (!(
        i === "\r" &&
        t[r + 1] ===
          `
`
      ))
        if (
          i ===
          `
`
        ) {
          let { fold: o, offset: s } = SB(t, r);
          ((n += o), (r = s));
        } else if (i === "\\") {
          let o = t[++r],
            s = yB[o];
          if (s) n += s;
          else if (
            o ===
            `
`
          )
            for (o = t[r + 1]; o === " " || o === "	";) o = t[++r + 1];
          else if (
            o === "\r" &&
            t[r + 1] ===
              `
`
          )
            for (o = t[++r + 1]; o === " " || o === "	";) o = t[++r + 1];
          else if (o === "x" || o === "u" || o === "U") {
            let a = { x: 2, u: 4, U: 8 }[o];
            ((n += vB(t, r + 1, a, e)), (r += a));
          } else {
            let a = t.substr(r - 1, 2);
            (e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`),
              (n += a));
          }
        } else if (i === " " || i === "	") {
          let o = r,
            s = t[r + 1];
          for (; s === " " || s === "	";) s = t[++r + 1];
          s !==
            `
` &&
            !(
              s === "\r" &&
              t[r + 2] ===
                `
`
            ) &&
            (n += r > o ? t.slice(o, r + 1) : i);
        } else n += i;
    }
    return (
      (t[t.length - 1] !== '"' || t.length === 1) &&
        e(t.length, "MISSING_CHAR", 'Missing closing "quote'),
      n
    );
  }
  function SB(t, e) {
    let n = "",
      r = t[e + 1];
    for (
      ;
      (r === " " ||
        r === "	" ||
        r ===
          `
` ||
        r === "\r") &&
      !(
        r === "\r" &&
        t[e + 2] !==
          `
`
      );
    )
      (r ===
        `
` &&
        (n += `
`),
        (e += 1),
        (r = t[e + 1]));
    return (n || (n = " "), { fold: n, offset: e });
  }
  var yB = {
    0: "\0",
    a: "\x07",
    b: "\b",
    e: "\x1B",
    f: "\f",
    n: `
`,
    r: "\r",
    t: "	",
    v: "\v",
    N: "\x85",
    _: "\xA0",
    L: "\u2028",
    P: "\u2029",
    " ": " ",
    '"': '"',
    "/": "/",
    "\\": "\\",
    "	": "	",
  };
  function vB(t, e, n, r) {
    let i = t.substr(e, n),
      s = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    if (isNaN(s)) {
      let a = t.substr(e - 2, n + 2);
      return (r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), a);
    }
    return String.fromCodePoint(s);
  }
  WA.resolveFlowScalar = pB;
});
var $A = I((LA) => {
  "use strict";
  var ei = te(),
    FA = De(),
    kB = cg(),
    CB = fg();
  function xB(t, e, n, r) {
    let {
        value: i,
        type: o,
        comment: s,
        range: a,
      } = e.type === "block-scalar"
        ? kB.resolveBlockScalar(t, e, r)
        : CB.resolveFlowScalar(e, t.options.strict, r),
      l = n
        ? t.directives.tagName(n.source, (d) => r(n, "TAG_RESOLVE_FAILED", d))
        : null,
      u;
    t.options.stringKeys && t.atKey
      ? (u = t.schema[ei.SCALAR])
      : l
        ? (u = RB(t.schema, i, l, n, r))
        : e.type === "scalar"
          ? (u = EB(t, i, e, r))
          : (u = t.schema[ei.SCALAR]);
    let c;
    try {
      let d = u.resolve(
        i,
        (f) => r(n ?? e, "TAG_RESOLVE_FAILED", f),
        t.options,
      );
      c = ei.isScalar(d) ? d : new FA.Scalar(d);
    } catch (d) {
      let f = d instanceof Error ? d.message : String(d);
      (r(n ?? e, "TAG_RESOLVE_FAILED", f), (c = new FA.Scalar(i)));
    }
    return (
      (c.range = a),
      (c.source = i),
      o && (c.type = o),
      l && (c.tag = l),
      u.format && (c.format = u.format),
      s && (c.comment = s),
      c
    );
  }
  function RB(t, e, n, r, i) {
    if (n === "!") return t[ei.SCALAR];
    let o = [];
    for (let a of t.tags)
      if (!a.collection && a.tag === n)
        if (a.default && a.test) o.push(a);
        else return a;
    for (let a of o) if (a.test?.test(e)) return a;
    let s = t.knownTags[n];
    return s && !s.collection
      ? (t.tags.push(Object.assign({}, s, { default: !1, test: void 0 })), s)
      : (i(
          r,
          "TAG_RESOLVE_FAILED",
          `Unresolved tag: ${n}`,
          n !== "tag:yaml.org,2002:str",
        ),
        t[ei.SCALAR]);
  }
  function EB({ atKey: t, directives: e, schema: n }, r, i, o) {
    let s =
      n.tags.find(
        (a) =>
          (a.default === !0 || (t && a.default === "key")) && a.test?.test(r),
      ) || n[ei.SCALAR];
    if (n.compat) {
      let a =
        n.compat.find((l) => l.default && l.test?.test(r)) ?? n[ei.SCALAR];
      if (s.tag !== a.tag) {
        let l = e.tagString(s.tag),
          u = e.tagString(a.tag),
          c = `Value may be parsed as either ${l} or ${u}`;
        o(i, "TAG_RESOLVE_FAILED", c, !0);
      }
    }
    return s;
  }
  LA.composeScalar = xB;
});
var OA = I((UA) => {
  "use strict";
  function PB(t, e, n) {
    if (e) {
      n ?? (n = e.length);
      for (let r = n - 1; r >= 0; --r) {
        let i = e[r];
        switch (i.type) {
          case "space":
          case "comment":
          case "newline":
            t -= i.source.length;
            continue;
        }
        for (i = e[++r]; i?.type === "space";)
          ((t += i.source.length), (i = e[++r]));
        break;
      }
    }
    return t;
  }
  UA.emptyScalarPosition = PB;
});
var XA = I((hg) => {
  "use strict";
  var AB = Xs(),
    NB = te(),
    DB = TA(),
    BA = $A(),
    TB = co(),
    IB = OA(),
    MB = { composeNode: VA, composeEmptyNode: mg };
  function VA(t, e, n, r) {
    let i = t.atKey,
      { spaceBefore: o, comment: s, anchor: a, tag: l } = n,
      u,
      c = !0;
    switch (e.type) {
      case "alias":
        ((u = WB(t, e, r)),
          (a || l) &&
            r(
              e,
              "ALIAS_PROPS",
              "An alias node must not specify any properties",
            ));
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        ((u = BA.composeScalar(t, e, l, r)),
          a && (u.anchor = a.source.substring(1)));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        ((u = DB.composeCollection(MB, t, e, n, r)),
          a && (u.anchor = a.source.substring(1)));
        break;
      default: {
        let d =
          e.type === "error"
            ? e.message
            : `Unsupported token (type: ${e.type})`;
        (r(e, "UNEXPECTED_TOKEN", d),
          (u = mg(t, e.offset, void 0, null, n, r)),
          (c = !1));
      }
    }
    return (
      a &&
        u.anchor === "" &&
        r(a, "BAD_ALIAS", "Anchor cannot be an empty string"),
      i &&
        t.options.stringKeys &&
        (!NB.isScalar(u) ||
          typeof u.value != "string" ||
          (u.tag && u.tag !== "tag:yaml.org,2002:str")) &&
        r(
          l ?? e,
          "NON_STRING_KEY",
          "With stringKeys, all keys must be strings",
        ),
      o && (u.spaceBefore = !0),
      s &&
        (e.type === "scalar" && e.source === ""
          ? (u.comment = s)
          : (u.commentBefore = s)),
      t.options.keepSourceTokens && c && (u.srcToken = e),
      u
    );
  }
  function mg(
    t,
    e,
    n,
    r,
    { spaceBefore: i, comment: o, anchor: s, tag: a, end: l },
    u,
  ) {
    let c = {
        type: "scalar",
        offset: IB.emptyScalarPosition(e, n, r),
        indent: -1,
        source: "",
      },
      d = BA.composeScalar(t, c, a, u);
    return (
      s &&
        ((d.anchor = s.source.substring(1)),
        d.anchor === "" &&
          u(s, "BAD_ALIAS", "Anchor cannot be an empty string")),
      i && (d.spaceBefore = !0),
      o && ((d.comment = o), (d.range[2] = l)),
      d
    );
  }
  function WB({ options: t }, { offset: e, source: n, end: r }, i) {
    let o = new AB.Alias(n.substring(1));
    (o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"),
      o.source.endsWith(":") &&
        i(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0));
    let s = e + n.length,
      a = TB.resolveEnd(r, s, t.strict, i);
    return (
      (o.range = [e, s, a.offset]),
      a.comment && (o.comment = a.comment),
      o
    );
  }
  hg.composeEmptyNode = mg;
  hg.composeNode = VA;
});
var zA = I((_A) => {
  "use strict";
  var FB = oa(),
    qA = XA(),
    LB = co(),
    $B = ua();
  function UB(t, e, { offset: n, start: r, value: i, end: o }, s) {
    let a = Object.assign({ _directives: e }, t),
      l = new FB.Document(void 0, a),
      u = {
        atKey: !1,
        atRoot: !0,
        directives: l.directives,
        options: l.options,
        schema: l.schema,
      },
      c = $B.resolveProps(r, {
        indicator: "doc-start",
        next: i ?? o?.[0],
        offset: n,
        onError: s,
        parentIndent: 0,
        startOnNewline: !0,
      });
    (c.found &&
      ((l.directives.docStart = !0),
      i &&
        (i.type === "block-map" || i.type === "block-seq") &&
        !c.hasNewline &&
        s(
          c.end,
          "MISSING_CHAR",
          "Block collection cannot start on same line with directives-end marker",
        )),
      (l.contents = i
        ? qA.composeNode(u, i, c, s)
        : qA.composeEmptyNode(u, c.end, r, null, c, s)));
    let d = l.contents.range[2],
      f = LB.resolveEnd(o, d, !1, s);
    return (
      f.comment && (l.comment = f.comment),
      (l.range = [n, d, f.offset]),
      l
    );
  }
  _A.composeDoc = UB;
});
var gg = I((jA) => {
  "use strict";
  var OB = require("process"),
    BB = tp(),
    VB = oa(),
    ca = la(),
    KA = te(),
    XB = zA(),
    qB = co();
  function da(t) {
    if (typeof t == "number") return [t, t + 1];
    if (Array.isArray(t)) return t.length === 2 ? t : [t[0], t[1]];
    let { offset: e, source: n } = t;
    return [e, e + (typeof n == "string" ? n.length : 1)];
  }
  function HA(t) {
    let e = "",
      n = !1,
      r = !1;
    for (let i = 0; i < t.length; ++i) {
      let o = t[i];
      switch (o[0]) {
        case "#":
          ((e +=
            (e === ""
              ? ""
              : r
                ? `

`
                : `
`) + (o.substring(1) || " ")),
            (n = !0),
            (r = !1));
          break;
        case "%":
          (t[i + 1]?.[0] !== "#" && (i += 1), (n = !1));
          break;
        default:
          (n || (r = !0), (n = !1));
      }
    }
    return { comment: e, afterEmptyLine: r };
  }
  var pg = class {
    constructor(e = {}) {
      ((this.doc = null),
        (this.atDirectives = !1),
        (this.prelude = []),
        (this.errors = []),
        (this.warnings = []),
        (this.onError = (n, r, i, o) => {
          let s = da(n);
          o
            ? this.warnings.push(new ca.YAMLWarning(s, r, i))
            : this.errors.push(new ca.YAMLParseError(s, r, i));
        }),
        (this.directives = new BB.Directives({ version: e.version || "1.2" })),
        (this.options = e));
    }
    decorate(e, n) {
      let { comment: r, afterEmptyLine: i } = HA(this.prelude);
      if (r) {
        let o = e.contents;
        if (n)
          e.comment = e.comment
            ? `${e.comment}
${r}`
            : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (KA.isCollection(o) && !o.flow && o.items.length > 0) {
          let s = o.items[0];
          KA.isPair(s) && (s = s.key);
          let a = s.commentBefore;
          s.commentBefore = a
            ? `${r}
${a}`
            : r;
        } else {
          let s = o.commentBefore;
          o.commentBefore = s
            ? `${r}
${s}`
            : r;
        }
      }
      (n
        ? (Array.prototype.push.apply(e.errors, this.errors),
          Array.prototype.push.apply(e.warnings, this.warnings))
        : ((e.errors = this.errors), (e.warnings = this.warnings)),
        (this.prelude = []),
        (this.errors = []),
        (this.warnings = []));
    }
    streamInfo() {
      return {
        comment: HA(this.prelude).comment,
        directives: this.directives,
        errors: this.errors,
        warnings: this.warnings,
      };
    }
    *compose(e, n = !1, r = -1) {
      for (let i of e) yield* this.next(i);
      yield* this.end(n, r);
    }
    *next(e) {
      switch ((OB.env.LOG_STREAM && console.dir(e, { depth: null }), e.type)) {
        case "directive":
          (this.directives.add(e.source, (n, r, i) => {
            let o = da(e);
            ((o[0] += n), this.onError(o, "BAD_DIRECTIVE", r, i));
          }),
            this.prelude.push(e.source),
            (this.atDirectives = !0));
          break;
        case "document": {
          let n = XB.composeDoc(this.options, this.directives, e, this.onError);
          (this.atDirectives &&
            !n.directives.docStart &&
            this.onError(
              e,
              "MISSING_CHAR",
              "Missing directives-end/doc-start indicator line",
            ),
            this.decorate(n, !1),
            this.doc && (yield this.doc),
            (this.doc = n),
            (this.atDirectives = !1));
          break;
        }
        case "byte-order-mark":
        case "space":
          break;
        case "comment":
        case "newline":
          this.prelude.push(e.source);
          break;
        case "error": {
          let n = e.source
              ? `${e.message}: ${JSON.stringify(e.source)}`
              : e.message,
            r = new ca.YAMLParseError(da(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc
            ? this.errors.push(r)
            : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            let r = "Unexpected doc-end without preceding document";
            this.errors.push(
              new ca.YAMLParseError(da(e), "UNEXPECTED_TOKEN", r),
            );
            break;
          }
          this.doc.directives.docEnd = !0;
          let n = qB.resolveEnd(
            e.end,
            e.offset + e.source.length,
            this.doc.options.strict,
            this.onError,
          );
          if ((this.decorate(this.doc, !0), n.comment)) {
            let r = this.doc.comment;
            this.doc.comment = r
              ? `${r}
${n.comment}`
              : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(
            new ca.YAMLParseError(
              da(e),
              "UNEXPECTED_TOKEN",
              `Unsupported token ${e.type}`,
            ),
          );
      }
    }
    *end(e = !1, n = -1) {
      if (this.doc)
        (this.decorate(this.doc, !0), yield this.doc, (this.doc = null));
      else if (e) {
        let r = Object.assign({ _directives: this.directives }, this.options),
          i = new VB.Document(void 0, r);
        (this.atDirectives &&
          this.onError(
            n,
            "MISSING_CHAR",
            "Missing directives-end indicator line",
          ),
          (i.range = [0, n, n]),
          this.decorate(i, !1),
          yield i);
      }
    }
  };
  jA.Composer = pg;
});
var JA = I((jc) => {
  "use strict";
  var _B = cg(),
    zB = fg(),
    KB = la(),
    YA = Hs();
  function HB(t, e = !0, n) {
    if (t) {
      let r = (i, o, s) => {
        let a = typeof i == "number" ? i : Array.isArray(i) ? i[0] : i.offset;
        if (n) n(a, o, s);
        else throw new KB.YAMLParseError([a, a + 1], o, s);
      };
      switch (t.type) {
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return zB.resolveFlowScalar(t, e, r);
        case "block-scalar":
          return _B.resolveBlockScalar({ options: { strict: e } }, t, r);
      }
    }
    return null;
  }
  function jB(t, e) {
    let {
        implicitKey: n = !1,
        indent: r,
        inFlow: i = !1,
        offset: o = -1,
        type: s = "PLAIN",
      } = e,
      a = YA.stringifyString(
        { type: s, value: t },
        {
          implicitKey: n,
          indent: r > 0 ? " ".repeat(r) : "",
          inFlow: i,
          options: { blockQuote: !0, lineWidth: -1 },
        },
      ),
      l = e.end ?? [
        {
          type: "newline",
          offset: -1,
          indent: r,
          source: `
`,
        },
      ];
    switch (a[0]) {
      case "|":
      case ">": {
        let u = a.indexOf(`
`),
          c = a.substring(0, u),
          d =
            a.substring(u + 1) +
            `
`,
          f = [
            { type: "block-scalar-header", offset: o, indent: r, source: c },
          ];
        return (
          GA(f, l) ||
            f.push({
              type: "newline",
              offset: -1,
              indent: r,
              source: `
`,
            }),
          { type: "block-scalar", offset: o, indent: r, props: f, source: d }
        );
      }
      case '"':
        return {
          type: "double-quoted-scalar",
          offset: o,
          indent: r,
          source: a,
          end: l,
        };
      case "'":
        return {
          type: "single-quoted-scalar",
          offset: o,
          indent: r,
          source: a,
          end: l,
        };
      default:
        return { type: "scalar", offset: o, indent: r, source: a, end: l };
    }
  }
  function YB(t, e, n = {}) {
    let { afterKey: r = !1, implicitKey: i = !1, inFlow: o = !1, type: s } = n,
      a = "indent" in t ? t.indent : null;
    if ((r && typeof a == "number" && (a += 2), !s))
      switch (t.type) {
        case "single-quoted-scalar":
          s = "QUOTE_SINGLE";
          break;
        case "double-quoted-scalar":
          s = "QUOTE_DOUBLE";
          break;
        case "block-scalar": {
          let u = t.props[0];
          if (u.type !== "block-scalar-header")
            throw new Error("Invalid block scalar header");
          s = u.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
          break;
        }
        default:
          s = "PLAIN";
      }
    let l = YA.stringifyString(
      { type: s, value: e },
      {
        implicitKey: i || a === null,
        indent: a !== null && a > 0 ? " ".repeat(a) : "",
        inFlow: o,
        options: { blockQuote: !0, lineWidth: -1 },
      },
    );
    switch (l[0]) {
      case "|":
      case ">":
        GB(t, l);
        break;
      case '"':
        bg(t, l, "double-quoted-scalar");
        break;
      case "'":
        bg(t, l, "single-quoted-scalar");
        break;
      default:
        bg(t, l, "scalar");
    }
  }
  function GB(t, e) {
    let n = e.indexOf(`
`),
      r = e.substring(0, n),
      i =
        e.substring(n + 1) +
        `
`;
    if (t.type === "block-scalar") {
      let o = t.props[0];
      if (o.type !== "block-scalar-header")
        throw new Error("Invalid block scalar header");
      ((o.source = r), (t.source = i));
    } else {
      let { offset: o } = t,
        s = "indent" in t ? t.indent : -1,
        a = [{ type: "block-scalar-header", offset: o, indent: s, source: r }];
      GA(a, "end" in t ? t.end : void 0) ||
        a.push({
          type: "newline",
          offset: -1,
          indent: s,
          source: `
`,
        });
      for (let l of Object.keys(t))
        l !== "type" && l !== "offset" && delete t[l];
      Object.assign(t, {
        type: "block-scalar",
        indent: s,
        props: a,
        source: i,
      });
    }
  }
  function GA(t, e) {
    if (e)
      for (let n of e)
        switch (n.type) {
          case "space":
          case "comment":
            t.push(n);
            break;
          case "newline":
            return (t.push(n), !0);
        }
    return !1;
  }
  function bg(t, e, n) {
    switch (t.type) {
      case "scalar":
      case "double-quoted-scalar":
      case "single-quoted-scalar":
        ((t.type = n), (t.source = e));
        break;
      case "block-scalar": {
        let r = t.props.slice(1),
          i = e.length;
        t.props[0].type === "block-scalar-header" &&
          (i -= t.props[0].source.length);
        for (let o of r) o.offset += i;
        (delete t.props, Object.assign(t, { type: n, source: e, end: r }));
        break;
      }
      case "block-map":
      case "block-seq": {
        let i = {
          type: "newline",
          offset: t.offset + e.length,
          indent: t.indent,
          source: `
`,
        };
        (delete t.items, Object.assign(t, { type: n, source: e, end: [i] }));
        break;
      }
      default: {
        let r = "indent" in t ? t.indent : -1,
          i =
            "end" in t && Array.isArray(t.end)
              ? t.end.filter(
                  (o) =>
                    o.type === "space" ||
                    o.type === "comment" ||
                    o.type === "newline",
                )
              : [];
        for (let o of Object.keys(t))
          o !== "type" && o !== "offset" && delete t[o];
        Object.assign(t, { type: n, indent: r, source: e, end: i });
      }
    }
  }
  jc.createScalarToken = jB;
  jc.resolveAsScalar = HB;
  jc.setScalarValue = YB;
});
var QA = I((ZA) => {
  "use strict";
  var JB = (t) => ("type" in t ? Gc(t) : Yc(t));
  function Gc(t) {
    switch (t.type) {
      case "block-scalar": {
        let e = "";
        for (let n of t.props) e += Gc(n);
        return e + t.source;
      }
      case "block-map":
      case "block-seq": {
        let e = "";
        for (let n of t.items) e += Yc(n);
        return e;
      }
      case "flow-collection": {
        let e = t.start.source;
        for (let n of t.items) e += Yc(n);
        for (let n of t.end) e += n.source;
        return e;
      }
      case "document": {
        let e = Yc(t);
        if (t.end) for (let n of t.end) e += n.source;
        return e;
      }
      default: {
        let e = t.source;
        if ("end" in t && t.end) for (let n of t.end) e += n.source;
        return e;
      }
    }
  }
  function Yc({ start: t, key: e, sep: n, value: r }) {
    let i = "";
    for (let o of t) i += o.source;
    if ((e && (i += Gc(e)), n)) for (let o of n) i += o.source;
    return (r && (i += Gc(r)), i);
  }
  ZA.stringify = JB;
});
var rN = I((nN) => {
  "use strict";
  var wg = Symbol("break visit"),
    ZB = Symbol("skip children"),
    eN = Symbol("remove item");
  function ti(t, e) {
    ("type" in t &&
      t.type === "document" &&
      (t = { start: t.start, value: t.value }),
      tN(Object.freeze([]), t, e));
  }
  ti.BREAK = wg;
  ti.SKIP = ZB;
  ti.REMOVE = eN;
  ti.itemAtPath = (t, e) => {
    let n = t;
    for (let [r, i] of e) {
      let o = n?.[r];
      if (o && "items" in o) n = o.items[i];
      else return;
    }
    return n;
  };
  ti.parentCollection = (t, e) => {
    let n = ti.itemAtPath(t, e.slice(0, -1)),
      r = e[e.length - 1][0],
      i = n?.[r];
    if (i && "items" in i) return i;
    throw new Error("Parent collection not found");
  };
  function tN(t, e, n) {
    let r = n(e, t);
    if (typeof r == "symbol") return r;
    for (let i of ["key", "value"]) {
      let o = e[i];
      if (o && "items" in o) {
        for (let s = 0; s < o.items.length; ++s) {
          let a = tN(Object.freeze(t.concat([[i, s]])), o.items[s], n);
          if (typeof a == "number") s = a - 1;
          else {
            if (a === wg) return wg;
            a === eN && (o.items.splice(s, 1), (s -= 1));
          }
        }
        typeof r == "function" && i === "key" && (r = r(e, t));
      }
    }
    return typeof r == "function" ? r(e, t) : r;
  }
  nN.visit = ti;
});
var Jc = I((mt) => {
  "use strict";
  var Sg = JA(),
    QB = QA(),
    eV = rN(),
    yg = "\uFEFF",
    vg = "",
    kg = "",
    Cg = "",
    tV = (t) => !!t && "items" in t,
    nV = (t) =>
      !!t &&
      (t.type === "scalar" ||
        t.type === "single-quoted-scalar" ||
        t.type === "double-quoted-scalar" ||
        t.type === "block-scalar");
  function rV(t) {
    switch (t) {
      case yg:
        return "<BOM>";
      case vg:
        return "<DOC>";
      case kg:
        return "<FLOW_END>";
      case Cg:
        return "<SCALAR>";
      default:
        return JSON.stringify(t);
    }
  }
  function iV(t) {
    switch (t) {
      case yg:
        return "byte-order-mark";
      case vg:
        return "doc-mode";
      case kg:
        return "flow-error-end";
      case Cg:
        return "scalar";
      case "---":
        return "doc-start";
      case "...":
        return "doc-end";
      case "":
      case `
`:
      case `\r
`:
        return "newline";
      case "-":
        return "seq-item-ind";
      case "?":
        return "explicit-key-ind";
      case ":":
        return "map-value-ind";
      case "{":
        return "flow-map-start";
      case "}":
        return "flow-map-end";
      case "[":
        return "flow-seq-start";
      case "]":
        return "flow-seq-end";
      case ",":
        return "comma";
    }
    switch (t[0]) {
      case " ":
      case "	":
        return "space";
      case "#":
        return "comment";
      case "%":
        return "directive-line";
      case "*":
        return "alias";
      case "&":
        return "anchor";
      case "!":
        return "tag";
      case "'":
        return "single-quoted-scalar";
      case '"':
        return "double-quoted-scalar";
      case "|":
      case ">":
        return "block-scalar-header";
    }
    return null;
  }
  mt.createScalarToken = Sg.createScalarToken;
  mt.resolveAsScalar = Sg.resolveAsScalar;
  mt.setScalarValue = Sg.setScalarValue;
  mt.stringify = QB.stringify;
  mt.visit = eV.visit;
  mt.BOM = yg;
  mt.DOCUMENT = vg;
  mt.FLOW_END = kg;
  mt.SCALAR = Cg;
  mt.isCollection = tV;
  mt.isScalar = nV;
  mt.prettyToken = rV;
  mt.tokenType = iV;
});
var Eg = I((oN) => {
  "use strict";
  var fa = Jc();
  function zt(t) {
    switch (t) {
      case void 0:
      case " ":
      case `
`:
      case "\r":
      case "	":
        return !0;
      default:
        return !1;
    }
  }
  var iN = new Set("0123456789ABCDEFabcdef"),
    oV = new Set(
      "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()",
    ),
    Zc = new Set(",[]{}"),
    sV = new Set(` ,[]{}
\r	`),
    xg = (t) => !t || sV.has(t),
    Rg = class {
      constructor() {
        ((this.atEnd = !1),
          (this.blockScalarIndent = -1),
          (this.blockScalarKeep = !1),
          (this.buffer = ""),
          (this.flowKey = !1),
          (this.flowLevel = 0),
          (this.indentNext = 0),
          (this.indentValue = 0),
          (this.lineEndPos = null),
          (this.next = null),
          (this.pos = 0));
      }
      *lex(e, n = !1) {
        if (e) {
          if (typeof e != "string") throw TypeError("source is not a string");
          ((this.buffer = this.buffer ? this.buffer + e : e),
            (this.lineEndPos = null));
        }
        this.atEnd = !n;
        let r = this.next ?? "stream";
        for (; r && (n || this.hasChars(1));) r = yield* this.parseNext(r);
      }
      atLineEnd() {
        let e = this.pos,
          n = this.buffer[e];
        for (; n === " " || n === "	";) n = this.buffer[++e];
        return !n ||
          n === "#" ||
          n ===
            `
`
          ? !0
          : n === "\r"
            ? this.buffer[e + 1] ===
              `
`
            : !1;
      }
      charAt(e) {
        return this.buffer[this.pos + e];
      }
      continueScalar(e) {
        let n = this.buffer[e];
        if (this.indentNext > 0) {
          let r = 0;
          for (; n === " ";) n = this.buffer[++r + e];
          if (n === "\r") {
            let i = this.buffer[r + e + 1];
            if (
              i ===
                `
` ||
              (!i && !this.atEnd)
            )
              return e + r + 1;
          }
          return n ===
            `
` ||
            r >= this.indentNext ||
            (!n && !this.atEnd)
            ? e + r
            : -1;
        }
        if (n === "-" || n === ".") {
          let r = this.buffer.substr(e, 3);
          if ((r === "---" || r === "...") && zt(this.buffer[e + 3])) return -1;
        }
        return e;
      }
      getLine() {
        let e = this.lineEndPos;
        return (
          (typeof e != "number" || (e !== -1 && e < this.pos)) &&
            ((e = this.buffer.indexOf(
              `
`,
              this.pos,
            )),
            (this.lineEndPos = e)),
          e === -1
            ? this.atEnd
              ? this.buffer.substring(this.pos)
              : null
            : (this.buffer[e - 1] === "\r" && (e -= 1),
              this.buffer.substring(this.pos, e))
        );
      }
      hasChars(e) {
        return this.pos + e <= this.buffer.length;
      }
      setNext(e) {
        return (
          (this.buffer = this.buffer.substring(this.pos)),
          (this.pos = 0),
          (this.lineEndPos = null),
          (this.next = e),
          null
        );
      }
      peek(e) {
        return this.buffer.substr(this.pos, e);
      }
      *parseNext(e) {
        switch (e) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let e = this.getLine();
        if (e === null) return this.setNext("stream");
        if (
          (e[0] === fa.BOM && (yield* this.pushCount(1), (e = e.substring(1))),
          e[0] === "%")
        ) {
          let n = e.length,
            r = e.indexOf("#");
          for (; r !== -1;) {
            let o = e[r - 1];
            if (o === " " || o === "	") {
              n = r - 1;
              break;
            } else r = e.indexOf("#", r + 1);
          }
          for (;;) {
            let o = e[n - 1];
            if (o === " " || o === "	") n -= 1;
            else break;
          }
          let i = (yield* this.pushCount(n)) + (yield* this.pushSpaces(!0));
          return (
            yield* this.pushCount(e.length - i),
            this.pushNewline(),
            "stream"
          );
        }
        if (this.atLineEnd()) {
          let n = yield* this.pushSpaces(!0);
          return (
            yield* this.pushCount(e.length - n),
            yield* this.pushNewline(),
            "stream"
          );
        }
        return (yield fa.DOCUMENT, yield* this.parseLineStart());
      }
      *parseLineStart() {
        let e = this.charAt(0);
        if (!e && !this.atEnd) return this.setNext("line-start");
        if (e === "-" || e === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          let n = this.peek(3);
          if ((n === "---" || n === "...") && zt(this.charAt(3)))
            return (
              yield* this.pushCount(3),
              (this.indentValue = 0),
              (this.indentNext = 0),
              n === "---" ? "doc" : "stream"
            );
        }
        return (
          (this.indentValue = yield* this.pushSpaces(!1)),
          this.indentNext > this.indentValue &&
            !zt(this.charAt(1)) &&
            (this.indentNext = this.indentValue),
          yield* this.parseBlockStart()
        );
      }
      *parseBlockStart() {
        let [e, n] = this.peek(2);
        if (!n && !this.atEnd) return this.setNext("block-start");
        if ((e === "-" || e === "?" || e === ":") && zt(n)) {
          let r = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
          return (
            (this.indentNext = this.indentValue + 1),
            (this.indentValue += r),
            yield* this.parseBlockStart()
          );
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(!0);
        let e = this.getLine();
        if (e === null) return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (e[n]) {
          case "#":
            yield* this.pushCount(e.length - n);
          case void 0:
            return (yield* this.pushNewline(), yield* this.parseLineStart());
          case "{":
          case "[":
            return (
              yield* this.pushCount(1),
              (this.flowKey = !1),
              (this.flowLevel = 1),
              "flow"
            );
          case "}":
          case "]":
            return (yield* this.pushCount(1), "doc");
          case "*":
            return (yield* this.pushUntil(xg), "doc");
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            return (
              (n += yield* this.parseBlockScalarHeader()),
              (n += yield* this.pushSpaces(!0)),
              yield* this.pushCount(e.length - n),
              yield* this.pushNewline(),
              yield* this.parseBlockScalar()
            );
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let e,
          n,
          r = -1;
        do
          ((e = yield* this.pushNewline()),
            e > 0
              ? ((n = yield* this.pushSpaces(!1)), (this.indentValue = r = n))
              : (n = 0),
            (n += yield* this.pushSpaces(!0)));
        while (e + n > 0);
        let i = this.getLine();
        if (i === null) return this.setNext("flow");
        if (
          ((r !== -1 && r < this.indentNext && i[0] !== "#") ||
            (r === 0 &&
              (i.startsWith("---") || i.startsWith("...")) &&
              zt(i[3]))) &&
          !(
            r === this.indentNext - 1 &&
            this.flowLevel === 1 &&
            (i[0] === "]" || i[0] === "}")
          )
        )
          return (
            (this.flowLevel = 0),
            yield fa.FLOW_END,
            yield* this.parseLineStart()
          );
        let o = 0;
        for (; i[o] === ",";)
          ((o += yield* this.pushCount(1)),
            (o += yield* this.pushSpaces(!0)),
            (this.flowKey = !1));
        switch (((o += yield* this.pushIndicators()), i[o])) {
          case void 0:
            return "flow";
          case "#":
            return (yield* this.pushCount(i.length - o), "flow");
          case "{":
          case "[":
            return (
              yield* this.pushCount(1),
              (this.flowKey = !1),
              (this.flowLevel += 1),
              "flow"
            );
          case "}":
          case "]":
            return (
              yield* this.pushCount(1),
              (this.flowKey = !0),
              (this.flowLevel -= 1),
              this.flowLevel ? "flow" : "doc"
            );
          case "*":
            return (yield* this.pushUntil(xg), "flow");
          case '"':
          case "'":
            return ((this.flowKey = !0), yield* this.parseQuotedScalar());
          case ":": {
            let s = this.charAt(1);
            if (this.flowKey || zt(s) || s === ",")
              return (
                (this.flowKey = !1),
                yield* this.pushCount(1),
                yield* this.pushSpaces(!0),
                "flow"
              );
          }
          default:
            return ((this.flowKey = !1), yield* this.parsePlainScalar());
        }
      }
      *parseQuotedScalar() {
        let e = this.charAt(0),
          n = this.buffer.indexOf(e, this.pos + 1);
        if (e === "'")
          for (; n !== -1 && this.buffer[n + 1] === "'";)
            n = this.buffer.indexOf("'", n + 2);
        else
          for (; n !== -1;) {
            let o = 0;
            for (; this.buffer[n - 1 - o] === "\\";) o += 1;
            if (o % 2 === 0) break;
            n = this.buffer.indexOf('"', n + 1);
          }
        let r = this.buffer.substring(0, n),
          i = r.indexOf(
            `
`,
            this.pos,
          );
        if (i !== -1) {
          for (; i !== -1;) {
            let o = this.continueScalar(i + 1);
            if (o === -1) break;
            i = r.indexOf(
              `
`,
              o,
            );
          }
          i !== -1 && (n = i - (r[i - 1] === "\r" ? 2 : 1));
        }
        if (n === -1) {
          if (!this.atEnd) return this.setNext("quoted-scalar");
          n = this.buffer.length;
        }
        return (
          yield* this.pushToIndex(n + 1, !1),
          this.flowLevel ? "flow" : "doc"
        );
      }
      *parseBlockScalarHeader() {
        ((this.blockScalarIndent = -1), (this.blockScalarKeep = !1));
        let e = this.pos;
        for (;;) {
          let n = this.buffer[++e];
          if (n === "+") this.blockScalarKeep = !0;
          else if (n > "0" && n <= "9") this.blockScalarIndent = Number(n) - 1;
          else if (n !== "-") break;
        }
        return yield* this.pushUntil((n) => zt(n) || n === "#");
      }
      *parseBlockScalar() {
        let e = this.pos - 1,
          n = 0,
          r;
        e: for (let o = this.pos; (r = this.buffer[o]); ++o)
          switch (r) {
            case " ":
              n += 1;
              break;
            case `
`:
              ((e = o), (n = 0));
              break;
            case "\r": {
              let s = this.buffer[o + 1];
              if (!s && !this.atEnd) return this.setNext("block-scalar");
              if (
                s ===
                `
`
              )
                break;
            }
            default:
              break e;
          }
        if (!r && !this.atEnd) return this.setNext("block-scalar");
        if (n >= this.indentNext) {
          this.blockScalarIndent === -1
            ? (this.indentNext = n)
            : (this.indentNext =
                this.blockScalarIndent +
                (this.indentNext === 0 ? 1 : this.indentNext));
          do {
            let o = this.continueScalar(e + 1);
            if (o === -1) break;
            e = this.buffer.indexOf(
              `
`,
              o,
            );
          } while (e !== -1);
          if (e === -1) {
            if (!this.atEnd) return this.setNext("block-scalar");
            e = this.buffer.length;
          }
        }
        let i = e + 1;
        for (r = this.buffer[i]; r === " ";) r = this.buffer[++i];
        if (r === "	") {
          for (
            ;
            r === "	" ||
            r === " " ||
            r === "\r" ||
            r ===
              `
`;
          )
            r = this.buffer[++i];
          e = i - 1;
        } else if (!this.blockScalarKeep)
          do {
            let o = e - 1,
              s = this.buffer[o];
            s === "\r" && (s = this.buffer[--o]);
            let a = o;
            for (; s === " ";) s = this.buffer[--o];
            if (
              s ===
                `
` &&
              o >= this.pos &&
              o + 1 + n > a
            )
              e = o;
            else break;
          } while (!0);
        return (
          yield fa.SCALAR,
          yield* this.pushToIndex(e + 1, !0),
          yield* this.parseLineStart()
        );
      }
      *parsePlainScalar() {
        let e = this.flowLevel > 0,
          n = this.pos - 1,
          r = this.pos - 1,
          i;
        for (; (i = this.buffer[++r]);)
          if (i === ":") {
            let o = this.buffer[r + 1];
            if (zt(o) || (e && Zc.has(o))) break;
            n = r;
          } else if (zt(i)) {
            let o = this.buffer[r + 1];
            if (
              (i === "\r" &&
                (o ===
                `
`
                  ? ((r += 1),
                    (i = `
`),
                    (o = this.buffer[r + 1]))
                  : (n = r)),
              o === "#" || (e && Zc.has(o)))
            )
              break;
            if (
              i ===
              `
`
            ) {
              let s = this.continueScalar(r + 1);
              if (s === -1) break;
              r = Math.max(r, s - 2);
            }
          } else {
            if (e && Zc.has(i)) break;
            n = r;
          }
        return !i && !this.atEnd
          ? this.setNext("plain-scalar")
          : (yield fa.SCALAR,
            yield* this.pushToIndex(n + 1, !0),
            e ? "flow" : "doc");
      }
      *pushCount(e) {
        return e > 0
          ? (yield this.buffer.substr(this.pos, e), (this.pos += e), e)
          : 0;
      }
      *pushToIndex(e, n) {
        let r = this.buffer.slice(this.pos, e);
        return r
          ? (yield r, (this.pos += r.length), r.length)
          : (n && (yield ""), 0);
      }
      *pushIndicators() {
        switch (this.charAt(0)) {
          case "!":
            return (
              (yield* this.pushTag()) +
              (yield* this.pushSpaces(!0)) +
              (yield* this.pushIndicators())
            );
          case "&":
            return (
              (yield* this.pushUntil(xg)) +
              (yield* this.pushSpaces(!0)) +
              (yield* this.pushIndicators())
            );
          case "-":
          case "?":
          case ":": {
            let e = this.flowLevel > 0,
              n = this.charAt(1);
            if (zt(n) || (e && Zc.has(n)))
              return (
                e
                  ? this.flowKey && (this.flowKey = !1)
                  : (this.indentNext = this.indentValue + 1),
                (yield* this.pushCount(1)) +
                  (yield* this.pushSpaces(!0)) +
                  (yield* this.pushIndicators())
              );
          }
        }
        return 0;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let e = this.pos + 2,
            n = this.buffer[e];
          for (; !zt(n) && n !== ">";) n = this.buffer[++e];
          return yield* this.pushToIndex(n === ">" ? e + 1 : e, !1);
        } else {
          let e = this.pos + 1,
            n = this.buffer[e];
          for (; n;)
            if (oV.has(n)) n = this.buffer[++e];
            else if (
              n === "%" &&
              iN.has(this.buffer[e + 1]) &&
              iN.has(this.buffer[e + 2])
            )
              n = this.buffer[(e += 3)];
            else break;
          return yield* this.pushToIndex(e, !1);
        }
      }
      *pushNewline() {
        let e = this.buffer[this.pos];
        return e ===
          `
`
          ? yield* this.pushCount(1)
          : e === "\r" &&
              this.charAt(1) ===
                `
`
            ? yield* this.pushCount(2)
            : 0;
      }
      *pushSpaces(e) {
        let n = this.pos - 1,
          r;
        do r = this.buffer[++n];
        while (r === " " || (e && r === "	"));
        let i = n - this.pos;
        return (
          i > 0 && (yield this.buffer.substr(this.pos, i), (this.pos = n)),
          i
        );
      }
      *pushUntil(e) {
        let n = this.pos,
          r = this.buffer[n];
        for (; !e(r);) r = this.buffer[++n];
        return yield* this.pushToIndex(n, !1);
      }
    };
  oN.Lexer = Rg;
});
var Ag = I((sN) => {
  "use strict";
  var Pg = class {
    constructor() {
      ((this.lineStarts = []),
        (this.addNewLine = (e) => this.lineStarts.push(e)),
        (this.linePos = (e) => {
          let n = 0,
            r = this.lineStarts.length;
          for (; n < r;) {
            let o = (n + r) >> 1;
            this.lineStarts[o] < e ? (n = o + 1) : (r = o);
          }
          if (this.lineStarts[n] === e) return { line: n + 1, col: 1 };
          if (n === 0) return { line: 0, col: e };
          let i = this.lineStarts[n - 1];
          return { line: n, col: e - i + 1 };
        }));
    }
  };
  sN.LineCounter = Pg;
});
var Dg = I((dN) => {
  "use strict";
  var aV = require("process"),
    aN = Jc(),
    lV = Eg();
  function lr(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return !0;
    return !1;
  }
  function lN(t) {
    for (let e = 0; e < t.length; ++e)
      switch (t[e].type) {
        case "space":
        case "comment":
        case "newline":
          break;
        default:
          return e;
      }
    return -1;
  }
  function cN(t) {
    switch (t?.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "flow-collection":
        return !0;
      default:
        return !1;
    }
  }
  function Qc(t) {
    switch (t.type) {
      case "document":
        return t.start;
      case "block-map": {
        let e = t.items[t.items.length - 1];
        return e.sep ?? e.start;
      }
      case "block-seq":
        return t.items[t.items.length - 1].start;
      default:
        return [];
    }
  }
  function fo(t) {
    if (t.length === 0) return [];
    let e = t.length;
    e: for (; --e >= 0;)
      switch (t[e].type) {
        case "doc-start":
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
        case "newline":
          break e;
      }
    for (; t[++e]?.type === "space";);
    return t.splice(e, t.length);
  }
  function uN(t) {
    if (t.start.type === "flow-seq-start")
      for (let e of t.items)
        e.sep &&
          !e.value &&
          !lr(e.start, "explicit-key-ind") &&
          !lr(e.sep, "map-value-ind") &&
          (e.key && (e.value = e.key),
          delete e.key,
          cN(e.value)
            ? e.value.end
              ? Array.prototype.push.apply(e.value.end, e.sep)
              : (e.value.end = e.sep)
            : Array.prototype.push.apply(e.start, e.sep),
          delete e.sep);
  }
  var Ng = class {
    constructor(e) {
      ((this.atNewLine = !0),
        (this.atScalar = !1),
        (this.indent = 0),
        (this.offset = 0),
        (this.onKeyLine = !1),
        (this.stack = []),
        (this.source = ""),
        (this.type = ""),
        (this.lexer = new lV.Lexer()),
        (this.onNewLine = e));
    }
    *parse(e, n = !1) {
      this.onNewLine && this.offset === 0 && this.onNewLine(0);
      for (let r of this.lexer.lex(e, n)) yield* this.next(r);
      n || (yield* this.end());
    }
    *next(e) {
      if (
        ((this.source = e),
        aV.env.LOG_TOKENS && console.log("|", aN.prettyToken(e)),
        this.atScalar)
      ) {
        ((this.atScalar = !1), yield* this.step(), (this.offset += e.length));
        return;
      }
      let n = aN.tokenType(e);
      if (n)
        if (n === "scalar")
          ((this.atNewLine = !1), (this.atScalar = !0), (this.type = "scalar"));
        else {
          switch (((this.type = n), yield* this.step(), n)) {
            case "newline":
              ((this.atNewLine = !0),
                (this.indent = 0),
                this.onNewLine && this.onNewLine(this.offset + e.length));
              break;
            case "space":
              this.atNewLine && e[0] === " " && (this.indent += e.length);
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              this.atNewLine && (this.indent += e.length);
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = !1;
          }
          this.offset += e.length;
        }
      else {
        let r = `Not a YAML token: ${e}`;
        (yield* this.pop({
          type: "error",
          offset: this.offset,
          message: r,
          source: e,
        }),
          (this.offset += e.length));
      }
    }
    *end() {
      for (; this.stack.length > 0;) yield* this.pop();
    }
    get sourceToken() {
      return {
        type: this.type,
        offset: this.offset,
        indent: this.indent,
        source: this.source,
      };
    }
    *step() {
      let e = this.peek(1);
      if (this.type === "doc-end" && e?.type !== "doc-end") {
        for (; this.stack.length > 0;) yield* this.pop();
        this.stack.push({
          type: "doc-end",
          offset: this.offset,
          source: this.source,
        });
        return;
      }
      if (!e) return yield* this.stream();
      switch (e.type) {
        case "document":
          return yield* this.document(e);
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return yield* this.scalar(e);
        case "block-scalar":
          return yield* this.blockScalar(e);
        case "block-map":
          return yield* this.blockMap(e);
        case "block-seq":
          return yield* this.blockSequence(e);
        case "flow-collection":
          return yield* this.flowCollection(e);
        case "doc-end":
          return yield* this.documentEnd(e);
      }
      yield* this.pop();
    }
    peek(e) {
      return this.stack[this.stack.length - e];
    }
    *pop(e) {
      let n = e ?? this.stack.pop();
      if (!n)
        yield {
          type: "error",
          offset: this.offset,
          source: "",
          message: "Tried to pop an empty stack",
        };
      else if (this.stack.length === 0) yield n;
      else {
        let r = this.peek(1);
        switch (
          (n.type === "block-scalar"
            ? (n.indent = "indent" in r ? r.indent : 0)
            : n.type === "flow-collection" &&
              r.type === "document" &&
              (n.indent = 0),
          n.type === "flow-collection" && uN(n),
          r.type)
        ) {
          case "document":
            r.value = n;
            break;
          case "block-scalar":
            r.props.push(n);
            break;
          case "block-map": {
            let i = r.items[r.items.length - 1];
            if (i.value) {
              (r.items.push({ start: [], key: n, sep: [] }),
                (this.onKeyLine = !0));
              return;
            } else if (i.sep) i.value = n;
            else {
              (Object.assign(i, { key: n, sep: [] }),
                (this.onKeyLine = !i.explicitKey));
              return;
            }
            break;
          }
          case "block-seq": {
            let i = r.items[r.items.length - 1];
            i.value ? r.items.push({ start: [], value: n }) : (i.value = n);
            break;
          }
          case "flow-collection": {
            let i = r.items[r.items.length - 1];
            !i || i.value
              ? r.items.push({ start: [], key: n, sep: [] })
              : i.sep
                ? (i.value = n)
                : Object.assign(i, { key: n, sep: [] });
            return;
          }
          default:
            (yield* this.pop(), yield* this.pop(n));
        }
        if (
          (r.type === "document" ||
            r.type === "block-map" ||
            r.type === "block-seq") &&
          (n.type === "block-map" || n.type === "block-seq")
        ) {
          let i = n.items[n.items.length - 1];
          i &&
            !i.sep &&
            !i.value &&
            i.start.length > 0 &&
            lN(i.start) === -1 &&
            (n.indent === 0 ||
              i.start.every(
                (o) => o.type !== "comment" || o.indent < n.indent,
              )) &&
            (r.type === "document"
              ? (r.end = i.start)
              : r.items.push({ start: i.start }),
            n.items.splice(-1, 1));
        }
      }
    }
    *stream() {
      switch (this.type) {
        case "directive-line":
          yield { type: "directive", offset: this.offset, source: this.source };
          return;
        case "byte-order-mark":
        case "space":
        case "comment":
        case "newline":
          yield this.sourceToken;
          return;
        case "doc-mode":
        case "doc-start": {
          let e = { type: "document", offset: this.offset, start: [] };
          (this.type === "doc-start" && e.start.push(this.sourceToken),
            this.stack.push(e));
          return;
        }
      }
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML stream`,
        source: this.source,
      };
    }
    *document(e) {
      if (e.value) return yield* this.lineEnd(e);
      switch (this.type) {
        case "doc-start": {
          lN(e.start) !== -1
            ? (yield* this.pop(), yield* this.step())
            : e.start.push(this.sourceToken);
          return;
        }
        case "anchor":
        case "tag":
        case "space":
        case "comment":
        case "newline":
          e.start.push(this.sourceToken);
          return;
      }
      let n = this.startBlockValue(e);
      n
        ? this.stack.push(n)
        : yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source,
          };
    }
    *scalar(e) {
      if (this.type === "map-value-ind") {
        let n = Qc(this.peek(2)),
          r = fo(n),
          i;
        e.end
          ? ((i = e.end), i.push(this.sourceToken), delete e.end)
          : (i = [this.sourceToken]);
        let o = {
          type: "block-map",
          offset: e.offset,
          indent: e.indent,
          items: [{ start: r, key: e, sep: i }],
        };
        ((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = o));
      } else yield* this.lineEnd(e);
    }
    *blockScalar(e) {
      switch (this.type) {
        case "space":
        case "comment":
        case "newline":
          e.props.push(this.sourceToken);
          return;
        case "scalar":
          if (
            ((e.source = this.source),
            (this.atNewLine = !0),
            (this.indent = 0),
            this.onNewLine)
          ) {
            let n =
              this.source.indexOf(`
`) + 1;
            for (; n !== 0;)
              (this.onNewLine(this.offset + n),
                (n =
                  this.source.indexOf(
                    `
`,
                    n,
                  ) + 1));
          }
          yield* this.pop();
          break;
        default:
          (yield* this.pop(), yield* this.step());
      }
    }
    *blockMap(e) {
      let n = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (((this.onKeyLine = !1), n.value)) {
            let r = "end" in n.value ? n.value.end : void 0;
            (Array.isArray(r) ? r[r.length - 1] : void 0)?.type === "comment"
              ? r?.push(this.sourceToken)
              : e.items.push({ start: [this.sourceToken] });
          } else
            n.sep
              ? n.sep.push(this.sourceToken)
              : n.start.push(this.sourceToken);
          return;
        case "space":
        case "comment":
          if (n.value) e.items.push({ start: [this.sourceToken] });
          else if (n.sep) n.sep.push(this.sourceToken);
          else {
            if (this.atIndentedComment(n.start, e.indent)) {
              let i = e.items[e.items.length - 2]?.value?.end;
              if (Array.isArray(i)) {
                (Array.prototype.push.apply(i, n.start),
                  i.push(this.sourceToken),
                  e.items.pop());
                return;
              }
            }
            n.start.push(this.sourceToken);
          }
          return;
      }
      if (this.indent >= e.indent) {
        let r = !this.onKeyLine && this.indent === e.indent,
          i = r && (n.sep || n.explicitKey) && this.type !== "seq-item-ind",
          o = [];
        if (i && n.sep && !n.value) {
          let s = [];
          for (let a = 0; a < n.sep.length; ++a) {
            let l = n.sep[a];
            switch (l.type) {
              case "newline":
                s.push(a);
                break;
              case "space":
                break;
              case "comment":
                l.indent > e.indent && (s.length = 0);
                break;
              default:
                s.length = 0;
            }
          }
          s.length >= 2 && (o = n.sep.splice(s[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            i || n.value
              ? (o.push(this.sourceToken),
                e.items.push({ start: o }),
                (this.onKeyLine = !0))
              : n.sep
                ? n.sep.push(this.sourceToken)
                : n.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            (!n.sep && !n.explicitKey
              ? (n.start.push(this.sourceToken), (n.explicitKey = !0))
              : i || n.value
                ? (o.push(this.sourceToken),
                  e.items.push({ start: o, explicitKey: !0 }))
                : this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [this.sourceToken], explicitKey: !0 }],
                  }),
              (this.onKeyLine = !0));
            return;
          case "map-value-ind":
            if (n.explicitKey)
              if (n.sep)
                if (n.value)
                  e.items.push({
                    start: [],
                    key: null,
                    sep: [this.sourceToken],
                  });
                else if (lr(n.sep, "map-value-ind"))
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: o, key: null, sep: [this.sourceToken] }],
                  });
                else if (cN(n.key) && !lr(n.sep, "newline")) {
                  let s = fo(n.start),
                    a = n.key,
                    l = n.sep;
                  (l.push(this.sourceToken),
                    delete n.key,
                    delete n.sep,
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: s, key: a, sep: l }],
                    }));
                } else
                  o.length > 0
                    ? (n.sep = n.sep.concat(o, this.sourceToken))
                    : n.sep.push(this.sourceToken);
              else if (lr(n.start, "newline"))
                Object.assign(n, { key: null, sep: [this.sourceToken] });
              else {
                let s = fo(n.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: s, key: null, sep: [this.sourceToken] }],
                });
              }
            else
              n.sep
                ? n.value || i
                  ? e.items.push({
                      start: o,
                      key: null,
                      sep: [this.sourceToken],
                    })
                  : lr(n.sep, "map-value-ind")
                    ? this.stack.push({
                        type: "block-map",
                        offset: this.offset,
                        indent: this.indent,
                        items: [
                          { start: [], key: null, sep: [this.sourceToken] },
                        ],
                      })
                    : n.sep.push(this.sourceToken)
                : Object.assign(n, { key: null, sep: [this.sourceToken] });
            this.onKeyLine = !0;
            return;
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar": {
            let s = this.flowScalar(this.type);
            i || n.value
              ? (e.items.push({ start: o, key: s, sep: [] }),
                (this.onKeyLine = !0))
              : n.sep
                ? this.stack.push(s)
                : (Object.assign(n, { key: s, sep: [] }),
                  (this.onKeyLine = !0));
            return;
          }
          default: {
            let s = this.startBlockValue(e);
            if (s) {
              if (s.type === "block-seq") {
                if (!n.explicitKey && n.sep && !lr(n.sep, "newline")) {
                  yield* this.pop({
                    type: "error",
                    offset: this.offset,
                    message: "Unexpected block-seq-ind on same line with key",
                    source: this.source,
                  });
                  return;
                }
              } else r && e.items.push({ start: o });
              this.stack.push(s);
              return;
            }
          }
        }
      }
      (yield* this.pop(), yield* this.step());
    }
    *blockSequence(e) {
      let n = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (n.value) {
            let r = "end" in n.value ? n.value.end : void 0;
            (Array.isArray(r) ? r[r.length - 1] : void 0)?.type === "comment"
              ? r?.push(this.sourceToken)
              : e.items.push({ start: [this.sourceToken] });
          } else n.start.push(this.sourceToken);
          return;
        case "space":
        case "comment":
          if (n.value) e.items.push({ start: [this.sourceToken] });
          else {
            if (this.atIndentedComment(n.start, e.indent)) {
              let i = e.items[e.items.length - 2]?.value?.end;
              if (Array.isArray(i)) {
                (Array.prototype.push.apply(i, n.start),
                  i.push(this.sourceToken),
                  e.items.pop());
                return;
              }
            }
            n.start.push(this.sourceToken);
          }
          return;
        case "anchor":
        case "tag":
          if (n.value || this.indent <= e.indent) break;
          n.start.push(this.sourceToken);
          return;
        case "seq-item-ind":
          if (this.indent !== e.indent) break;
          n.value || lr(n.start, "seq-item-ind")
            ? e.items.push({ start: [this.sourceToken] })
            : n.start.push(this.sourceToken);
          return;
      }
      if (this.indent > e.indent) {
        let r = this.startBlockValue(e);
        if (r) {
          this.stack.push(r);
          return;
        }
      }
      (yield* this.pop(), yield* this.step());
    }
    *flowCollection(e) {
      let n = e.items[e.items.length - 1];
      if (this.type === "flow-error-end") {
        let r;
        do (yield* this.pop(), (r = this.peek(1)));
        while (r?.type === "flow-collection");
      } else if (e.end.length === 0) {
        switch (this.type) {
          case "comma":
          case "explicit-key-ind":
            !n || n.sep
              ? e.items.push({ start: [this.sourceToken] })
              : n.start.push(this.sourceToken);
            return;
          case "map-value-ind":
            !n || n.value
              ? e.items.push({ start: [], key: null, sep: [this.sourceToken] })
              : n.sep
                ? n.sep.push(this.sourceToken)
                : Object.assign(n, { key: null, sep: [this.sourceToken] });
            return;
          case "space":
          case "comment":
          case "newline":
          case "anchor":
          case "tag":
            !n || n.value
              ? e.items.push({ start: [this.sourceToken] })
              : n.sep
                ? n.sep.push(this.sourceToken)
                : n.start.push(this.sourceToken);
            return;
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar": {
            let i = this.flowScalar(this.type);
            !n || n.value
              ? e.items.push({ start: [], key: i, sep: [] })
              : n.sep
                ? this.stack.push(i)
                : Object.assign(n, { key: i, sep: [] });
            return;
          }
          case "flow-map-end":
          case "flow-seq-end":
            e.end.push(this.sourceToken);
            return;
        }
        let r = this.startBlockValue(e);
        r ? this.stack.push(r) : (yield* this.pop(), yield* this.step());
      } else {
        let r = this.peek(2);
        if (
          r.type === "block-map" &&
          ((this.type === "map-value-ind" && r.indent === e.indent) ||
            (this.type === "newline" && !r.items[r.items.length - 1].sep))
        )
          (yield* this.pop(), yield* this.step());
        else if (
          this.type === "map-value-ind" &&
          r.type !== "flow-collection"
        ) {
          let i = Qc(r),
            o = fo(i);
          uN(e);
          let s = e.end.splice(1, e.end.length);
          s.push(this.sourceToken);
          let a = {
            type: "block-map",
            offset: e.offset,
            indent: e.indent,
            items: [{ start: o, key: e, sep: s }],
          };
          ((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = a));
        } else yield* this.lineEnd(e);
      }
    }
    flowScalar(e) {
      if (this.onNewLine) {
        let n =
          this.source.indexOf(`
`) + 1;
        for (; n !== 0;)
          (this.onNewLine(this.offset + n),
            (n =
              this.source.indexOf(
                `
`,
                n,
              ) + 1));
      }
      return {
        type: e,
        offset: this.offset,
        indent: this.indent,
        source: this.source,
      };
    }
    startBlockValue(e) {
      switch (this.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return this.flowScalar(this.type);
        case "block-scalar-header":
          return {
            type: "block-scalar",
            offset: this.offset,
            indent: this.indent,
            props: [this.sourceToken],
            source: "",
          };
        case "flow-map-start":
        case "flow-seq-start":
          return {
            type: "flow-collection",
            offset: this.offset,
            indent: this.indent,
            start: this.sourceToken,
            items: [],
            end: [],
          };
        case "seq-item-ind":
          return {
            type: "block-seq",
            offset: this.offset,
            indent: this.indent,
            items: [{ start: [this.sourceToken] }],
          };
        case "explicit-key-ind": {
          this.onKeyLine = !0;
          let n = Qc(e),
            r = fo(n);
          return (
            r.push(this.sourceToken),
            {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: r, explicitKey: !0 }],
            }
          );
        }
        case "map-value-ind": {
          this.onKeyLine = !0;
          let n = Qc(e),
            r = fo(n);
          return {
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [{ start: r, key: null, sep: [this.sourceToken] }],
          };
        }
      }
      return null;
    }
    atIndentedComment(e, n) {
      return this.type !== "comment" || this.indent <= n
        ? !1
        : e.every((r) => r.type === "newline" || r.type === "space");
    }
    *documentEnd(e) {
      this.type !== "doc-mode" &&
        (e.end ? e.end.push(this.sourceToken) : (e.end = [this.sourceToken]),
        this.type === "newline" && (yield* this.pop()));
    }
    *lineEnd(e) {
      switch (this.type) {
        case "comma":
        case "doc-start":
        case "doc-end":
        case "flow-seq-end":
        case "flow-map-end":
        case "map-value-ind":
          (yield* this.pop(), yield* this.step());
          break;
        case "newline":
          this.onKeyLine = !1;
        default:
          (e.end ? e.end.push(this.sourceToken) : (e.end = [this.sourceToken]),
            this.type === "newline" && (yield* this.pop()));
      }
    }
  };
  dN.Parser = Ng;
});
var gN = I((ha) => {
  "use strict";
  var fN = gg(),
    uV = oa(),
    ma = la(),
    cV = hp(),
    dV = te(),
    fV = Ag(),
    mN = Dg();
  function hN(t) {
    let e = t.prettyErrors !== !1;
    return {
      lineCounter: t.lineCounter || (e && new fV.LineCounter()) || null,
      prettyErrors: e,
    };
  }
  function mV(t, e = {}) {
    let { lineCounter: n, prettyErrors: r } = hN(e),
      i = new mN.Parser(n?.addNewLine),
      o = new fN.Composer(e),
      s = Array.from(o.compose(i.parse(t)));
    if (r && n)
      for (let a of s)
        (a.errors.forEach(ma.prettifyError(t, n)),
          a.warnings.forEach(ma.prettifyError(t, n)));
    return s.length > 0 ? s : Object.assign([], { empty: !0 }, o.streamInfo());
  }
  function pN(t, e = {}) {
    let { lineCounter: n, prettyErrors: r } = hN(e),
      i = new mN.Parser(n?.addNewLine),
      o = new fN.Composer(e),
      s = null;
    for (let a of o.compose(i.parse(t), !0, t.length))
      if (!s) s = a;
      else if (s.options.logLevel !== "silent") {
        s.errors.push(
          new ma.YAMLParseError(
            a.range.slice(0, 2),
            "MULTIPLE_DOCS",
            "Source contains multiple documents; please use YAML.parseAllDocuments()",
          ),
        );
        break;
      }
    return (
      r &&
        n &&
        (s.errors.forEach(ma.prettifyError(t, n)),
        s.warnings.forEach(ma.prettifyError(t, n))),
      s
    );
  }
  function hV(t, e, n) {
    let r;
    typeof e == "function"
      ? (r = e)
      : n === void 0 && e && typeof e == "object" && (n = e);
    let i = pN(t, n);
    if (!i) return null;
    if (
      (i.warnings.forEach((o) => cV.warn(i.options.logLevel, o)),
      i.errors.length > 0)
    ) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({ reviver: r }, n));
  }
  function pV(t, e, n) {
    let r = null;
    if (
      (typeof e == "function" || Array.isArray(e)
        ? (r = e)
        : n === void 0 && e && (n = e),
      typeof n == "string" && (n = n.length),
      typeof n == "number")
    ) {
      let i = Math.round(n);
      n = i < 1 ? void 0 : i > 8 ? { indent: 8 } : { indent: i };
    }
    if (t === void 0) {
      let { keepUndefined: i } = n ?? e ?? {};
      if (!i) return;
    }
    return dV.isDocument(t) && !r
      ? t.toString(n)
      : new uV.Document(t, r, n).toString(n);
  }
  ha.parse = hV;
  ha.parseAllDocuments = mV;
  ha.parseDocument = pN;
  ha.stringify = pV;
});
var td = I((le) => {
  "use strict";
  var gV = gg(),
    bV = oa(),
    wV = Gp(),
    Tg = la(),
    SV = Xs(),
    ur = te(),
    yV = ir(),
    vV = De(),
    kV = sr(),
    CV = ar(),
    xV = Jc(),
    RV = Eg(),
    EV = Ag(),
    PV = Dg(),
    ed = gN(),
    bN = Us();
  le.Composer = gV.Composer;
  le.Document = bV.Document;
  le.Schema = wV.Schema;
  le.YAMLError = Tg.YAMLError;
  le.YAMLParseError = Tg.YAMLParseError;
  le.YAMLWarning = Tg.YAMLWarning;
  le.Alias = SV.Alias;
  le.isAlias = ur.isAlias;
  le.isCollection = ur.isCollection;
  le.isDocument = ur.isDocument;
  le.isMap = ur.isMap;
  le.isNode = ur.isNode;
  le.isPair = ur.isPair;
  le.isScalar = ur.isScalar;
  le.isSeq = ur.isSeq;
  le.Pair = yV.Pair;
  le.Scalar = vV.Scalar;
  le.YAMLMap = kV.YAMLMap;
  le.YAMLSeq = CV.YAMLSeq;
  le.CST = xV;
  le.Lexer = RV.Lexer;
  le.LineCounter = EV.LineCounter;
  le.Parser = PV.Parser;
  le.parse = ed.parse;
  le.parseAllDocuments = ed.parseAllDocuments;
  le.parseDocument = ed.parseDocument;
  le.stringify = ed.stringify;
  le.visit = bN.visit;
  le.visitAsync = bN.visitAsync;
});
var qV = {};
Le(qV, { activate: () => VV, deactivate: () => XV });
module.exports = ZN(qV);
var bd = M(require("vscode"), 1);
Sd();
mr();
var RE = M(require("node:path"), 1),
  We = M(require("vscode"), 1);
gt();
Tn();
ai();
function ZL(t) {
  let e = t.toLowerCase().endsWith(".git") ? t.slice(0, -4) : t;
  return isExcelWorkbookPath(e);
}
function QL(t) {
  return t.scheme === "file" ? t.fsPath : decodeURIComponent(t.path);
}
function kE(t) {
  return t ? ZL(QL(t)) : !1;
}
function CE(t) {
  return t ? ["git", "svn", "svn-tree"].includes(t.scheme) : !1;
}
function e$(t) {
  return t.input instanceof We.TabInputCustom && t.input.viewType === sn
    ? !1
    : Ra(t.label);
}
function xE(t) {
  return t
    ? t.input instanceof We.TabInputTextDiff
      ? [t.input.original, t.input.modified].some((e) => CE(e) || kE(e))
      : bt(t.input).some((e) => CE(e) || kE(e)) || e$(t)
    : !1;
}
var Yh = class {
    constructor(e) {
      this.extensionUri = e;
    }
    extensionUri;
    delegatePromise;
    async getDelegate() {
      return (
        this.delegatePromise ||
          (this.delegatePromise = Promise.resolve()
            .then(() => (QC(), ZC))
            .then(({ XlsxDiffUriHandler: e }) => new e(this.extensionUri))),
        this.delegatePromise
      );
    }
    async handleUri(e) {
      await (await this.getDelegate()).handleUri(e);
    }
  },
  Gh = class {
    constructor(e) {
      this.context = e;
    }
    context;
    onDidChangeCustomDocumentEmitter = new We.EventEmitter();
    delegate;
    delegatePromise;
    delegateChangeSubscription;
    onDidChangeCustomDocument = this.onDidChangeCustomDocumentEmitter.event;
    async getDelegate() {
      return (
        this.delegatePromise ||
          (this.delegatePromise = Promise.resolve()
            .then(() => (bR(), gR))
            .then(({ XlsxCustomEditorProvider: e }) => {
              let n = new e(
                this.context.extensionUri,
                this.context.workspaceState,
              );
              return (
                (this.delegate = n),
                (this.delegateChangeSubscription = n.onDidChangeCustomDocument(
                  (r) => this.onDidChangeCustomDocumentEmitter.fire(r),
                )),
                n
              );
            })),
        this.delegatePromise
      );
    }
    dispose() {
      (this.delegateChangeSubscription?.dispose(),
        this.delegate?.dispose(),
        this.onDidChangeCustomDocumentEmitter.dispose());
    }
    async openCustomDocument(e, n, r) {
      return (await this.getDelegate()).openCustomDocument(e, n, r);
    }
    async resolveCustomEditor(e, n, r) {
      await (await this.getDelegate()).resolveCustomEditor(e, n, r);
    }
    async saveCustomDocument(e, n) {
      await (await this.getDelegate()).saveCustomDocument(e, n);
    }
    async saveCustomDocumentAs(e, n, r) {
      await (await this.getDelegate()).saveCustomDocumentAs(e, n, r);
    }
    async revertCustomDocument(e, n) {
      await (await this.getDelegate()).revertCustomDocument(e, n);
    }
    async backupCustomDocument(e, n, r) {
      return (await this.getDelegate()).backupCustomDocument(e, n, r);
    }
  },
  Jh = class {
    constructor(e) {
      this.extensionUri = e;
    }
    extensionUri;
    onDidChangeCustomDocumentEmitter = new We.EventEmitter();
    delegate;
    delegatePromise;
    delegateChangeSubscription;
    onDidChangeCustomDocument = this.onDidChangeCustomDocumentEmitter.event;
    async getDelegate() {
      return (
        this.delegatePromise ||
          (this.delegatePromise = Promise.resolve()
            .then(() => (eh(), jC))
            .then(({ XlsxDiffCustomEditorProvider: e }) => {
              let n = new e(this.extensionUri);
              return (
                (this.delegate = n),
                (this.delegateChangeSubscription = n.onDidChangeCustomDocument(
                  (r) => this.onDidChangeCustomDocumentEmitter.fire(r),
                )),
                n
              );
            })),
        this.delegatePromise
      );
    }
    dispose() {
      (this.delegateChangeSubscription?.dispose(),
        this.delegate?.dispose(),
        this.onDidChangeCustomDocumentEmitter.dispose());
    }
    async openCustomDocument(e, n, r) {
      return (await this.getDelegate()).openCustomDocument(e, n, r);
    }
    async resolveCustomEditor(e, n, r) {
      await (await this.getDelegate()).resolveCustomEditor(e, n, r);
    }
    async saveCustomDocument(e, n) {
      await (await this.getDelegate()).saveCustomDocument(e, n);
    }
    async saveCustomDocumentAs(e, n, r) {
      await (await this.getDelegate()).saveCustomDocumentAs(e, n, r);
    }
    async revertCustomDocument(e, n) {
      await (await this.getDelegate()).revertCustomDocument(e, n);
    }
    async backupCustomDocument(e, n, r) {
      return (await this.getDelegate()).backupCustomDocument(e, n, r);
    }
  };
function ic(t, e) {
  return We.commands.registerCommand(t, async (...n) => {
    await e(...n);
  });
}
function EE(t) {
  return We.Disposable.from(
    ic(ab, async () => {
      let { compareTwoFiles: e } = await Promise.resolve().then(
        () => (vR(), yR),
      );
      await e(t);
    }),
    ic(ub, async (e) => {
      let { openEditor: n } = await Promise.resolve().then(() => (xR(), CR));
      await n(e);
    }),
    ic(lb, async (e) => {
      let { compareActiveWith: n } = await Promise.resolve().then(
        () => (AR(), PR),
      );
      await n(t, e);
    }),
    ic(cb, async (e) => {
      let { openMerge: n } = await Promise.resolve().then(() => (YR(), jR));
      await n(t, e);
    }),
  );
}
function PE(t) {
  return We.window.registerUriHandler(new Yh(t));
}
function AE(t) {
  let e = new Gh(t);
  return (
    t.subscriptions.push(e),
    We.window.registerCustomEditorProvider(sn, e, {
      webviewOptions: { retainContextWhenHidden: !0 },
    })
  );
}
function NE(t) {
  let e = new Jh(t.extensionUri);
  return (
    t.subscriptions.push(e),
    We.window.registerCustomEditorProvider(Nn, e, {
      webviewOptions: { retainContextWhenHidden: !0 },
    })
  );
}
function DE(t) {
  let e,
    n,
    r = [],
    i = () => {
      for (; r.length > 0;) r.pop()?.dispose();
    },
    o = async () => {
      e ||
        (n ||
          (n = Promise.resolve()
            .then(() => (vE(), yE))
            .then(({ registerScmWorkbookDiffInterceptor: l }) => {
              ((e = l(t)), i());
            })
            .catch((l) => {
              throw ((n = void 0), l);
            })),
        await n);
    },
    s = (l) => {
      xE(l) &&
        o().catch((u) => {
          console.error(
            "Failed to lazy-load SCM workbook diff interceptor.",
            u,
          );
        });
    },
    a = () => {
      for (let l of We.window.tabGroups.all)
        for (let u of l.tabs)
          if (xE(u)) {
            s(u);
            return;
          }
    };
  return (
    r.push(
      We.window.tabGroups.onDidChangeTabs((l) => {
        for (let u of [...l.opened, ...l.changed]) s(u);
      }),
    ),
    r.push(
      We.window.tabGroups.onDidChangeTabGroups(() => {
        a();
      }),
    ),
    a(),
    new We.Disposable(() => {
      (i(), e?.dispose());
    })
  );
}
os();
var ie = M(require("vscode"), 1);
var H = M(require("vscode"), 1),
  XN = M(require("node:path"), 1);
var je = M(td(), 1);
var ce = M(td(), 1);
function Ig(t) {
  let e = (0, ce.parseDocument)(t, {
    keepSourceTokens: !0,
    intAsBigInt: !0,
    uniqueKeys: !0,
  });
  if (e.errors.length)
    throw new Error(
      e.errors.map((n) => n.message).join(`
`),
    );
  return e;
}
function wN(t) {
  try {
    let e = Ig(t);
    return (0, ce.isMap)(e.contents) && (0, ce.isSeq)(e.get("sheets", !0));
  } catch {
    return !1;
  }
}
function AV(t) {
  if (!t || ((0, ce.isScalar)(t) && t.value === null))
    return { kind: "null", text: "null" };
  if ((0, ce.isScalar)(t)) {
    let e = t.value;
    if (typeof e == "string") return { kind: "string", text: e };
    if (typeof e == "bigint") return { kind: "integer", text: e.toString() };
    if (typeof e == "number") return { kind: "number", text: String(e) };
    if (typeof e == "boolean") return { kind: "boolean", text: String(e) };
  }
  return { kind: "complex", text: String(t).trim() };
}
function Xe(t) {
  let e = Ig(t.struct),
    n = Ig(t.data),
    r = e.get("sheets", !0);
  if (!(0, ce.isMap)(e.contents) || !(0, ce.isSeq)(r))
    throw new Error("The struct YAML must contain a sheets array.");
  if (!(0, ce.isMap)(n.contents) || !(0, ce.isMap)(n.get("sheets", !0)))
    throw new Error("Cannot read table data: expected a sheets mapping.");
  let i = [],
    o = !0;
  for (let c of [e, n])
    (c.warnings.length &&
      ((o = !1), i.push(...c.warnings.map((d) => d.message))),
      (0, ce.visit)(c, (d, f) => {
        ((0, ce.isAlias)(f) ||
          ((0, ce.isNode)(f) && (("anchor" in f && f.anchor) || f.tag))) &&
          (o = !1);
      }));
  o ||
    i.push("Aliases, anchors or explicit tags: open the source YAML to edit.");
  let s = {
      name: String(e.get("name") ?? e.get("id") ?? "Table"),
      defaultSheet: String(e.get("default_sheet") ?? ""),
      sheets: [],
      writable: o,
      warnings: i,
    },
    a = new Set(),
    l = r.items.map((c) => {
      if (!(0, ce.isMap)(c))
        throw new Error("Cannot display a non-object sheet definition.");
      let d = String(c.get("id") ?? "");
      if (!d || a.has(d))
        throw new Error(`Cannot display missing or duplicate sheet id: ${d}`);
      return (a.add(d), { id: d, definition: c });
    }),
    u = n.get("sheets", !0);
  if (!(0, ce.isMap)(u)) throw new Error("Cannot read data sheets.");
  for (let c of u.items) {
    let d = String((0, ce.isScalar)(c.key) ? c.key.value : c.key);
    a.has(d) ||
      (l.push({ id: d }),
      a.add(d),
      i.push(`Sheet ${d} has no column definition.`));
  }
  for (let { id: c, definition: d } of l) {
    let f = [],
      m = d?.get("fields", !0);
    if ((0, ce.isSeq)(m))
      for (let g of m.items) {
        if (!(0, ce.isMap)(g) || !g.has("key")) continue;
        let S = String(g.get("key"));
        if (f.some((b) => b.key === S))
          throw new Error(`Cannot display duplicate field: ${c}.${S}`);
        f.push({
          key: S,
          label: String(g.get("label") ?? S),
          type: String(g.get("type") ?? ""),
          defined: !0,
        });
      }
    let h = n.getIn(["sheets", c, "rows"], !0);
    if (h !== void 0 && !(0, ce.isSeq)(h))
      throw new Error(`Cannot read sheets.${c}.rows: expected an array.`);
    let p = [];
    for (let g of (0, ce.isSeq)(h) ? h.items : []) {
      if (!(0, ce.isMap)(g))
        throw new Error(`Cannot read a non-object row in ${c}.`);
      let S = Object.create(null);
      for (let b of g.items) {
        if (!(0, ce.isScalar)(b.key) || typeof b.key.value != "string")
          throw new Error(`Cannot display a non-string field key in ${c}.`);
        let w = b.key.value;
        ((S[w] = AV(b.value)),
          f.some((v) => v.key === w) ||
            f.push({ key: w, label: w, type: "", defined: !1 }));
      }
      p.push(S);
    }
    s.sheets.push({
      id: c,
      name: String(d?.get("name") ?? c),
      columns: f,
      rows: p,
      defined: !!d,
    });
  }
  return (
    s.defaultSheet || (s.defaultSheet = s.sheets[0]?.id ?? ""),
    { table: s, struct: e, data: n }
  );
}
function pa(t) {
  switch (t.kind) {
    case "string":
      return t.text;
    case "integer":
      if (!/^[+-]?\d+$/.test(t.text)) throw new Error("Invalid integer.");
      return BigInt(t.text);
    case "number": {
      let e = Number(t.text);
      if (!t.text.trim() || !Number.isFinite(e))
        throw new Error("Invalid number.");
      return e;
    }
    case "boolean":
      if (t.text !== "true" && t.text !== "false")
        throw new Error("Use true or false.");
      return t.text === "true";
    case "null":
      return null;
    case "complex":
      throw new Error("Edit complex values in the source YAML.");
  }
}
function SN(t, e, n) {
  let r = n.type.replace(/\?$/, ""),
    o = {
      kind:
        e && e.kind !== "null"
          ? e.kind
          : r === "int"
            ? "integer"
            : r === "float"
              ? "number"
              : r === "bool"
                ? "boolean"
                : "string",
      text: t,
    };
  return (pa(o), o);
}
var ge = M(td(), 1);
function ga(t, e) {
  return t === e
    ? !0
    : (0, ge.isScalar)(t) && (0, ge.isScalar)(e)
      ? Object.is(t.value, e.value)
      : (0, ge.isMap)(t) && (0, ge.isMap)(e)
        ? t.items.length === e.items.length &&
          t.items.every(
            (n, r) =>
              ga(n.key, e.items[r].key) && ga(n.value, e.items[r].value),
          )
        : (0, ge.isSeq)(t) && (0, ge.isSeq)(e)
          ? t.items.length === e.items.length &&
            t.items.every((n, r) => ga(n, e.items[r]))
          : !1;
}
function NV(t, e, n) {
  let r = t?.clone() ?? null;
  return (
    r && ((r.commentBefore = void 0), (r.spaceBefore = !1)),
    (0, ge.stringify)(r, { lineWidth: 0 })
      .replace(/\n/g, n + " ".repeat(e))
      .trimEnd()
  );
}
function yN(t, e, n) {
  if (!e.range) throw new Error("Missing YAML source location.");
  let r = t.includes(`\r
`)
    ? `\r
`
    : `
`;
  if (
    (0, ge.isScalar)(e) &&
    (0, ge.isScalar)(n) &&
    e.type !== "BLOCK_LITERAL" &&
    e.type !== "BLOCK_FOLDED"
  ) {
    let u =
        typeof n.value == "string"
          ? JSON.stringify(n.value)
          : typeof n.value == "number" && Number.isInteger(n.value)
            ? n.value.toExponential()
            : String(n.value),
      c = e.range[0] === e.range[1],
      d = c && t[e.range[0] - 1] === ":" ? " " : "",
      f = c && t[e.range[1]] === "#" ? " " : "";
    return { start: e.range[0], end: e.range[1], text: d + u + f };
  }
  let i = e.srcToken,
    o = i && "indent" in i ? i.indent : 0,
    s = e.range[2],
    a = /\r?\n$/.test(t.slice(e.range[0], s)),
    l = n?.clone() ?? null;
  return (
    (0, ge.isScalar)(e) &&
      (0, ge.isScalar)(l) &&
      !l.comment &&
      (l.comment = e.comment),
    (0, ge.isScalar)(l) &&
      typeof l.value == "string" &&
      (l.type = "QUOTE_DOUBLE"),
    { start: e.range[0], end: s, text: NV(l, o, r) + (a ? r : "") }
  );
}
function DV(t, e, n) {
  let r = e.srcToken;
  if (!e.range || r?.type !== "block-seq") return;
  let i = t.includes(`\r
`)
      ? `\r
`
      : `
`,
    o = r.indent,
    s = r.items.map((c, d) =>
      d === 0
        ? e.range[0]
        : (c.start[0]?.offset ?? c.value?.offset ?? e.range[1]),
    ),
    a = new Map(
      e.items.flatMap((c, d) =>
        (0, ge.isNode)(c) && c.range ? [[c.range[0], d]] : [],
      ),
    ),
    u = n.items
      .map((c) => {
        let d = (0, ge.isNode)(c) && c.range ? (a.get(c.range[0]) ?? -1) : -1;
        if (d >= 0) {
          let m = s[d],
            h = s[d + 1] ?? e.range[1],
            p = e.items[d],
            g = nd(t, p, c),
            S = vN(
              t.slice(m, h),
              g.map((b) => ({ ...b, start: b.start - m, end: b.end - m })),
            );
          return (
            d === 0 && (S = " ".repeat(o) + S),
            S.endsWith(`
`)
              ? S
              : S + i
          );
        }
        return (
          (0, ge.stringify)([c], { lineWidth: 0 })
            .trimEnd()
            .split(
              `
`,
            )
            .map((m) => " ".repeat(o) + m)
            .join(i) + i
        );
      })
      .join("");
  return {
    start: e.range[0],
    end: e.range[1],
    text: u
      ? u.slice(o)
      : "[]" + (/\n$/.test(t.slice(e.range[0], e.range[1])) ? i : ""),
  };
}
function nd(t, e, n) {
  if (ga(e, n)) return [];
  if (!e) throw new Error("Cannot patch an absent root.");
  if (
    (0, ge.isMap)(e) &&
    (0, ge.isMap)(n) &&
    e.items.length === n.items.length &&
    e.items.every((r, i) => ga(r.key, n.items[i].key))
  )
    return e.items.some((r, i) => !r.value || !n.items[i].value)
      ? [yN(t, e, n)]
      : e.items
          .flatMap((r, i) => nd(t, r.value, n.items[i].value))
          .filter(
            (r, i, o) =>
              o.findIndex((s) => s.start === r.start && s.end === r.end) === i,
          );
  if ((0, ge.isSeq)(e) && (0, ge.isSeq)(n)) {
    if (
      e.items.length === n.items.length &&
      e.items.every((i, o) => {
        let s = i,
          a = n.items[o];
        return s?.range && a?.range && s.range[0] === a.range[0];
      })
    )
      return e.items.flatMap((i, o) => nd(t, i, n.items[o]));
    let r = DV(t, e, n);
    if (r) return [r];
  }
  return [yN(t, e, n)];
}
function vN(t, e) {
  let n = t.length;
  for (let r of e.sort((i, o) => o.start - i.start)) {
    if (r.end > n || r.start < 0) throw new Error("Overlapping YAML edits.");
    ((t = t.slice(0, r.start) + r.text + t.slice(r.end)), (n = r.start));
  }
  return t;
}
function Mg(t, e, n) {
  return (
    n &&
      (0, ge.visit)(n, (r, i) => {
        (0, ge.isScalar)(i) &&
          typeof i.value == "number" &&
          Number.isInteger(i.value) &&
          (i.format = "EXP");
      }),
    vN(t, nd(t, e, n))
  );
}
function ba(t, e, n = !1) {
  if (!Number.isInteger(t) || t < 0 || t >= e + (n ? 1 : 0))
    throw new Error("The selected row or column no longer exists.");
}
function TV(t, e, n) {
  let r = t.getIn(["sheets", e, "rows"], !0);
  if (r === void 0) {
    if (!n) return new je.YAMLSeq(t.schema);
    (t.setIn(["sheets", e, "rows"], t.createNode([])),
      (r = t.getIn(["sheets", e, "rows"], !0)));
  }
  if (!(0, je.isSeq)(r)) throw new Error("The sheet's rows are not an array.");
  return r;
}
function kN(t, e) {
  let n = t.createNode({});
  if (!(0, je.isMap)(n)) throw new Error("Cannot create a row.");
  for (let [r, i] of Object.entries(e)) n.set(r, t.createNode(pa(i)));
  return n;
}
function IV(t, e) {
  let n = ["sheets", e.id, "next_id"],
    r = t.hasIn(n),
    i = r || e.columns.some((s) => s.key === "$id"),
    o;
  return (s = {}) => {
    if (!i) return kN(t, s);
    if (o === void 0) {
      let l = t.getIn(n);
      if (r && (typeof l != "bigint" || l < 0n))
        throw new Error(
          "The sheet's next_id must be a nonnegative YAML integer.",
        );
      o = typeof l == "bigint" ? l : 1n;
      for (let u of e.rows) {
        let c = u.$id;
        c?.kind === "integer" &&
          BigInt(c.text) >= o &&
          (o = BigInt(c.text) + 1n);
      }
    }
    let a = o++;
    return (
      t.setIn(n, o),
      kN(t, { ...s, $id: { kind: "integer", text: a.toString() } })
    );
  };
}
function mo(t, e) {
  let n = Xe(t);
  if (!n.table.writable)
    throw new Error("Open the source YAML to edit this table.");
  let r = n.table.sheets.find((m) => m.id === e.sheet);
  if (!r) throw new Error("The sheet no longer exists.");
  let i = n.data.clone(),
    o = n.struct.clone(),
    s = TV(i, r.id, e.kind === "cells" || e.kind === "insertRows"),
    a = IV(i, r);
  switch (e.kind) {
    case "cells":
      if (e.cells.length > 1e5) throw new Error("Paste exceeds 100,000 cells.");
      for (let m of e.cells) {
        if (
          !Number.isInteger(m.row) ||
          m.row < 0 ||
          m.row > r.rows.length + 1e4
        )
          throw new Error("Invalid row number.");
        if (m.unset && m.row >= s.items.length) continue;
        for (; m.row >= s.items.length;) s.items.push(a());
        ba(m.row, s.items.length);
        let h = r.columns.find((S) => S.key === m.key);
        if (!h) throw new Error(`Unknown column: ${m.key}`);
        let p = s.items[m.row];
        if (!(0, je.isMap)(p)) throw new Error("Cannot edit a non-object row.");
        let g = r.rows[m.row]?.[m.key];
        if (g?.kind === "complex")
          throw new Error("Edit complex values in the source YAML.");
        if (m.unset) p.delete(m.key);
        else {
          let S = m.value ?? SN(m.input ?? "", g, h),
            b = p.get(m.key, !0);
          (0, je.isScalar)(b)
            ? (b.value = pa(S))
            : p.set(m.key, i.createNode(pa(S)));
        }
      }
      break;
    case "insertRows": {
      ba(e.index, s.items.length, !0);
      let m = e.rows?.length ?? e.count ?? 1;
      if (!Number.isInteger(m) || m < 1 || m > 1e4)
        throw new Error("Invalid row count.");
      let h = e.rows?.map((p) => a(p)) ?? Array.from({ length: m }, () => a());
      s.items.splice(e.index, 0, ...h);
      break;
    }
    case "deleteRows": {
      let m = [...new Set(e.indices)].sort((h, p) => p - h);
      for (let h of m) (ba(h, s.items.length), s.items.splice(h, 1));
      break;
    }
    case "column": {
      let m = o.get("sheets", !0);
      if (!(0, je.isSeq)(m)) throw new Error("Missing column definitions.");
      let h = m.items.find(
        (w) => (0, je.isMap)(w) && String(w.get("id")) === r.id,
      );
      if (!(0, je.isMap)(h))
        throw new Error("This sheet has no column definition.");
      let p = h.get("fields", !0);
      if (!(0, je.isSeq)(p)) throw new Error("This sheet has no fields array.");
      let g = p.items.findIndex(
          (w) => (0, je.isMap)(w) && String(w.get("key")) === e.key,
        ),
        S = g < 0 ? void 0 : p.items[g];
      if (e.action !== "insert" && !(0, je.isMap)(S))
        throw new Error("Unknown defined column.");
      let b = s.items.filter(je.isMap);
      switch (e.action) {
        case "insert": {
          if (!e.key || r.columns.some((v) => v.key === e.key && v.defined))
            throw new Error("The column key must be nonempty and unique.");
          let w = e.index ?? p.items.length;
          (ba(w, p.items.length, !0),
            p.items.splice(
              w,
              0,
              o.createNode({
                key: e.key,
                label: e.column?.label ?? e.key,
                type: e.column?.type || "string",
              }),
            ));
          break;
        }
        case "delete":
          p.items.splice(g, 1);
          for (let w of b) w.delete(e.key);
          break;
        case "label":
          S.set("label", e.value ?? "");
          break;
        case "type":
          S.set("type", e.value ?? "string");
          break;
        case "rename": {
          let w = e.value;
          if (
            !w ||
            (w !== e.key &&
              (r.columns.some((v) => v.key === w) || b.some((v) => v.has(w))))
          )
            throw new Error("The destination key must be nonempty and unused.");
          S.set("key", w);
          for (let v of b) {
            let x = v.items.find((P) => String(P.key) === e.key);
            x && (x.key = i.createNode(w));
          }
          break;
        }
        case "move": {
          let w = e.index ?? g;
          ba(w, p.items.length);
          let [v] = p.items.splice(g, 1);
          p.items.splice(w, 0, v);
          break;
        }
      }
      break;
    }
  }
  let l = {
      struct: Mg(t.struct, n.struct.contents, o.contents),
      data: Mg(t.data, n.data.contents, i.contents),
    },
    u = Xe(l),
    c = i.toJS(),
    d = o.toJS(),
    f = (m) =>
      JSON.stringify(m, (h, p) =>
        typeof p == "bigint" ? { $yamlInteger: p.toString() } : p,
      );
  if (f(u.data.toJS()) !== f(c) || f(u.struct.toJS()) !== f(d))
    throw new Error(
      "The YAML edit could not preserve the requested values. Open the source YAML.",
    );
  return l;
}
var DN = require("node:crypto"),
  TN = M(require("node:fs/promises"), 1),
  IN = M(require("node:path"), 1);
var RN = require("node:child_process"),
  id = require("node:fs/promises"),
  Ft = M(require("node:path"), 1),
  EN = require("node:util");
function xn(t) {
  let e = /^(.*[/\\])?([^/\\]+)_(struct|data)\.yaml$/.exec(t);
  if (!e) return;
  let n = (e[1] ?? "") + e[2];
  return { struct: n + "_struct.yaml", data: n + "_data.yaml" };
}
function CN(t, e) {
  if (!/^\d+$/.test(t) || !/^\d+$/.test(e))
    throw new Error("Invalid SVN revision metadata.");
  return `r${BigInt(t) > BigInt(e) ? t : e}`;
}
function xN(t) {
  let e = t[0] === 255 && t[1] === 254,
    n = t[0] === 254 && t[1] === 255,
    r = e || n || (t[0] === 239 && t[1] === 187 && t[2] === 191),
    i = new TextDecoder(e ? "utf-16le" : n ? "utf-16be" : "utf-8", {
      fatal: !0,
    }).decode(t);
  if (i.includes("\0")) throw new Error("Unsupported YAML text encoding.");
  return { text: i, encoding: e ? "utf16le" : n ? "utf16be" : "utf8", bom: r };
}
function PN(t, e) {
  let n = (e.bom ? "\uFEFF" : "") + t;
  if (e.encoding === "utf8") return Buffer.from(n, "utf8");
  let r = Buffer.from(n, "utf16le");
  return e.encoding === "utf16be" ? r.swap16() : r;
}
var MV = (0, EN.promisify)(RN.execFile);
async function WV(t, e) {
  return (
    await MV(t, e, {
      encoding: "buffer",
      maxBuffer: 67108864,
      timeout: 3e4,
      windowsHide: !0,
    })
  ).stdout;
}
var FV = {
  readFile: id.readFile,
  command: WV,
  modifiedTime: async (t) => (await (0, id.stat)(t)).mtime.toISOString(),
};
function rd(t, e) {
  return `${t}@${e ?? ""}`;
}
function Wg(t) {
  let e = /<entry\b[^>]*\brevision="(\d+)"/.exec(t)?.[1],
    n = /<commit\b[^>]*\brevision="(\d+)"/.exec(t)?.[1];
  if (!e || !n) throw new Error("SVN did not return file revision metadata.");
  let r = (i) =>
    new RegExp(`<${i}>([\\s\\S]*?)</${i}>`)
      .exec(t)?.[1]
      ?.replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&amp;/g, "&");
  return {
    revision: e,
    changed: n,
    author: r("author"),
    modifiedTime: r("date"),
    relativePath: r("relative-url")?.replace(/^\^\//, ""),
  };
}
async function AN(t, e = !1, n = FV) {
  let r = xn(t.path);
  if (!r) return;
  let i = { ...t },
    o,
    s = "",
    a = {},
    l = async (d, f) => (await n.command(d, f)).toString("utf8").trim();
  if (i.kind === "file") {
    let d = await Promise.all([n.readFile(r.struct), n.readFile(r.data)]).catch(
      (m) => {
        if (!(m.code === "ENOENT" || m.code === "ENOTDIR")) throw m;
      },
    );
    if (!d) return;
    o = { struct: d[0], data: d[1] };
    let f = await Promise.all(
      [r.struct, r.data].map((m) => n.modifiedTime?.(m).catch(() => {})),
    );
    if (
      ((a.modifiedTime = f
        .filter((m) => !!m)
        .sort()
        .at(-1)),
      e)
    )
      try {
        let m = await l("git", [
            "-C",
            Ft.dirname(r.data),
            "rev-parse",
            "--show-toplevel",
          ]),
          h = await l("git", [
            "-C",
            m,
            "log",
            "-1",
            "--format=%h%x00%an%x00%cI",
            "--",
            r.struct,
            r.data,
          ]),
          [p, g] = h.split("\0");
        ((a = {
          ...a,
          scm: "git",
          ref: "Working Tree",
          author: g,
          relativePath: Ft.relative(m, r.data).split(Ft.sep).join("/"),
        }),
          (s = `${p ? p + " \xB7 " : ""}Working Tree`));
      } catch {
        try {
          let m = await Promise.all(
            [r.struct, r.data].map(async (p) =>
              Wg(
                await l("svn", [
                  "info",
                  "--xml",
                  "--non-interactive",
                  "--",
                  rd(p),
                ]),
              ),
            ),
          );
          s = `${CN(m[0].changed, m[1].changed)} \xB7 Working Copy`;
          let h = BigInt(m[0].changed) > BigInt(m[1].changed) ? m[0] : m[1];
          a = {
            ...a,
            scm: "svn",
            ref: "Working Copy",
            author: h.author,
            relativePath: m[1].relativePath,
          };
        } catch {}
      }
  } else if (i.kind === "git") {
    let d = Ft.dirname(i.path),
      f;
    for (;;)
      try {
        f = await l("git", ["-C", d, "rev-parse", "--show-toplevel"]);
        break;
      } catch (v) {
        let x = Ft.dirname(d);
        if (x === d) throw v;
        d = x;
      }
    let m = (v) => {
        let x = Ft.relative(f, v).split(Ft.sep).join("/");
        if (x.startsWith("../") || Ft.isAbsolute(x))
          throw new Error("File is outside the Git repository.");
        return x;
      },
      h = m(r.struct),
      p = m(r.data),
      g = i.ref === "" || i.ref === "~";
    if (g) i.ref = "";
    else if (
      ((i.ref = await l("git", [
        "-C",
        f,
        "rev-parse",
        "--verify",
        "--end-of-options",
        `${i.ref}^{commit}`,
      ])),
      !/^[a-f0-9]{40,64}$/.test(i.ref))
    )
      throw new Error("Invalid Git commit.");
    let S = () => l("git", ["-C", f, "ls-files", "--stage", "--", h, p]),
      b = g ? await S() : "",
      w = await Promise.all(
        [h, p].map((v) => n.command("git", ["-C", f, "show", `${i.ref}:${v}`])),
      );
    if (g && b !== (await S()))
      throw new Error(
        "Git index changed while loading the table. Reload the comparison.",
      );
    if (((o = { struct: w[0], data: w[1] }), e)) {
      let v = await l("git", [
          "-C",
          f,
          "log",
          "-1",
          "--format=%h%x00%an%x00%cI",
          i.ref || "HEAD",
          "--",
          h,
          p,
        ]).catch(() => ""),
        [x, P, N] = v.split("\0");
      ((a = {
        scm: "git",
        ref: g ? "Index" : t.kind === "git" ? t.ref : i.ref,
        author: P,
        modifiedTime: N,
        relativePath: p,
      }),
        (s = g ? `${x ? x + " \xB7 " : ""}Index` : x || i.ref.slice(0, 8)));
    }
  } else {
    if (!/^(?:\d+|BASE|HEAD|COMMITTED|PREV)$/i.test(i.revision))
      throw new Error("Unsupported SVN revision.");
    if (i.peg && !/^(?:\d+|BASE|HEAD|COMMITTED|PREV)$/i.test(i.peg))
      throw new Error("Unsupported SVN peg revision.");
    (!i.peg &&
      /^[a-z][a-z\d+.-]*:\/\//i.test(i.path) &&
      /^\d+$/.test(i.revision) &&
      (i.peg = i.revision),
      /^HEAD$/i.test(i.revision) &&
        (i.revision = Wg(
          await l("svn", [
            "info",
            "--xml",
            "--non-interactive",
            "-r",
            "HEAD",
            "--",
            rd(r.data, i.peg),
          ]),
        ).revision));
    let d = [r.struct, r.data],
      f = await Promise.all(
        d.map(async (h) =>
          Wg(
            await l("svn", [
              "info",
              "--xml",
              "--non-interactive",
              "-r",
              i.revision,
              "--",
              rd(h, i.peg),
            ]),
          ),
        ),
      ),
      m = await Promise.all(
        d.map((h) =>
          n.command("svn", [
            "cat",
            "--non-interactive",
            "-r",
            i.revision,
            "--",
            rd(h, i.peg),
          ]),
        ),
      );
    if (((o = { struct: m[0], data: m[1] }), e)) {
      s = CN(f[0].changed, f[1].changed);
      let h = BigInt(f[0].changed) > BigInt(f[1].changed) ? f[0] : f[1];
      ((a = {
        scm: "svn",
        ref: t.kind === "svn" ? t.revision : i.revision,
        author: h.author,
        modifiedTime: h.modifiedTime,
        relativePath: f[1].relativePath,
      }),
        /^BASE$/i.test(i.revision) && (s += " \xB7 BASE"));
    }
  }
  let u = { struct: xN(o.struct), data: xN(o.data) };
  if (!wN(u.struct.text)) return;
  let c = { struct: u.struct.text, data: u.data.text };
  return {
    source: i,
    paths: r,
    bytes: o,
    encoding: u,
    texts: c,
    table: Xe(c).table,
    version: s,
    metadata: a,
  };
}
function Fg(t, e) {
  return Buffer.from(t).equals(Buffer.from(e));
}
async function NN(t, e = TN) {
  for (let n of ["struct", "data"])
    if (!Fg(await e.readFile(t.paths[n]), t.bytes[n]))
      throw new Error(
        `${IN.basename(t.paths[n])} changed outside the table. Reload before saving.`,
      );
}
async function MN(t, e, n = TN, r = () => {}) {
  if (t.source.kind !== "file")
    throw new Error("History tables are read-only.");
  let i = Xe(e).table;
  if (!i.writable)
    throw new Error("The table contains unsupported writable YAML nodes.");
  let o = ["struct", "data"].filter((h) => e[h] !== t.texts[h]);
  if (!o.length) return t;
  await NN(t, n);
  let s = (0, DN.randomUUID)(),
    a = { ...t.bytes },
    l = o.map(
      (h) => (
        (a[h] = PN(e[h], t.encoding[h])),
        {
          role: h,
          target: t.paths[h],
          temp: `${t.paths[h]}.yaml-table-${s}.tmp`,
          backup: `${t.paths[h]}.yaml-table-${s}.bak`,
        }
      ),
    ),
    u = `${t.paths.data}.yaml-table-${s}.json`,
    c = [],
    d = [],
    f = !1,
    m = async (h, p) => {
      (await n.writeFile(h, p, { flag: "wx" }), c.push(h));
    };
  try {
    for (let h of l)
      (await m(h.temp, a[h.role]), await m(h.backup, t.bytes[h.role]));
    (await m(u, Buffer.from(JSON.stringify({ version: 1, plans: l }, null, 2))),
      await NN(t, n));
    for (let h of l) {
      for (let p of ["struct", "data"]) {
        let g = d.some((S) => S.role === p) ? a[p] : t.bytes[p];
        if (!Fg(await n.readFile(t.paths[p]), g))
          throw new Error("A source YAML changed during save.");
      }
      (await r(), await n.rename(h.temp, h.target), d.push(h));
    }
  } catch (h) {
    let p = [];
    for (let g of [...d].reverse())
      try {
        if (!Fg(await n.readFile(g.target), a[g.role]))
          throw new Error(
            "The written file was subsequently changed externally.",
          );
        await n.rename(g.backup, g.target);
      } catch {
        p.push(g.target);
      }
    throw p.length
      ? ((f = !0),
        new Error(
          `Save failed and recovery is incomplete for ${p.join(", ")}. Recovery journal: ${u}`,
          { cause: h },
        ))
      : h;
  } finally {
    if (!f) for (let h of c) await n.unlink(h).catch(() => {});
  }
  return { ...t, texts: { ...e }, table: i, bytes: a };
}
var od = class {
  constructor(e, n = e.texts) {
    this.baseline = e;
    ((this.texts = { ...n }), (this.table = Xe(n).table));
  }
  baseline;
  texts;
  table;
  revision = 0;
  saving = !1;
  listeners = new Set();
  savePromise;
  get dirty() {
    return (
      this.texts.struct !== this.baseline.texts.struct ||
      this.texts.data !== this.baseline.texts.data
    );
  }
  get writable() {
    return this.baseline.source.kind === "file" && this.table.writable;
  }
  subscribe(e) {
    return (this.listeners.add(e), () => this.listeners.delete(e));
  }
  replace(e, n = "edit") {
    if (n === "edit" && !this.writable)
      throw new Error("This table is read-only.");
    if (e.struct === this.texts.struct && e.data === this.texts.data) return;
    let r = Xe(e).table,
      i = this.texts;
    ((this.texts = { ...e }),
      (this.table = r),
      this.revision++,
      this.emit({ kind: n, before: i, after: this.texts }));
  }
  apply(e) {
    if (!this.writable) throw new Error("This table is read-only.");
    this.replace(mo(this.texts, e));
  }
  reload(e) {
    let n = this.texts;
    ((this.baseline = e),
      (this.texts = { ...e.texts }),
      (this.table = e.table),
      this.revision++,
      this.emit({ kind: "reload", before: n, after: this.texts }));
  }
  save(e = () => {}) {
    if (this.savePromise) return this.savePromise;
    if (!this.dirty) return Promise.resolve();
    this.saving = !0;
    let n = { ...this.texts };
    return (
      (this.savePromise = (async () => {
        await e();
        let r = await MN(this.baseline, n, void 0, e);
        ((this.baseline = r),
          this.revision++,
          this.emit({ kind: "save", before: n, after: this.texts }));
      })().finally(() => {
        ((this.saving = !1), (this.savePromise = void 0));
      })),
      this.savePromise
    );
  }
  waitForSave() {
    return this.savePromise ?? Promise.resolve();
  }
  emit(e) {
    for (let n of this.listeners) n(e);
  }
};
var Rn = M(require("vscode"), 1),
  ht = M(require("node:path"), 1),
  Lg = require("node:fs");
var En = "xlsx-diff-table",
  ni = "xlsx-diff.yamlTable",
  WN = "xlsx-diff.openYamlTable",
  FN = "xlsx-diff.compareYamlTables",
  LN = "xlsx-diff.openYamlTableData",
  $N = "xlsx-diff.openYamlTableStruct";
function Pn(t) {
  try {
    if (t.scheme === "file")
      return xn(t.fsPath) ? { kind: "file", path: t.fsPath } : void 0;
    if (t.scheme === "git") {
      let e = JSON.parse(t.query);
      return e.missing || !e.path || typeof e.ref != "string" || !xn(e.path)
        ? void 0
        : { kind: "git", path: e.path, ref: e.ref };
    }
    if (t.scheme === "svn") {
      let e = JSON.parse(t.query);
      return e.action !== "SHOW" ||
        !e.fsPath ||
        e.extra?.ref === void 0 ||
        !xn(e.fsPath)
        ? void 0
        : { kind: "svn", path: e.fsPath, revision: String(e.extra.ref) };
    }
    if (t.scheme === "svn-tree") {
      let e = new URLSearchParams(t.query);
      if (e.get("source") === "empty") return;
      let n = e.get("target"),
        r = e.get("revision");
      if (!n || !r) return;
      let i = /@((?:\d+|HEAD|BASE))$/i.exec(n),
        o = i ? n.slice(0, i.index) : n;
      return xn(o)
        ? { kind: "svn", path: o, revision: r, ...(i ? { peg: i[1] } : {}) }
        : void 0;
    }
  } catch {}
}
function $g(t) {
  let e = xn(t.path);
  if (!e) throw new Error("Not a YAML table file name.");
  return { ...t, path: e.data };
}
function UN(t, e) {
  let n = xn(t.path);
  if (!n) throw new Error("Not a YAML table file name.");
  let r = n[e];
  return t.kind === "file"
    ? Rn.Uri.file(r)
    : t.kind === "git"
      ? Rn.Uri.from({
          scheme: "git",
          path: r,
          query: JSON.stringify({ path: r, ref: t.ref }),
        })
      : Rn.Uri.from({
          scheme: "svn",
          path: r,
          query: JSON.stringify({
            action: "SHOW",
            fsPath: r,
            extra: { ref: t.revision },
          }),
        });
}
function cr(t) {
  let e = $g(t);
  return (
    process.platform === "win32" &&
      !/^[a-z][a-z\d+.-]*:\/\//i.test(e.path) &&
      (e.path = e.path.toLowerCase()),
    JSON.stringify(e)
  );
}
function Ug(t, e) {
  if (/^[a-z][a-z\d+.-]*:\/\//i.test(t))
    return Rn.Uri.parse(t).path.replace(/_(struct|data)\.yaml$/, ".yaml-table");
  let n = Rn.Uri.file(t),
    r = e ?? Rn.workspace.getWorkspaceFolder(n)?.uri.fsPath;
  if (!r) {
    let o = ht.dirname(t);
    for (; ht.dirname(o) !== o;) {
      if (
        (0, Lg.existsSync)(ht.join(o, ".git")) ||
        (0, Lg.existsSync)(ht.join(o, ".svn"))
      ) {
        r = o;
        break;
      }
      o = ht.dirname(o);
    }
  }
  return (
    "/" +
    (r
      ? ht.relative(r, t)
      : ht.join(ht.basename(ht.dirname(t)), ht.basename(t))
    )
      .replace(/\\/g, "/")
      .replace(/_(struct|data)\.yaml$/, ".yaml-table")
  );
}
function sd(t) {
  let e = { ...t, right: $g(t.right), ...(t.left ? { left: $g(t.left) } : {}) },
    n = JSON.stringify(e),
    r = e.target === "left" ? e.left : e.right;
  return Rn.Uri.from({
    scheme: En,
    path: Ug(r.path),
    query: Buffer.from(n).toString("base64url"),
  });
}
function ri(t) {
  if (t.scheme !== En || t.query.length > 32768)
    throw new Error("Invalid table resource.");
  let e = JSON.parse(Buffer.from(t.query, "base64url").toString("utf8")),
    n = (r) =>
      r &&
      ["file", "git", "svn"].includes(r.kind) &&
      typeof r.path == "string" &&
      !!xn(r.path);
  if (
    e.version !== 1 ||
    !n(e.right) ||
    (e.left && !n(e.left)) ||
    !["left", "right", null].includes(e.target)
  )
    throw new Error("Invalid table descriptor.");
  if (e.target && (e.target === "left" ? e.left : e.right)?.kind !== "file")
    throw new Error("A history table cannot be a write target.");
  return e;
}
fs();
Bi();
var md = M(require("vscode"), 1);
Ue();
Zm();
Ue();
function st(t) {
  return t?.columns.filter((e) => e.key !== "$id") ?? [];
}
function ld(t, e) {
  let n = t.columns.filter((o) => o.defined),
    i = st(t).filter((o) => o.defined)[e];
  return i ? n.indexOf(i) : n.length;
}
function ad(t) {
  return t ? JSON.stringify([t.kind, t.text]) : "missing";
}
function ud(t, e) {
  return ad(t) === ad(e);
}
function ON(t, e) {
  let n = {};
  return (
    t?.rows.forEach((r, i) => {
      ["$row", ...e].forEach((o, s) => {
        let a = i + 1,
          l = s + 1,
          u = Z(a, l);
        n[u] = {
          key: u,
          rowNumber: a,
          columnNumber: l,
          address: he(a, l),
          displayValue: s === 0 ? "row" : ad(r[o]),
          formula: null,
          styleId: null,
        };
      });
    }),
    {
      name: t?.id ?? "",
      rowCount: t?.rows.length ?? 0,
      columnCount: e.length + 1,
      visibility: "visible",
      mergedRanges: [],
      cells: n,
      signature: "",
    }
  );
}
function BN(t, e) {
  return [
    ...new Set([...t.sheets.map((r) => r.id), ...e.sheets.map((r) => r.id)]),
  ].map((r) => {
    let i = t.sheets.find((d) => d.id === r),
      o = e.sheets.find((d) => d.id === r),
      s = st(i),
      a = st(o),
      l = [...new Set([...a.map((d) => d.key), ...s.map((d) => d.key)])],
      u = l.map((d) => {
        let f = s.find((h) => h.key === d) ?? null,
          m = a.find((h) => h.key === d) ?? null;
        return {
          key: d,
          left: f,
          right: m,
          changed:
            !f ||
            !m ||
            f.defined !== m.defined ||
            f.label !== m.label ||
            f.type !== m.type ||
            s.indexOf(f) !== a.indexOf(m),
        };
      }),
      c = VC(ON(i, l), ON(o, l)).map((d) => {
        let f = d.leftRowNumber === null ? null : d.leftRowNumber - 1,
          m = d.rightRowNumber === null ? null : d.rightRowNumber - 1;
        return {
          left: f,
          right: m,
          changed:
            f === null ||
            m === null ||
            l.some((h) => !ud(i?.rows[f]?.[h], o?.rows[m]?.[h])),
        };
      });
    return {
      id: r,
      columns: u,
      rows: c,
      changed: !i || !o || u.some((d) => d.changed) || c.some((d) => d.changed),
    };
  });
}
bo();
Bm();
Md();
Ue();
fh();
Ru();
var cd = () => ({ cellEdits: [], sheetEdits: [] });
function fd(t) {
  return t?.kind === "null" ? "" : (t?.text ?? "");
}
function Og(t, e, n) {
  let r = Xe(t).table;
  return {
    format: "yaml-table",
    filePath: e.fsPath,
    fileName: r.name,
    fileSize: Buffer.byteLength(t.struct + t.data),
    modifiedTime: "",
    isReadonly: n || !r.writable,
    definedNames: [],
    sheets: r.sheets.map((i) => {
      let o = st(i),
        s = {};
      return (
        i.rows.forEach((a, l) =>
          o.forEach((u, c) => {
            let d = a[u.key];
            if (!d) return;
            let f = l + 1,
              m = c + 1,
              h = Z(f, m);
            s[h] = {
              key: h,
              rowNumber: f,
              columnNumber: m,
              address: he(f, m),
              displayValue: fd(d),
              valueKind: d.kind,
              formula: null,
              styleId: null,
            };
          }),
        ),
        {
          name: i.id,
          rowCount: i.rows.length,
          columnCount: o.length,
          columnHeaders: o.map(({ key: a, label: l, type: u }) => ({
            key: a,
            label: l,
            type: u,
          })),
          visibility: "visible",
          mergedRanges: [],
          cells: s,
          signature: JSON.stringify(i),
        }
      );
    }),
  };
}
function LV(t, e) {
  if (e.commentEdits?.length)
    throw new Error("YAML tables do not store workbook comments.");
  let n = t,
    r = (a) => {
      n = mo(n, a);
    },
    i = (a) => {
      let l = Xe(n).table.sheets.find((u) => u.id === a);
      if (!l) throw new Error(`Unknown YAML sheet: ${a}`);
      return l;
    };
  for (let a of e.sheetEdits) {
    let l = i(a.sheetName);
    switch (a.type) {
      case "insertRow":
        r({
          kind: "insertRows",
          sheet: l.id,
          index: Math.min(a.rowNumber - 1, l.rows.length),
          count: a.count,
        });
        break;
      case "deleteRow":
        r({
          kind: "deleteRows",
          sheet: l.id,
          indices: Array.from(
            {
              length: Math.max(
                0,
                Math.min(a.count, l.rows.length - a.rowNumber + 1),
              ),
            },
            (u, c) => a.rowNumber - 1 + c,
          ),
        });
        break;
      case "insertColumn":
        for (let u = 0; u < a.count; u++) {
          let c = i(l.id),
            d = Pu(c.columns.map((f) => f.key));
          r({
            kind: "column",
            sheet: l.id,
            action: "insert",
            key: d,
            index: ld(c, a.columnNumber - 1 + u),
          });
        }
        break;
      case "deleteColumn":
        for (let u of st(l).slice(
          a.columnNumber - 1,
          a.columnNumber - 1 + a.count,
        ))
          r({ kind: "column", sheet: l.id, action: "delete", key: u.key });
        break;
      default:
        throw new Error("Edit YAML sheet definitions in the source file.");
    }
  }
  let o = new Map(),
    s = Xe(n).table.sheets;
  for (let a of e.cellEdits) {
    let l = s.find((f) => f.id === a.sheetName),
      u = st(l)[a.columnNumber - 1];
    if (!l || !u)
      throw new Error(
        "Insert a column before editing outside the YAML fields.",
      );
    let c = l.rows[a.rowNumber - 1]?.[u.key];
    if (fd(c) === a.value) continue;
    let d = o.get(l.id) ?? [];
    (d.push({
      row: a.rowNumber - 1,
      key: u.key,
      ...(a.value === "" ? { unset: !0 } : { input: a.value }),
    }),
      o.set(l.id, d));
  }
  for (let [a, l] of o) r({ kind: "cells", sheet: a, cells: l });
  return n;
}
var dd = class {
  constructor(e, n, r, i) {
    this.uri = e;
    this.state = n;
    this.readOnly = r;
    this.columnWidthStore = i;
    ((this.origin = { ...n.texts }),
      (this.layoutKey = xu(n.baseline.paths.data)));
  }
  uri;
  state;
  readOnly;
  columnWidthStore;
  origin;
  layoutKey;
  pending = cd();
  saved = cd();
  applying = !1;
  refreshSource;
  getStatusMessage;
  getReadUri() {
    return this.uri;
  }
  getPendingState() {
    return structuredClone(this.pending);
  }
  getSavedState() {
    return structuredClone(this.saved);
  }
  hasPendingEdits() {
    return this.state.dirty;
  }
  async loadWorkbookSnapshot() {
    let e = Og(this.origin, this.uri, this.readOnly());
    return {
      ...e,
      sheets: e.sheets.map((n) => {
        let r = this.columnWidthStore?.get(this.layoutKey, n.name);
        return r ? { ...n, columnWidths: r } : n;
      }),
    };
  }
  replacePendingState(e) {
    for (let r of e.viewEdits ?? [])
      if (
        r.freezePane !== null ||
        r.autoFilter !== void 0 ||
        r.rowHeights !== void 0 ||
        r.cellAlignments !== void 0 ||
        r.rowAlignments !== void 0 ||
        r.columnAlignments !== void 0
      )
        throw new Error(
          "YAML tables only support locally stored column widths in the shared grid.",
        );
    let n = LV(this.origin, { ...e, viewEdits: [] });
    for (let r of e.viewEdits ?? [])
      r.columnWidths !== void 0 &&
        this.columnWidthStore?.set(this.layoutKey, r.sheetName, r.columnWidths);
    this.applying = !0;
    try {
      (this.state.replace(n), (this.pending = structuredClone(e)));
    } finally {
      this.applying = !1;
    }
  }
  checkpoint(e = this.pending) {
    this.saved = structuredClone(e);
  }
  rebase() {
    ((this.origin = { ...this.state.texts }),
      (this.pending = cd()),
      (this.saved = cd()));
  }
};
Be();
function $V(t, e) {
  let n = (s) => {
      let a = j().scm,
        l = s.metadata,
        u =
          l?.ref ??
          (s.source.kind === "svn"
            ? s.source.revision
            : s.source.kind === "git"
              ? s.source.ref || "Index"
              : ""),
        c = l?.scm ?? (s.source.kind === "file" ? void 0 : s.source.kind),
        d = c
          ? at(c === "svn" ? a.svnRefLabel : a.gitRefLabel, { ref: u })
          : "",
        f = (l?.relativePath ?? Ug(s.paths.data).slice(1)).replace(
          /_(struct|data)\.yaml$/,
          ".yaml-table",
        );
      return {
        ...Og(s.texts, md.Uri.file(s.paths.data), s.source.kind !== "file"),
        filePath: f + (u ? ` (${u})` : ""),
        fileName: f.split("/").pop(),
        fileSize: s.bytes.struct.byteLength + s.bytes.data.byteLength,
        modifiedTime: l?.modifiedTime ?? "",
        detailFacts: [
          { label: a.sourceLabel, value: d || s.version || s.table.name },
          ...(s.version ? [{ label: a.commitLabel, value: s.version }] : []),
          ...(l?.author ? [{ label: a.authorLabel, value: l.author }] : []),
        ],
      };
    },
    r = n(t),
    i = n(e),
    o = BN(t.table, e.table).map((s) => {
      let a = t.table.sheets.find((c) => c.id === s.id),
        l = e.table.sheets.find((c) => c.id === s.id),
        u = [];
      return (
        s.rows.forEach((c, d) =>
          s.columns.forEach((f, m) => {
            if (
              ud(
                c.left === null ? void 0 : a?.rows[c.left]?.[f.key],
                c.right === null ? void 0 : l?.rows[c.right]?.[f.key],
              )
            )
              return;
            let h = d + 1,
              p = m + 1;
            u.push({
              key: Z(h, p),
              rowNumber: h,
              columnNumber: p,
              address: he(h, p),
              diffIndex: u.length,
            });
          }),
        ),
        {
          key: s.id,
          kind: a ? (l ? "matched" : "removed") : "added",
          leftSheet: r.sheets.find((c) => c.name === s.id) ?? null,
          rightSheet: i.sheets.find((c) => c.name === s.id) ?? null,
          leftSheetName: a?.id ?? null,
          rightSheetName: l?.id ?? null,
          rowCount: s.rows.length,
          columnCount: s.columns.length,
          alignedRows: s.rows.map((c, d) => ({
            rowNumber: d + 1,
            leftRowNumber: c.left === null ? null : c.left + 1,
            rightRowNumber: c.right === null ? null : c.right + 1,
          })),
          alignedColumns: s.columns.map((c, d) => ({
            columnNumber: d + 1,
            leftColumnNumber: c.left ? st(a).indexOf(c.left) + 1 : null,
            rightColumnNumber: c.right ? st(l).indexOf(c.right) + 1 : null,
          })),
          diffRows: s.rows.flatMap((c, d) => (c.changed ? [d + 1] : [])),
          diffCells: u,
          diffCellCount: u.length,
          columnDefinitionsChanged: s.columns.some((c) => c.changed),
          mergedRangesChanged: !1,
          freezePaneChanged: !1,
          visibilityChanged: !1,
          sheetOrderChanged: !1,
        }
      );
    });
  return {
    left: r,
    right: i,
    sheets: o,
    definedNamesChanged: !1,
    totalDiffSheets: o.filter((s) => s.diffRows.length || s.kind !== "matched")
      .length,
    totalDiffRows: o.reduce((s, a) => s + a.diffRows.length, 0),
    totalDiffCells: o.reduce((s, a) => s + a.diffCellCount, 0),
  };
}
function UV(t, e, n, r) {
  let i = e.target;
  if (!i) throw new Error("This comparison is read-only.");
  if (
    [
      ...r.edits,
      ...r.rowDeletes,
      ...r.rowInserts,
      ...r.columnDeletes,
      ...r.columnInserts,
    ].some((b) => b.side !== i)
  )
    throw new Error("Only the selected local YAML side can be edited.");
  let s = e[i === "left" ? "right" : "left"].table,
    a = new Map(),
    l = (b, w, v, x) => {
      let P = n.sheets.find((X) => X.key === b),
        N = P?.alignedRows[w - 1],
        E = P?.alignedColumns[v - 1],
        D = i === "left" ? N?.rightRowNumber : N?.leftRowNumber,
        _ = i === "left" ? E?.rightColumnNumber : E?.leftColumnNumber,
        q = s.sheets.find((X) => X.id === b),
        R = _ ? st(q)[_ - 1]?.key : void 0,
        T = D && R ? q?.rows[D - 1]?.[R] : void 0,
        U = `yaml-value-${a.size}`;
      return (
        a.set(
          U,
          fd(T) === x
            ? T
              ? { value: T }
              : { unset: !0 }
            : x === ""
              ? { unset: !0 }
              : { input: x },
        ),
        U
      );
    },
    u = (b) => Object.fromEntries(b.map((w, v) => [String(v), w])),
    c = cu(
      u(
        r.edits.map((b) => ({
          ...b,
          value: l(b.sheetKey, b.rowNumber, b.columnNumber, b.value),
        })),
      ),
      u(r.rowDeletes),
      u(
        r.rowInserts.map((b) => ({
          ...b,
          cells: b.cells.map((w) => ({
            ...w,
            value: l(b.sheetKey, b.rowNumber, w.columnNumber, w.value),
          })),
        })),
      ),
      u(r.columnDeletes),
      u(
        r.columnInserts.map((b) => ({
          ...b,
          cells: b.cells.map((w) => ({
            ...w,
            value: l(b.sheetKey, w.rowNumber, b.columnNumber, w.value),
          })),
        })),
      ),
    );
  if (!c || c.type !== "saveEdits") return t;
  let d = Ua(n, c),
    f = i === "left" ? d.leftPlan : d.rightPlan,
    m = t,
    h = (b) => {
      m = mo(m, b);
    },
    p = (b) => {
      let w = Xe(m).table.sheets.find((v) => v.id === b);
      if (!w) throw new Error(`Unknown YAML sheet: ${b}`);
      return w;
    },
    g = [...(c.columnInserts ?? [])].sort(
      (b, w) => b.alignedColumnNumber - w.alignedColumnNumber,
    );
  for (let b of f.sheetEdits) {
    let w = p(b.sheetName);
    switch (b.type) {
      case "insertRow":
        h({
          kind: "insertRows",
          sheet: w.id,
          index: b.rowNumber - 1,
          count: b.count,
        });
        break;
      case "deleteRow":
        h({
          kind: "deleteRows",
          sheet: w.id,
          indices: Array.from(
            { length: b.count },
            (v, x) => b.rowNumber - 1 + x,
          ),
        });
        break;
      case "deleteColumn":
        for (let v of st(w).slice(
          b.columnNumber - 1,
          b.columnNumber - 1 + b.count,
        ))
          h({ kind: "column", sheet: w.id, action: "delete", key: v.key });
        break;
      case "insertColumn": {
        let v = g.findIndex((N) => N.sheetKey === b.sheetKey),
          x = g.splice(v, 1)[0],
          P = st(s.sheets.find((N) => N.id === w.id))[
            (x?.sourceColumnNumber ?? 0) - 1
          ];
        if (!P)
          throw new Error(
            "The source YAML column no longer exists. Reload the comparison.",
          );
        h({
          kind: "column",
          sheet: w.id,
          action: "insert",
          key: P.key,
          column: P,
          index: ld(w, b.columnNumber - 1),
        });
        break;
      }
    }
  }
  let S = new Map();
  for (let b of f.adjustedCellEdits) {
    let w = p(b.sheetName),
      v = st(w)[b.columnNumber - 1]?.key,
      x = a.get(b.value);
    if (!v || !x) throw new Error("Invalid YAML comparison edit coordinates.");
    let P = S.get(w.id) ?? [];
    (P.push({ row: b.rowNumber - 1, key: v, ...x }), S.set(w.id, P));
  }
  for (let [b, w] of S) h({ kind: "cells", sheet: b, cells: w });
  return m;
}
var hd = class {
  constructor(e, n, r, i) {
    this.uri = e;
    this.state = n;
    this.readSources = r;
    this.readOnly = i;
    this.rebase();
  }
  uri;
  state;
  readSources;
  readOnly;
  origin;
  sources;
  model;
  pending = pr();
  swapped = !1;
  sourceRevision = 0;
  applying = !1;
  refreshSource;
  getStatusMessage;
  getSourceRevision() {
    return this.sourceRevision;
  }
  sourceUri(e) {
    return /^[a-z][a-z\d+.-]*:\/\//i.test(e) ? md.Uri.parse(e) : md.Uri.file(e);
  }
  getLeftUri() {
    return this.sourceUri(this.sources.left.paths.data);
  }
  getRightUri() {
    return this.sourceUri(this.sources.right.paths.data);
  }
  getWritableUri() {
    return this.sources.target === "left"
      ? this.getLeftUri()
      : this.getRightUri();
  }
  getEditableSide() {
    return this.sources.target;
  }
  getPendingState() {
    return structuredClone(this.pending);
  }
  hasComparisonSourceChanged() {
    let e = this.readSources(),
      n = e.target === "left" ? "right" : "left",
      r = this.sources[this.swapped ? (n === "left" ? "right" : "left") : n];
    return (
      r.texts.struct !== e[n].texts.struct || r.texts.data !== e[n].texts.data
    );
  }
  swapSides() {
    if (this.state.dirty)
      throw new Error(
        "Save or revert pending edits before swapping the comparison sides.",
      );
    ((this.swapped = !this.swapped), this.rebase());
  }
  async loadDiffModel() {
    return {
      ...this.model,
      left: {
        ...this.model.left,
        isReadonly: this.sources.target !== "left" || this.readOnly(),
      },
      right: {
        ...this.model.right,
        isReadonly: this.sources.target !== "right" || this.readOnly(),
      },
    };
  }
  replacePendingState(e) {
    if (this.readOnly())
      throw new Error(
        this.getStatusMessage?.() || "This comparison is read-only.",
      );
    let n = wt(e),
      r = UV(this.origin, this.sources, this.model, n);
    this.applying = !0;
    try {
      (this.state.replace(r), (this.pending = n));
    } finally {
      this.applying = !1;
    }
  }
  rebase() {
    (this.sourceRevision++,
      (this.origin = { ...this.state.texts }),
      (this.sources = this.readSources()));
    let e = this.sources.target ?? "right";
    ((this.sources = {
      ...this.sources,
      [e]: {
        ...this.sources[e],
        texts: this.origin,
        table: Xe(this.origin).table,
      },
    }),
      this.swapped &&
        (this.sources = {
          left: this.sources.right,
          right: this.sources.left,
          target:
            this.sources.target === null
              ? null
              : this.sources.target === "left"
                ? "right"
                : "left",
        }),
      (this.model = $V(this.sources.left, this.sources.right)),
      (this.pending = pr()));
  }
};
Ru();
_u();
var Bg = M(require("vscode"), 1);
function Vg(t) {
  if (t.scheme !== En) return;
  let e = sd(ri(t));
  return e.toString() === t.toString() ? void 0 : e;
}
async function VN(t, e) {
  let n = Vg(t.uri),
    r = () =>
      !t.disposed && !t.unavailable && !t.state.dirty && !t.state.saving;
  if (!n || !r()) return;
  let i = e
    .tabs()
    .filter(
      (o) =>
        o.input instanceof Bg.TabInputCustom &&
        o.input.viewType === ni &&
        o.input.uri.toString() === t.uri.toString(),
    );
  for (let o of i) {
    if (
      !r() ||
      o.isDirty ||
      !e.tabs().includes(o) ||
      (await e.open(n, o), !r() || o.isDirty || !e.tabs().includes(o))
    )
      continue;
    e
      .tabs()
      .some(
        (a) =>
          a.group === o.group &&
          a.input instanceof Bg.TabInputCustom &&
          a.input.viewType === ni &&
          a.input.uri.toString() === n.toString(),
      ) && (await e.close(o));
  }
}
var OV = "xlsx-diff-yaml-source";
function Xg(t, e) {
  let n = (r) => {
    let i = XN.resolve(r);
    return process.platform === "win32" ? i.toLowerCase() : i;
  };
  return n(t) === n(e);
}
var qg = class {
    constructor(e, n, r, i, o, s) {
      this.uri = e;
      this.descriptor = n;
      this.right = r;
      this.left = i;
      this.state = o;
      this.onDispose = s;
    }
    uri;
    descriptor;
    right;
    left;
    state;
    onDispose;
    panels = new Set();
    notice = "";
    unavailable = !1;
    disposables = [];
    disposed = !1;
    refreshGeneration = 0;
    refreshRequested = !1;
    refreshPromise;
    editor;
    diff;
    editorRefresh = Promise.resolve();
    dispose() {
      this.disposed ||
        ((this.disposed = !0),
        this.disposables.forEach((e) => e.dispose()),
        this.panels.clear(),
        this.onDispose());
    }
  },
  _g = class {
    constructor(e, n = AN) {
      this.context = e;
      this.loadPair = n;
      this.columnWidthStore = new Vi("yamlTable", e.workspaceState);
    }
    context;
    loadPair;
    documentEvents = new H.EventEmitter();
    onDidChangeCustomDocument = this.documentEvents.event;
    fileEvents = new H.EventEmitter();
    onDidChangeFile = this.fileEvents.event;
    documents = new Map();
    states = new Map();
    stateReferences = new Map();
    preloaded = new Map();
    inFlightSaves = new Map();
    synchronizingSaves = new Set();
    migratingDocuments = new WeakSet();
    columnWidthStore;
    dispose() {
      for (let e of this.documents.values()) e.then((n) => n.dispose());
      (this.documents.clear(),
        this.states.clear(),
        this.stateReferences.clear(),
        this.documentEvents.dispose(),
        this.fileEvents.dispose());
    }
    async migrateLegacyTabs() {
      for (let e of this.documents.values()) {
        let n,
          r = !1;
        try {
          if (
            ((n = await e),
            !n.panels.size ||
              n.disposed ||
              this.migratingDocuments.has(n) ||
              !Vg(n.uri))
          )
            continue;
          (this.migratingDocuments.add(n), (r = !0));
          let i = n;
          await VN(i, {
            tabs: () => H.window.tabGroups.all.flatMap((o) => o.tabs),
            open: async (o, s) => {
              let a = o.toString();
              this.preloaded.set(a, { right: i.right, left: i.left });
              try {
                await H.commands.executeCommand("vscode.openWith", o, ni, {
                  viewColumn: s.group.viewColumn,
                  preview: s.isPreview,
                  preserveFocus: !s.isActive,
                });
              } finally {
                this.preloaded.delete(a);
              }
            },
            close: async (o) => H.window.tabGroups.close(o, !0),
          });
        } catch (i) {
          console.warn("YAML table path migration failed", i);
        } finally {
          n && r && this.migratingDocuments.delete(n);
        }
      }
    }
    async openSources(e, n, r, i, o = () => !0) {
      let [s, a] = await Promise.all([
        this.loadPair(e, !!n),
        n ? this.loadPair(n, !0) : Promise.resolve(void 0),
      ]);
      if (!s || (n && !a) || !o()) return !1;
      let l =
          r === void 0
            ? s.source.kind === "file"
              ? "right"
              : a?.source.kind === "file"
                ? "left"
                : null
            : r,
        u = {
          version: 1,
          right: s.source,
          ...(a ? { left: a.source } : {}),
          target: l,
        },
        c = sd(u);
      this.preloaded.set(c.toString(), { left: a, right: s });
      try {
        await H.commands.executeCommand("vscode.openWith", c, ni, {
          viewColumn: i,
          preview: !1,
        });
      } finally {
        this.preloaded.delete(c.toString());
      }
      return !0;
    }
    async openCustomDocument(e, n) {
      let r = await this.getDocument(e);
      if (n.backupId) {
        let i = JSON.parse(
          Buffer.from(
            await H.workspace.fs.readFile(H.Uri.parse(n.backupId)),
          ).toString("utf8"),
        );
        if (i.version !== 1) throw new Error("Unsupported YAML table backup.");
        ((i.baseline.struct !== r.state.baseline.texts.struct ||
          i.baseline.data !== r.state.baseline.texts.data) &&
          ((r.notice =
            "Source YAML changed since backup. Save is blocked until you reload; the recovered draft is preserved."),
          (r.unavailable = !0)),
          r.state.replace(i.texts, "history"));
      }
      return r;
    }
    async getDocument(e) {
      let n = e.toString(),
        r = this.documents.get(n);
      return (
        r ||
          ((r = this.loadDocument(e).catch((i) => {
            throw (this.documents.delete(n), i);
          })),
          this.documents.set(n, r)),
        r
      );
    }
    async loadDocument(e) {
      let n = ri(e),
        r = this.preloaded.get(e.toString());
      this.preloaded.delete(e.toString());
      let i = r?.right ?? (await this.loadPair(n.right, !!n.left)),
        o = r?.left ?? (n.left ? await this.loadPair(n.left, !0) : void 0);
      if (!i || (n.left && !o))
        throw new Error(
          "The YAML file pair is incomplete or the struct has no sheets array.",
        );
      let s = n.target === "left" ? o : i,
        a = cr(s.source),
        l = s.source.kind === "file" ? this.states.get(a) : void 0;
      (l ||
        ((l = new od(s)), s.source.kind === "file" && this.states.set(a, l)),
        this.stateReferences.set(l, (this.stateReferences.get(l) ?? 0) + 1));
      let u = new qg(e, n, i, o, l, () => {
          this.documents.delete(e.toString());
          let p = (this.stateReferences.get(l) ?? 1) - 1;
          p > 0
            ? this.stateReferences.set(l, p)
            : (this.stateReferences.delete(l), this.states.delete(a));
        }),
        c = l.subscribe((p) => {
          (p.kind === "edit" &&
            this.documentEvents.fire({
              document: u,
              label: "Edit YAML table",
              undo: async () => {
                this.restoreExpected(l, p.after, p.before);
              },
              redo: async () => {
                this.restoreExpected(l, p.before, p.after);
              },
            }),
            this.fileEvents.fire([{ type: H.FileChangeType.Changed, uri: e }]),
            u.editor
              ? !u.editor.applying &&
                p.kind !== "save" &&
                (u.editor.rebase(),
                (u.editorRefresh = u.editorRefresh.then(() =>
                  Tt.synchronizeDocument(u.editor),
                )))
              : u.diff
                ? !u.diff.applying &&
                  p.kind !== "save" &&
                  (u.diff.rebase(), this.render(u))
                : this.render(u));
        });
      u.disposables.push({ dispose: c });
      let d = [],
        f,
        m = [i, ...(o ? [o] : [])].flatMap((p) =>
          p.source.kind === "file" ? [p.paths.struct, p.paths.data] : [],
        ),
        h = () => {
          (u.refreshGeneration++,
            f && clearTimeout(f),
            (f = setTimeout(() => {
              ((f = void 0), this.refreshCustomDocument(u));
            }, 250)));
        };
      return (
        Yn(
          d,
          m.map((p) => H.Uri.file(p)),
          h,
        ),
        u.disposables.push(...d, {
          dispose: () => {
            f && clearTimeout(f);
          },
        }),
        u.disposables.push(
          H.workspace.onDidSaveTextDocument((p) => {
            p.uri.scheme === "file" &&
              m.some((g) => Xg(g, p.uri.fsPath)) &&
              h();
          }),
          H.workspace.onDidChangeTextDocument((p) => {
            p.document.uri.scheme === "file" &&
              Object.values(s.paths).some((g) =>
                Xg(g, p.document.uri.fsPath),
              ) &&
              this.render(u);
          }),
        ),
        u
      );
    }
    restoreExpected(e, n, r) {
      if (e.texts.struct !== n.struct || e.texts.data !== n.data)
        throw new Error(
          "The shared table has newer edits. Undo from the view containing those edits first.",
        );
      e.replace(r, "history");
    }
    textDrafts(e) {
      let n = Object.values(e.state.baseline.paths);
      return H.workspace.textDocuments.some(
        (r) =>
          r.isDirty &&
          r.uri.scheme === "file" &&
          n.some((i) => Xg(i, r.uri.fsPath)),
      );
    }
    assertWritable(e) {
      if (!e.descriptor.target || !e.state.writable || e.unavailable)
        throw new Error(e.notice || "This comparison is read-only.");
      if (this.textDrafts(e))
        throw new Error(
          "Save or discard unsaved source YAML edits before editing the virtual table.",
        );
    }
    async resolveCustomEditor(e, n) {
      if (
        (e.panels.add(n),
        n.onDidDispose(() => e.panels.delete(n)),
        e.state.dirty)
      ) {
        let i = e.state.baseline.texts,
          o = e.state.texts;
        this.documentEvents.fire({
          document: e,
          label: "Restore YAML table draft",
          undo: async () => e.state.replace(i, "history"),
          redo: async () => e.state.replace(o, "history"),
        });
      }
      if (!e.left) {
        let i = (e.editor ??= new dd(
          e.uri,
          e.state,
          () =>
            !e.descriptor.target ||
            !e.state.writable ||
            e.unavailable ||
            this.textDrafts(e),
          this.columnWidthStore,
        ));
        ((i.refreshSource = () => this.refreshCustomDocument(e)),
          (i.getStatusMessage = () =>
            this.textDrafts(e)
              ? "Save or discard unsaved source YAML edits before editing this table."
              : e.notice || null),
          await Tt.resolveCustomEditor(this.context.extensionUri, i, n, {
            onPendingStateChanged: async (o) => {
              try {
                (this.assertWritable(e), i.replacePendingState(o));
              } catch (s) {
                throw (await Tt.synchronizeDocument(i), s);
              }
              await Tt.synchronizeDocument(i, n);
            },
            onRequestSave: async () => {
              await H.workspace.save(e.uri);
            },
            onRequestRevert: async () => {
              await H.commands.executeCommand("workbench.action.files.revert");
            },
          }),
          this.migrateLegacyTabs());
        return;
      }
      let r = (e.diff ??= new hd(
        e.uri,
        e.state,
        () => ({ left: e.left, right: e.right, target: e.descriptor.target }),
        () =>
          !e.descriptor.target ||
          !e.state.writable ||
          e.unavailable ||
          this.textDrafts(e),
      ));
      ((r.refreshSource = () => this.revertCustomDocument(e)),
        (r.getStatusMessage = () =>
          this.textDrafts(e)
            ? "Save or discard unsaved source YAML edits before editing this table."
            : e.notice || null),
        await Et.resolveCustomEditor(this.context.extensionUri, r, n, {
          onPendingStateChanged: async (i) => {
            try {
              (this.assertWritable(e), r.replacePendingState(i));
            } catch (o) {
              throw (await Et.synchronizeDocument(r), o);
            }
            await Et.synchronizeDocument(r, n);
          },
          onRequestSave: async () => {
            await H.workspace.save(e.uri);
          },
        }),
        this.migrateLegacyTabs());
    }
    async render(e) {
      if (!(e.disposed || !e.panels.size)) {
        if (e.diff) {
          if (e.diff.applying || e.state.saving) return;
          await Et.refreshDocument(e.diff, { silent: !0 });
          return;
        }
        if (e.editor) {
          if (e.editor.applying || e.state.saving) return;
          (await e.editorRefresh,
            await Tt.refreshDocument(e.editor, { silent: !0 }));
          return;
        }
      }
    }
    async saveCustomDocument(e) {
      if (
        (this.assertWritable(e), this.synchronizingSaves.has(e.uri.toString()))
      ) {
        if (e.state.dirty) throw new Error("New edits remain unsaved.");
        return;
      }
      if (!e.state.dirty) return;
      let n = this.inFlightSaves.get(e.state);
      n ||
        ((n = (async () => {
          let r = await Promise.all(this.documents.values()),
            i = r.flatMap((a) =>
              a.state === e.state && !a.disposed && a.editor ? [a.editor] : [],
            );
          await Promise.all(i.map((a) => Tt.beginDocumentSave(a)));
          let o = i.map((a) => a.getPendingState()),
            s = r.flatMap((a) =>
              a.state === e.state && !a.disposed && a.diff ? [a.diff] : [],
            );
          try {
            (e.diff && (await Et.prepareDocumentSave(e.diff)),
              await e.state.save(() => this.assertWritable(e)));
            for (let a of r)
              a.state === e.state &&
                (a.descriptor.target === "left"
                  ? (a.left = e.state.baseline)
                  : (a.right = e.state.baseline));
            (await Promise.all(
              s.map(async (a) => {
                (a.rebase(), await Et.commitDocumentSave(a));
              }),
            ),
              await Promise.all(
                i.map(async (a, l) => {
                  (a.checkpoint(o[l]), await Tt.commitDocumentSave(a));
                }),
              ));
          } catch (a) {
            throw (
              await Promise.all(s.map((l) => Et.failDocumentSave(l))),
              await Promise.all(i.map((l) => Tt.failDocumentSave(l))),
              a
            );
          }
        })()),
        this.inFlightSaves.set(e.state, n));
      try {
        await n;
      } finally {
        (this.inFlightSaves.delete(e.state),
          e.editor || (await this.render(e)));
      }
      if (!e.state.dirty)
        for (let r of this.documents.values()) {
          let i = await r;
          if (i !== e && i.state === e.state && !i.disposed) {
            this.synchronizingSaves.add(i.uri.toString());
            try {
              await H.workspace.save(i.uri);
            } finally {
              this.synchronizingSaves.delete(i.uri.toString());
            }
          }
        }
    }
    async saveCustomDocumentAs() {
      throw new Error(
        "Save the table to its source YAML pair. Save As is not supported for virtual tables.",
      );
    }
    async revertCustomDocument(e) {
      await e.state.waitForSave().catch(() => {});
      let n = e.state.revision,
        r = await this.loadPair(e.state.baseline.source, !!e.left);
      if (!r) throw new Error("The source YAML pair is no longer available.");
      if (e.disposed || e.state.revision !== n || e.state.saving)
        throw new Error(
          "The table changed while reloading. Review it and retry.",
        );
      (e.state.reload(r),
        (e.unavailable = !1),
        (e.notice = ""),
        await this.refreshCustomDocument(e));
    }
    async backupCustomDocument(e, n) {
      let r = {
        version: 1,
        texts: e.state.texts,
        baseline: e.state.baseline.texts,
      };
      return (
        await H.workspace.fs.writeFile(
          n.destination,
          Buffer.from(JSON.stringify(r)),
        ),
        {
          id: n.destination.toString(),
          delete: async () => {
            await H.workspace.fs.delete(n.destination);
          },
        }
      );
    }
    refreshCustomDocument(e) {
      return e.disposed
        ? Promise.resolve()
        : (e.refreshGeneration++,
          (e.refreshRequested = !0),
          (e.refreshPromise ??= this.runRefreshes(e).finally(async () => {
            ((e.refreshPromise = void 0),
              e.refreshRequested &&
                !e.disposed &&
                (await this.refreshCustomDocument(e)));
          })),
          e.refreshPromise);
    }
    async runRefreshes(e) {
      for (; e.refreshRequested && !e.disposed;) {
        if (
          ((e.refreshRequested = !1),
          await e.state.waitForSave().catch(() => {}),
          e.disposed)
        )
          return;
        let n = e.refreshGeneration,
          r = e.state.revision,
          i = () =>
            e.disposed
              ? !0
              : n !== e.refreshGeneration ||
                  r !== e.state.revision ||
                  e.state.saving
                ? ((e.refreshRequested = !0), !0)
                : !1;
        try {
          let o = async (c) => {
              if (c.source.kind !== "file") return c;
              let d = await this.loadPair(c.source, !!e.left);
              if (!d)
                throw new Error("The source YAML pair is no longer available.");
              return d;
            },
            [s, a] = await Promise.all([
              o(e.right),
              e.left ? o(e.left) : Promise.resolve(void 0),
            ]);
          if (i()) continue;
          let l = e.descriptor.target === "left" ? a : s,
            u = ["struct", "data"].some(
              (c) => !Buffer.from(l.bytes[c]).equals(e.state.baseline.bytes[c]),
            );
          ((e.right = s),
            (e.left = a),
            (u || e.diff?.hasComparisonSourceChanged()) && e.state.dirty
              ? ((e.notice =
                  "Source YAML changed outside this table. Reload before saving; the draft is preserved."),
                (e.unavailable = !0))
              : ((e.notice = ""),
                (e.unavailable = !1),
                u && e.state.reload(l)));
        } catch (o) {
          if (i()) continue;
          ((e.notice = o instanceof Error ? o.message : String(o)),
            (e.unavailable = !0));
        }
        (e.diff && !e.state.dirty && e.diff.rebase(), await this.render(e));
      }
    }
    watch() {
      return new H.Disposable(() => {});
    }
    async provideTextDocumentContent(e) {
      let n = JSON.parse(e.query);
      if (
        !["left", "right"].includes(n.side) ||
        !["struct", "data"].includes(n.role)
      )
        throw new Error("Invalid YAML source resource.");
      let i = (await this.getDocument(H.Uri.parse(n.table)))[n.side];
      if (!i) throw new Error("Missing YAML comparison side.");
      return i.texts[n.role];
    }
    async stat(e) {
      let n = await this.getDocument(e);
      return {
        type: H.FileType.File,
        ctime: 0,
        mtime: n.state.revision + 1,
        size: Buffer.byteLength(JSON.stringify(n.state.texts)),
        ...(!n.descriptor.target || !n.state.writable
          ? { permissions: H.FilePermission.Readonly }
          : {}),
      };
    }
    async readFile(e) {
      let n = await this.getDocument(e);
      return Buffer.from(
        JSON.stringify({
          version: 1,
          revision: n.state.revision,
          texts: n.state.texts,
        }),
      );
    }
    async writeFile(e, n) {
      let r = await this.getDocument(e);
      this.assertWritable(r);
      let i = JSON.parse(Buffer.from(n).toString("utf8"));
      if (
        i.version !== 1 ||
        i.revision !== r.state.revision ||
        typeof i.texts?.struct != "string" ||
        typeof i.texts.data != "string"
      )
        throw new Error("Invalid or stale virtual table snapshot.");
      (r.state.replace(i.texts), await this.saveCustomDocument(r));
    }
    readDirectory() {
      return [];
    }
    createDirectory() {
      throw H.FileSystemError.NoPermissions(
        "Virtual table directories are managed by the extension.",
      );
    }
    delete() {
      throw H.FileSystemError.NoPermissions("Delete source files explicitly.");
    }
    rename() {
      throw H.FileSystemError.NoPermissions("Rename source files explicitly.");
    }
  };
function qN(t) {
  let e = new _g(t);
  return (
    t.subscriptions.push(
      e,
      H.workspace.registerTextDocumentContentProvider(OV, e),
      H.workspace.registerFileSystemProvider(En, e, { isCaseSensitive: !0 }),
      H.window.registerCustomEditorProvider(ni, e, {
        supportsMultipleEditorsPerDocument: !0,
        webviewOptions: { retainContextWhenHidden: !0 },
      }),
    ),
    e
  );
}
var gd = M(require("vscode"), 1);
var _N = "xlsx-diff.yamlTableEntry",
  pd = class {
    constructor(e, n, r) {
      this.tables = e;
      this.enabled = n;
      this.report = r;
    }
    tables;
    enabled;
    report;
    openCustomDocument(e) {
      return { uri: e, dispose() {} };
    }
    async resolveCustomEditor(e, n, r) {
      let i = !1,
        o = n.onDidDispose(() => {
          i = !0;
        }),
        s = () => !i && !r.isCancellationRequested;
      try {
        let a = Pn(e.uri),
          l = () =>
            a?.kind === "file" &&
            gd.workspace.textDocuments.some((u) => {
              let c = u.isDirty ? Pn(u.uri) : void 0;
              return c?.kind === "file" && cr(c) === cr(a);
            });
        if (this.enabled() && a && !l())
          try {
            if (
              await this.tables.openSources(
                a,
                void 0,
                void 0,
                n.viewColumn,
                () => s() && this.enabled() && !l(),
              )
            ) {
              s() && n.dispose();
              return;
            }
          } catch (u) {
            this.report(
              `Kept YAML text: ${u instanceof Error ? u.message : String(u)}`,
            );
          }
        s() &&
          (await gd.commands.executeCommand(
            "vscode.openWith",
            e.uri,
            "default",
            { viewColumn: n.viewColumn, preview: !1 },
          ),
          s() && n.dispose());
      } finally {
        o.dispose();
      }
    }
  };
function wa(t) {
  if (t instanceof ie.Uri) return t;
  if (Array.isArray(t)) return t.map(wa).find(Boolean);
  if (t && typeof t == "object" && "resourceUri" in t) return wa(t.resourceUri);
}
function zg() {
  let t = ie.window.tabGroups.activeTabGroup.activeTab?.input;
  return t instanceof ie.TabInputText || t instanceof ie.TabInputCustom
    ? t.uri
    : t instanceof ie.TabInputTextDiff
      ? t.modified
      : ie.window.activeTextEditor?.document.uri;
}
function Kg(t) {
  if (t) return t.scheme === En ? ri(t).right : Pn(t);
}
function BV(t) {
  if (t) {
    if (t.scheme === En) {
      let e = ri(t);
      return e.target === "left" ? e.left : e.right;
    }
    return Pn(t);
  }
}
function zN(t) {
  let e = qN(t),
    n = ie.window.createOutputChannel("YAML Table");
  t.subscriptions.push(n);
  let r = () =>
    ie.workspace.getConfiguration("xlsx-diff").get("yamlTables.enabled", !0);
  t.subscriptions.push(
    ie.window.registerCustomEditorProvider(
      _N,
      new pd(e, r, (d) => n.appendLine(d)),
    ),
  );
  let i = (d) =>
      ie.window.showErrorMessage(d instanceof Error ? d.message : String(d)),
    o = async (d, f) => {
      (s.add(`${d.toString()}\0${f.toString()}`),
        await ie.commands.executeCommand("vscode.diff", d, f));
    },
    s = new Set();
  t.subscriptions.push(
    ie.commands.registerCommand(WN, async (d) => {
      let f = wa(d) ?? zg();
      if (f)
        try {
          let m = Kg(f);
          if (r() && m && (await e.openSources(m))) return;
          await ie.commands.executeCommand("vscode.openWith", f, "default");
        } catch (m) {
          (await ie.commands.executeCommand("vscode.openWith", f, "default"),
            i(m));
        }
    }),
  );
  let a = async (d, f) => {
    let m = wa(f) ?? zg(),
      h = BV(m);
    if (h)
      try {
        await ie.commands.executeCommand(
          "vscode.openWith",
          UN(h, d),
          "default",
        );
      } catch (p) {
        i(p);
      }
  };
  (t.subscriptions.push(
    ie.commands.registerCommand(LN, (d) => a("data", d)),
    ie.commands.registerCommand($N, (d) => a("struct", d)),
  ),
    t.subscriptions.push(
      ie.commands.registerCommand(FN, async (d, f) => {
        let m = Array.isArray(f) ? f.filter((S) => S instanceof ie.Uri) : [],
          h = async () =>
            (
              await ie.window.showOpenDialog({
                canSelectMany: !1,
                filters: { "YAML tables": ["yaml"] },
                title: "Compare YAML tables",
              })
            )?.[0],
          p = m[0] ?? wa(d) ?? zg() ?? (await h());
        if (!p) return;
        let g = m[1] ?? (await h());
        if (g)
          try {
            let S = Kg(p),
              b = Kg(g);
            if (r() && S && b && (await e.openSources(b, S))) return;
            await o(p, g);
          } catch (S) {
            (await o(p, g), i(S));
          }
      }),
    ));
  let l = new WeakMap(),
    u = new Map(),
    c = async (d) => {
      if (!r() || !(d.input instanceof ie.TabInputTextDiff) || d.isDirty)
        return;
      let { original: f, modified: m } = d.input,
        h = `${f.toString()}\0${m.toString()}`;
      if (s.has(h) || l.get(d) === h) return;
      let p = Pn(f),
        g = Pn(m);
      if (!p || !g) return;
      l.set(d, h);
      let S = `${cr(p)}\0${cr(g)}`,
        b = u.get(S);
      b || ((b = e.openSources(g, p, void 0, d.group.viewColumn)), u.set(S, b));
      try {
        (await b) &&
          ie.window.tabGroups.all.some((w) => w.tabs.includes(d)) &&
          !d.isDirty &&
          (await ie.window.tabGroups.close(d, !0));
      } catch (w) {
        n.appendLine(
          `Kept YAML diff: ${w instanceof Error ? w.message : String(w)}`,
        );
      } finally {
        u.delete(S);
      }
    };
  t.subscriptions.push(
    ie.window.tabGroups.onDidChangeTabs((d) => {
      e.migrateLegacyTabs();
      for (let f of [...d.opened, ...d.changed]) c(f);
    }),
  );
  for (let d of ie.window.tabGroups.all) for (let f of d.tabs) c(f);
}
function VV(t) {
  (tu(t.extensionMode === bd.ExtensionMode.Development),
    zN(t),
    t.subscriptions.push(
      AE(t),
      NE(t),
      PE(t.extensionUri),
      DE(t.extensionUri),
      bd.workspace.onDidChangeConfiguration((e) => {
        let n = sb(e),
          r = rb(e);
        if (!n && !r) return;
        let i = [
          Promise.resolve()
            .then(() => (Bi(), gu))
            .then(({ XlsxDiffPanel: o }) => o.refreshAll()),
        ];
        (n &&
          (i.push(
            Promise.resolve()
              .then(() => ($h(), zR))
              .then(({ XlsxMergePanel: o }) => o.refreshAll()),
          ),
          i.push(
            Promise.resolve()
              .then(() => (_u(), Ah))
              .then(({ XlsxEditorPanel: o }) => o.refreshAll()),
          )),
          Promise.all(i));
      }),
      EE(t.extensionUri),
    ));
}
function XV() {}
0 && (module.exports = { activate, deactivate });
