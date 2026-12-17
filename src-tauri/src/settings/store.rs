// LOCAL CONFIG STORE ------------------------------------------------------------------------------------------------------------------------------|
// Non-sensitive settings (user name, provider, default model, onboarding flag) are
// stored in a local JSON config file. These values are editable through the settings UI
// and are not secret. The API key is handled separately in keyring.rs.

use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

// STORE FILE --------------------------------------------------------------------------------------------------------------------------------------|
const STORE_FILE_NAME: &str = "settings.json";

// SETTINGS DATA -----------------------------------------------------------------------------------------------------------------------------------|
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppSettings {
    pub user_name: Option<String>,
    pub provider: Option<String>,
    pub default_model: Option<String>,
    pub onboarding_complete: bool,
}

// SETTINGS MANAGER --------------------------------------------------------------------------------------------------------------------------------|
pub struct SettingsStore {
    path: PathBuf,
}

impl SettingsStore {
    /// Create a new settings store pointing at the given config directory.
    pub fn new(config_dir: PathBuf) -> Self {
        Self {
            path: config_dir.join(STORE_FILE_NAME),
        }
    }

    /// Load all settings from disk. Returns defaults if the file does not exist yet.
    pub fn load(&self) -> AppSettings {
        if let Ok(content) = fs::read_to_string(&self.path) {
            if let Ok(settings) = serde_json::from_str::<AppSettings>(&content) {
                return settings;
            }
        }
        AppSettings {
            user_name: None,
            provider: None,
            default_model: None,
            onboarding_complete: false,
        }
    }

    /// Save the entire settings struct to disk.
    pub fn save(&self, settings: &AppSettings) -> Result<(), String> {
        let content = serde_json::to_string_pretty(settings)
            .map_err(|e| format!("failed to serialize settings: {e}"))?;
        fs::write(&self.path, content).map_err(|e| format!("failed to write settings: {e}"))
    }

    /// Save the user name.
    pub fn save_user_name(&self, name: &str) -> Result<(), String> {
        let mut settings = self.load();
        settings.user_name = Some(name.to_string());
        self.save(&settings)
    }

    /// Save the provider ID.
    pub fn save_provider(&self, provider: &str) -> Result<(), String> {
        let mut settings = self.load();
        settings.provider = Some(provider.to_string());
        self.save(&settings)
    }

    /// Save the default model ID.
    pub fn save_default_model(&self, model: &str) -> Result<(), String> {
        let mut settings = self.load();
        settings.default_model = Some(model.to_string());
        self.save(&settings)
    }

    /// Mark onboarding as complete.
    pub fn mark_onboarding_complete(&self) -> Result<(), String> {
        let mut settings = self.load();
        settings.onboarding_complete = true;
        self.save(&settings)
    }

    /// Check if onboarding is complete.
    pub fn is_onboarding_complete(&self) -> bool {
        self.load().onboarding_complete
    }
}
