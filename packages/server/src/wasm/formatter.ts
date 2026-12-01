import init from "formatter"

// @ts-ignore
import formatter_bg_bytes from "formatter/formatter_bg.wasm" with { type: "bytes" }

let FormatterWASM: import("formatter").InitOutput | undefined

export async function initFormatter() {
	FormatterWASM ??= await init({ module_or_path: formatter_bg_bytes })
}
