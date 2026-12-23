import vscode from "vscode"
import init from "vtf-png"
import { readFile } from "./readFile"

// @ts-ignore
import vtf_png_bg_url from "vtf-png/pkg/vtf_png_bg.wasm?url"

let VTFPNGWASM: Promise<import("vtf-png").InitOutput> | undefined

export async function initVTFPNG(context: vscode.ExtensionContext) {
	await (VTFPNGWASM ??= init({ module_or_path: readFile(context, vtf_png_bg_url) }))
}
