// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useState } from "react"
import { invoke } from "@tauri-apps/api/core"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { BrandMark, Wordmark } from "../Brand/Brand.jsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_NAME } from "../../config/app.js"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Onboarding.module.css"

// STEP LABELS ------------------------------------------------------------------------------------------------------------------------------------|
const STEP_USER_INFO = 1
const STEP_PROVIDER_KEY = 2
const STEP_MODEL_SELECT = 3

// PROVIDERS --------------------------------------------------------------------------------------------------------------------------------------|
// Single provider for now (Gemini). Additional providers can be added later.
const PROVIDERS = [
    { id: "google", name: "Google Gemini" }
]

// ONBOARDING -------------------------------------------------------------------------------------------------------------------------------------|
export default function Onboarding({ onComplete }) {
    const [step, setStep] = useState(STEP_USER_INFO)
    const [userName, setUserName] = useState("")
    const [provider, setProvider] = useState("")
    const [apiKey, setApiKey] = useState("")
    const [defaultModel, setDefaultModel] = useState("")
    const [models, setModels] = useState([])
    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    // Load models for the selected provider when provider changes.
    useEffect(() => {
        if (provider) {
            loadModels(provider)
        }
    }, [provider])

    // LOAD MODELS --------------------------------------------------------------------------------------------------------------------------------|
    async function loadModels(selectedProvider) {
        try {
            setError("")
            const modelList = await invoke("get_models_for_provider", { provider: selectedProvider })
            setModels(Array.isArray(modelList) ? modelList : [])
        } catch (err) {
            setError("Failed to load models. Please try again.")
        }
    }

    // SAVE USER INFO -----------------------------------------------------------------------------------------------------------------------------|
    async function saveUserInfo() {
        if (!userName.trim()) {
            setError("Please enter your name.")
            return
        }
        try {
            setError("")
            await invoke("save_user_info", { name: userName.trim() })
            setStep(STEP_PROVIDER_KEY)
        } catch (err) {
            setError("Failed to save user info. Please try again.")
        }
    }

    // SAVE PROVIDER AND KEY ----------------------------------------------------------------------------------------------------------------------|
    async function saveProviderAndKey() {
        if (!provider) {
            setError("Please select a provider.")
            return
        }
        if (!apiKey) {
            setError("Please enter your API key.")
            return
        }
        try {
            setError("")
            await invoke("save_provider_and_key", { provider, api_key: apiKey })
            setStep(STEP_MODEL_SELECT)
        } catch (err) {
            setError("Failed to save provider and API key. Please try again.")
        }
    }

    // SAVE DEFAULT MODEL -------------------------------------------------------------------------------------------------------------------------|
    async function saveDefaultModelAndComplete() {
        if (!defaultModel) {
            setError("Please select a default model.")
            return
        }
        try {
            setError("")
            setSubmitting(true)
            await invoke("save_default_model", { model: defaultModel })
            await invoke("mark_onboarding_complete")
            setSubmitting(false)
            onComplete?.()
        } catch (err) {
            setSubmitting(false)
            setError("Failed to complete onboarding. Please try again.")
        }
    }

    return (
        <section className = {styles.onboarding} aria-label = "Onboarding">
            <div className = {styles.stage}>
                <div className = {styles.brand}>
                    <BrandMark size = {148} animated = {false} />
                    <Wordmark animated = {false} />
                </div>

                <div className = {styles.card}>
                    <h2 className = {styles.cardTitle}>
                        {step === STEP_USER_INFO ? "Welcome to Orelune" :
                         step === STEP_PROVIDER_KEY ? "Connect your model provider" :
                         "Choose your default model"}
                    </h2>

                    {/* STEP INDICATOR ----------------------------------------------------------------------------------------------------------- */}
                    <div className = {styles.steps}>
                        <div className = {`${styles.step} ${step >= STEP_USER_INFO ? styles.done : ""}`}>
                            1
                        </div>
                        <div className = {`${styles.step} ${step >= STEP_PROVIDER_KEY ? styles.done : ""}`}>
                            2
                        </div>
                        <div className = {`${styles.step} ${step >= STEP_MODEL_SELECT ? styles.done : ""}`}>
                            3
                        </div>
                    </div>

                    {/* ERROR -------------------------------------------------------------------------------------------------------------------- */}
                    {error && (
                        <div className = {styles.error}>{error}</div>
                    )}

                    {/* STEP 1: USER INFO ------------------------------------------------------------------------------------------------------ */}
                    {step === STEP_USER_INFO && (
                        <div className = {styles.stepContent}>
                            <p className = {styles.stepDescription}>
                                Let's get to know you. What should we call you?
                            </p>
                            <div className = {styles.field}>
                                <label className = {styles.label}>Name</label>
                                <input
                                    type = "text"
                                    className = {styles.input}
                                    value = {userName}
                                    onChange = {(e) => setUserName(e.target.value)}
                                    placeholder = "Your name"
                                    autoFocus
                                />
                            </div>
                            <button
                                type = "button"
                                className = {styles.button}
                                onClick = {saveUserInfo}
                                disabled = {!userName.trim() || submitting}
                            >
                                Continue
                            </button>
                        </div>
                    )}

                    {/* STEP 2: PROVIDER + API KEY --------------------------------------------------------------------------------------------- */}
                    {step === STEP_PROVIDER_KEY && (
                        <div className = {styles.stepContent}>
                            <p className = {styles.stepDescription}>
                                Select your model provider and enter your API key. The key is stored securely on your desktop.
                            </p>

                            <div className = {styles.field}>
                                <label className = {styles.label}>Provider</label>
                                <select
                                    className = {styles.select}
                                    value = {provider}
                                    onChange = {(e) => setProvider(e.target.value)}
                                >
                                    <option value = "">Select a provider</option>
                                    {PROVIDERS.map((p) => (
                                        <option key = {p.id} value = {p.id}>{p.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className = {styles.field}>
                                <label className = {styles.label}>API Key</label>
                                <input
                                    type = "password"
                                    className = {styles.input}
                                    value = {apiKey}
                                    onChange = {(e) => setApiKey(e.target.value)}
                                    placeholder = "••••••••••••••••"
                                    disabled = {!provider || undefined}
                                />
                                <span className = {styles.hint}>
                                    Key field is locked until a provider is selected.
                                </span>
                            </div>

                            <div className = {styles.buttonRow}>
                                <button
                                    type = "button"
                                    className = {styles.buttonBack}
                                    onClick = {() => setStep(STEP_USER_INFO)}
                                >
                                    Back
                                </button>
                                <button
                                    type = "button"
                                    className = {styles.button}
                                    onClick = {saveProviderAndKey}
                                    disabled = {!provider || !apiKey || submitting || undefined}
                                >
                                    Continue
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: DEFAULT MODEL -------------------------------------------------------------------------------------------------- */}
                    {step === STEP_MODEL_SELECT && (
                        <div className = {styles.stepContent}>
                            <p className = {styles.stepDescription}>
                                Choose your default model. Free and freemium models are prioritized.
                            </p>

                            <div className = {styles.field}>
                                <label className = {styles.label}>Default Model</label>
                                <select
                                    className = {styles.select}
                                    value = {defaultModel}
                                    onChange = {(e) => setDefaultModel(e.target.value)}
                                    disabled = {models.length === 0}
                                >
                                    <option value = "">Select a model</option>
                                    {models.map((m) => (
                                        <option key = {m} value = {m}>{m}</option>
                                    ))}
                                </select>
                                {models.length === 0 && (
                                    <span className = {styles.hint}>Loading models...</span>
                                )}
                            </div>

                            <div className = {styles.buttonRow}>
                                <button
                                    type = "button"
                                    className = {styles.buttonBack}
                                    onClick = {() => setStep(STEP_PROVIDER_KEY)}
                                >
                                    Back
                                </button>
                                <button
                                    type = "button"
                                    className = {styles.button}
                                    onClick = {saveDefaultModelAndComplete}
                                    disabled = {!defaultModel || submitting || models.length === 0 || undefined}
                                >
                                    {submitting ? "Finishing..." : "Complete Onboarding"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}