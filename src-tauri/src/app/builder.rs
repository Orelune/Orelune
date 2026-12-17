// IMPORTS -----------------------------------------------------------------------------------------------------------------------------------------|
use std::path::PathBuf;

use tauri::{Builder, State};

// STATE -------------------------------------------------------------------------------------------------------------------------------------------|
pub struct AppState {
    pub settings: crate::settings::SettingsStore,
    pub registry: crate::registry::RegistryLoader,
}

// TAURI COMMANDS ----------------------------------------------------------------------------------------------------------------------------------|
/// Returns whether onboarding has been completed.
#[tauri::command]
fn check_onboarding_status(state: State<'_, AppState>) -> bool {
    state.settings.is_onboarding_complete()
}

/// Saves the user's name to local config.
#[tauri::command]
fn save_user_info(state: State<'_, AppState>, name: String) -> Result<(), String> {
    state.settings.save_user_name(&name)
}

/// Saves the provider ID and API key. The API key goes to the keyring (desktop-only);
/// the provider ID goes to local config.
#[tauri::command]
fn save_provider_and_key(
    state: State<'_, AppState>,
    provider: String,
    api_key: String,
) -> Result<(), String> {
    state.settings.save_provider(&provider)?;

    crate::settings::store_api_key(&api_key)?;

    Ok(())
}

/// Saves the default model ID to local config.
#[tauri::command]
fn save_default_model(state: State<'_, AppState>, model: String) -> Result<(), String> {
    state.settings.save_default_model(&model)
}

/// Marks onboarding as complete.
#[tauri::command]
fn mark_onboarding_complete(state: State<'_, AppState>) -> Result<(), String> {
    state.settings.mark_onboarding_complete()
}

/// Returns the list of models for the configured provider from the registry YAML.
#[tauri::command]
fn get_models_for_provider(state: State<'_, AppState>) -> Result<Vec<String>, String> {
    let models = state.registry.load_models_ordered()?;
    Ok(models
        .into_iter()
        .map(|m| m.model_id)
        .collect())
}

// APPLICATION BUILDER -----------------------------------------------------------------------------------------------------------------------------|
pub fn run() {
    let config_dir = dirs::config_dir()
        .unwrap_or_else(|| PathBuf::from("."))
        .join("Orelune");

    // Ensure the config directory exists (for settings.json).
    let _ = std::fs::create_dir_all(&config_dir);

    // Registry YAML is shipped with the app; resolve relative to cwd (dev) or install dir.
    let registry_path = std::env::current_dir()
        .unwrap_or_default()
        .join("registries")
        .join("gemini-models.yaml");

    Builder::default()
        .manage(AppState {
            settings: crate::settings::SettingsStore::new(config_dir.clone()),
            registry: crate::registry::RegistryLoader::new(registry_path),
        })
        .invoke_handler(tauri::generate_handler![
            check_onboarding_status,
            save_user_info,
            save_provider_and_key,
            save_default_model,
            mark_onboarding_complete,
            get_models_for_provider,
        ])
        .run(tauri::generate_context!())
        .expect("failed to start Orelune");
}
