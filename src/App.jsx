// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useState } from "react"
import { invoke } from "@tauri-apps/api/core"

// LAYOUTS -----------------------------------------------------------------------------------------------------------------------------------------|
import AppShell from "./layouts/AppShell/AppShell.jsx"
import ChatLayout from "./layouts/ChatLayout/ChatLayout.jsx"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import SplashScreen from "./components/SplashScreen/SplashScreen.jsx"
import Onboarding from "./components/Onboarding/Onboarding.jsx"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    const [splashDone, setSplashDone] = useState(false)
    const [onboardingDone, setOnboardingDone] = useState(null)

    // Check onboarding status immediately (in parallel with splash screen).
    useEffect(() => {
        let cancelled = false

        async function checkStatus() {
            try {
                const done = await invoke("check_onboarding_status")
                if (!cancelled) {
                    setOnboardingDone(!!done)
                }
            } catch (err) {
                if (!cancelled) {
                    setOnboardingDone(false)
                }
            }
        }

        checkStatus()

        return () => {
            cancelled = true
        }
    }, [])

    // Show splash until it finishes AND onboarding status is known.
    const ready = splashDone && onboardingDone !== null

    let content
    if (!ready) {
        content = <SplashScreen onComplete = {() => setSplashDone(true)} />
    } else if (!onboardingDone) {
        content = <Onboarding onComplete = {() => setOnboardingDone(true)} />
    } else {
        content = <ChatLayout />
    }

    return (
        <AppShell>
            {content}
        </AppShell>
    )
}
