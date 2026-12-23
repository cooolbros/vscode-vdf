import init from "formatter"

// @ts-ignore
import formatter_bg_bytes from "formatter/formatter_bg.wasm" with { type: "bytes" }

let FormatterWASM: Promise<import("formatter").InitOutput> | undefined

export async function initFormatter() {
	await (FormatterWASM ??= init({ module_or_path: formatter_bg_bytes }))
}
