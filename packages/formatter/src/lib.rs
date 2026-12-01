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
pub fn vdf_format(text: String, config: Ts<vdf::Config>) -> Result<String, JsError> {
    let config = config.to_rust()?;
    console_log!("{:#?}", config);
    Ok(vdf::format(text, config)?)
}

#[wasm_bindgen(js_name = "HUDAnimationsFormat")]
pub fn hudanimations_format(text: String, config: Ts<hudanimations::Config>) -> Result<String, JsError> {
    let config = config.to_rust()?;
    console_log!("{:#?}", config);
    Ok(hudanimations::format(text, config)?)
}
