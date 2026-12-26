// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useState } from "react"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import SplashScreen from "./components/SplashScreen/SplashScreen.jsx"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    const [showSplash, setShowSplash] = useState(true)
    const hideSplash = useCallback(() => setShowSplash(false), [])

    return (
        <>
            <main className = "app-shell" inert = {showSplash}>
                {/* app layout */}
            </main>

            {showSplash && <SplashScreen onComplete = {hideSplash} />}
        </>
    )
}
