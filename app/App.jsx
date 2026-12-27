// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useState } from "react"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Titlebar from "./components/Titlebar/Titlebar.jsx"
import ChatLayout from "./layouts/ChatLayout/ChatLayout.jsx"
import SplashScreen from "./components/SplashScreen/SplashScreen.jsx"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    const [showSplash, setShowSplash] = useState(true)
    const hideSplash = useCallback(() => setShowSplash(false), [])

    return (
        <>
            <div className = "app-shell" inert = {showSplash}>
                <Titlebar />

                <main className = "app-content">
                    <ChatLayout />
                </main>
            </div>

            {showSplash && <SplashScreen onComplete = {hideSplash} />}
        </>
    )
}
