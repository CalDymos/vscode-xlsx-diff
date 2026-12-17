import { spawnSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(
  readFileSync(resolve(root, "package.json"), "utf8"),
);
const code = [
  manifest.main,
  "dist/defined-names-diff.cjs",
  "dist/workers/diff-load-worker.cjs",
  "dist/workers/diff-session-worker.cjs",
  "media/editor-panel.js",
  "media/diff-panel.js",
  "media/merge-panel.js",
  "scripts/xlsx-difftool.mjs",
  "scripts/xlsx-svn-diffwrap.mjs",
  "scripts/lib/open-compare-uri.mjs",
];
const assets = [
  manifest.icon,
  "media/editor-panel.css",
  "media/diff-panel.css",
  "media/merge-panel.css",
  "media/codicons/codicon.css",
  "media/codicons/codicon.ttf",
  "package.nls.json",
  "package.nls.zh-cn.json",
  "LICENSE.txt",
  "THIRD_PARTY_NOTICES.md",
];
for (const file of [...code, ...assets]) {
  if (!file || !existsSync(resolve(root, file))) {
    console.error("Missing required file:", file);
    process.exit(1);
  }
}
for (const file of code) {
  const result = spawnSync(process.execPath, ["--check", resolve(root, file)], {
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log("Syntax and required files OK.");
