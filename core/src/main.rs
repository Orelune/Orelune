// WINDOWS SUBSYSTEM -------------------------------------------------------------------------------------------------------------------------------|
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

// ENTRY POINT -------------------------------------------------------------------------------------------------------------------------------------|
fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("Failed to run Orelune");
}
