import init from "bsp"
import vscode from "vscode"
import { readFile } from "./readFile"

// @ts-ignore
import bsp_bg_url from "bsp/pkg/bsp_bg.wasm?url"

let BSPWASM: Promise<import("bsp").InitOutput> | undefined

export async function initBSP(context: vscode.ExtensionContext) {
	await (BSPWASM ??= init({ module_or_path: readFile(context, bsp_bg_url) }))
}
