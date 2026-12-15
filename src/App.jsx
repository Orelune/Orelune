// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useState } from "react"

// LAYOUTS -----------------------------------------------------------------------------------------------------------------------------------------|
import AppShell from "./layouts/AppShell/AppShell.jsx"
import ChatLayout from "./layouts/ChatLayout/ChatLayout.jsx"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import SplashScreen from "./components/SplashScreen/SplashScreen.jsx"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    const [splashDone, setSplashDone] = useState(false)

    return (
        <AppShell>
            {!splashDone ? (
                <SplashScreen onComplete = {() => setSplashDone(true)} />
            ) : (
                <ChatLayout />
            )}
        </AppShell>
    )
}
