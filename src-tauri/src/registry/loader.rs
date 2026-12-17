// MODEL REGISTRY LOADER ---------------------------------------------------------------------------------------------------------------------------|
// Loads per-provider model registry YAML files. Each provider ships with its own registry (e.g. gemini-models.yaml).
// The registry is manually maintained and lists every model with its tier (paid / free / freemium)
// so the frontend can render the model selection dropdown and the backend can apply fallback ordering.

use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

// MODEL ENTRY -------------------------------------------------------------------------------------------------------------------------------------|
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ModelEntry {
    pub name: String,
    pub model_id: String,
    pub family: String,
    pub status: String,
    pub description: String,
    pub tier: String,
}

// REGISTRY LOADER ---------------------------------------------------------------------------------------------------------------------------------|
pub struct RegistryLoader {
    registry_path: PathBuf,
}

impl RegistryLoader {
    /// Create a new loader pointing at a registry YAML file.
    pub fn new(path: PathBuf) -> Self {
        Self { registry_path: path }
    }

    /// Load all models from the registry file.
    pub fn load_models(&self) -> Result<Vec<ModelEntry>, String> {
        let content = fs::read_to_string(&self.registry_path)
            .map_err(|e| format!("failed to read registry: {e}"))?;

        let yaml: serde_yaml::Value = serde_yaml::from_str(&content)
            .map_err(|e| format!("failed to parse registry YAML: {e}"))?;

        let mut models = Vec::new();

        let root = yaml
            .as_mapping()
            .ok_or("registry root is not a mapping")?;

        // Skip metadata keys; iterate over family keys.
        for (_family_key, family_value) in root {
            let family_map = match family_value.as_mapping() {
                Some(m) => m,
                None => continue,
            };

            for (_model_key, model_value) in family_map {
                let model_map = match model_value.as_mapping() {
                    Some(m) => m,
                    None => continue,
                };

                let name = model_map.get("name").and_then(|v| v.as_str()).unwrap_or("");
                let model_id = model_map.get("model_id").and_then(|v| v.as_str()).unwrap_or("");
                let family = model_map.get("family").and_then(|v| v.as_str()).unwrap_or("");
                let status = model_map.get("status").and_then(|v| v.as_str()).unwrap_or("");
                let description = model_map.get("description").and_then(|v| v.as_str()).unwrap_or("");
                let tier = model_map.get("tier").and_then(|v| v.as_str()).unwrap_or("paid");

                if !model_id.is_empty() {
                    models.push(ModelEntry {
                        name: name.to_string(),
                        model_id: model_id.to_string(),
                        family: family.to_string(),
                        status: status.to_string(),
                        description: description.to_string(),
                        tier: tier.to_string(),
                    });
                }
            }
        }

        Ok(models)
    }

    /// Returns models filtered by tier, ordered free -> freemium -> paid.
    pub fn load_models_ordered(&self) -> Result<Vec<ModelEntry>, String> {
        let mut models = self.load_models()?;

        let tier_order = |tier: &str| match tier {
            "free" => 0,
            "freemium" => 1,
            "paid" => 2,
            _ => 3,
        };

        models.sort_by(|a, b| tier_order(&a.tier).cmp(&tier_order(&b.tier)));

        Ok(models)
    }
}
