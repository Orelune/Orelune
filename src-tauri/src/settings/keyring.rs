// KEYRING STORAGE ---------------------------------------------------------------------------------------------------------------------------------|
// API keys are stored desktop-side using the system keychain.
// The frontend never reads the key back; it can only send it to Rust for storage.

use keyring::Entry;

// SERVICE NAME ------------------------------------------------------------------------------------------------------------------------------------|
const SERVICE_NAME: &str = "com.krexilor.orelune";
const KEY_NAME: &str = "api_key";

// STORE API KEY -----------------------------------------------------------------------------------------------------------------------------------|
pub fn store_api_key(api_key: &str) -> Result<(), String> {
    let entry = Entry::new(SERVICE_NAME, KEY_NAME)
        .map_err(|e| format!("failed to create keyring entry: {e}"))?;
    entry
        .set_password(api_key)
        .map_err(|e| format!("failed to store API key: {e}"))
}
