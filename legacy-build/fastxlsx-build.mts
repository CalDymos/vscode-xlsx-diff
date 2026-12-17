import * as path from "node:path";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { BuildOptions } from "esbuild";
import {
    createFastxlsxWindowAlignmentPlugin,
    fastxlsxWindowAlignmentPlugin,
} from "./fastxlsx-window-alignment.mts";
import { fastxlsxStructuralWritePlugin } from "./fastxlsx-structural-write.mts";

// Use a compiled source checkout for local integration without installing it or
// recording a machine-specific sibling path in the dependency manifest.
export async function fastxlsxBuildOptions(): Promise<Pick<BuildOptions, "alias" | "plugins">> {
    const localRoot = process.env.FASTXLSX_LOCAL_ROOT;
    const entry = localRoot
        ? path.join(path.resolve(localRoot), "dist/src/index.js")
        : fileURLToPath(import.meta.resolve("fastxlsx"));
    const root = localRoot ? path.resolve(localRoot) : path.resolve(path.dirname(entry), "../..");
    const manifest = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
    if (manifest.name !== "fastxlsx") {
        throw new Error("The selected dependency must be a fastxlsx package or source checkout.");
    }
    if (!localRoot && manifest.version === "1.7.1") {
        return { plugins: [fastxlsxWindowAlignmentPlugin, fastxlsxStructuralWritePlugin] };
    }
    const nativeWriter = await readFile(path.join(root, "dist/src/sheet.js"), "utf8");
    if (!nativeWriter.includes("function rewriteStructuralRows(")) {
        throw new Error("The selected FastXLSX build lacks the reviewed native structural writer.");
    }
    console.log(`[fastxlsx] Bundling ${localRoot ? "local source" : "installed native"} build: ${root}`);
    return {
        alias: localRoot ? { fastxlsx: entry } : undefined,
        plugins: [createFastxlsxWindowAlignmentPlugin(root)],
    };
}
