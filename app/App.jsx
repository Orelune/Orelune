// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useEffect, useRef, useState } from "react"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Titlebar from "./components/Titlebar/Titlebar.jsx"
import ChatLayout from "./layouts/ChatLayout/ChatLayout.jsx"
import SplashScreen from "./components/SplashScreen/SplashScreen.jsx"
import SettingsPanel from "./components/SettingsPanel/SettingsPanel.jsx"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    const [showSplash, setShowSplash] = useState(true)
    const [showSettings, setShowSettings] = useState(false)
    const openerRef = useRef(null)

    const hideSplash = useCallback(() => setShowSplash(false), [])
    const closeSettings = useCallback(() => setShowSettings(false), [])

    const openSettings = () => {
        openerRef.current = document.activeElement
        setShowSettings(true)
    }

    useEffect(() => {
        if (!showSettings) {
            openerRef.current?.focus()
        }
    }, [showSettings])

    return (
        <>
            <div className = "app-shell" inert = {showSplash}>
                <Titlebar />

                <main className = "app-content" inert = {showSettings}>
                    <ChatLayout onOpenSettings = {openSettings} />
                </main>

                {showSettings && <SettingsPanel onClose = {closeSettings} />}
            </div>

            {showSplash && <SplashScreen onComplete = {hideSplash} />}
        </>
    )
}
