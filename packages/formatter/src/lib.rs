use hudpack::formatter::{hudanimations, vdf};
use tsify::Ts;
use wasm_bindgen::{JsError, prelude::wasm_bindgen};

#[wasm_bindgen]
extern "C" {
    #[wasm_bindgen(js_namespace = console)]
    fn log(s: &str);
}

macro_rules! console_log {
    ($($t:tt)*) => (log(&format_args!($($t)*).to_string()))
}

#[wasm_bindgen(js_name = "VDFFormat")]
pub fn vdf_format(text: String, parse_config: Ts<vdf::ParseConfig>, format_config: Ts<vdf::FormatConfig>) -> Result<String, JsError> {
    let parse_config = parse_config.to_rust()?;
    let format_config = format_config.to_rust()?;
    console_log!("{:#?}", format_config);
    Ok(vdf::format(text, parse_config, format_config)?)
}

#[wasm_bindgen(js_name = "HUDAnimationsFormat")]
pub fn hudanimations_format(text: String, format_config: Ts<hudanimations::FormatConfig>) -> Result<String, JsError> {
    let format_config = format_config.to_rust()?;
    console_log!("{:#?}", format_config);
    Ok(hudanimations::format(text, format_config)?)
}
