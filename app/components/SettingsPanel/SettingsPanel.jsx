// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useRef } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SettingsPanel.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { PanelCloseIcon } from "../Icons/AppIcons.jsx"

// SETTINGS PANEL ----------------------------------------------------------------------------------------------------------------------------------|
export default function SettingsPanel({ onClose }) {
    const closeRef = useRef(null)

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose()
            }
        }

        closeRef.current.focus()
        window.addEventListener("keydown", handleKeyDown)

        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [onClose])

    const handlePointerDown = (event) => {
        if (event.target === event.currentTarget) {
            onClose()
        }
    }

    return (
        <div className = {styles.overlay} onPointerDown = {handlePointerDown}>
            <section className = {styles.panel} role = "dialog" aria-modal = "true" aria-labelledby = "settings-title">
                <aside className = {styles["panel-sidebar"]}>
                    <h2 id = "settings-title" className = {styles["panel-title"]}>Settings</h2>

                    <nav aria-label = "Settings categories" />
                </aside>

                <div className = {styles["panel-content"]} />

                <button
                    ref = {closeRef}
                    type = "button"
                    className = {styles["panel-close"]}
                    aria-label = "Close settings"
                    onClick = {onClose}
                >
                    <PanelCloseIcon />
                </button>
            </section>
        </div>
    )
}
