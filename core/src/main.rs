// WINDOWS SUBSYSTEM -------------------------------------------------------------------------------------------------------------------------------|
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
use tauri::Manager;

// ENTRY POINT -------------------------------------------------------------------------------------------------------------------------------------|
fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let name = app.package_info().name.clone();

            if let Some(window) = app.get_webview_window("main") {
                window.set_title(&name)?;
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Failed to run the application");
}
