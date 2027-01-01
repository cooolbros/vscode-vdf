use wasm_bindgen::prelude::wasm_bindgen;

mod bsp;
mod entities;
mod pakfile;

pub use bsp::BSP;
pub use entities::Entities;
pub use pakfile::Pakfile;

#[wasm_bindgen(start, private)]
fn start() {
    console_error_panic_hook::set_once();
}
