// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useState, useCallback, useRef } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SettingsPanel.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { PanelCloseIcon } from "../Icons/AppIcons.jsx"

// SETTINGS PANEL ----------------------------------------------------------------------------------------------------------------------------------|
export default function SettingsPanel({ onClose }) {
    const closeRef = useRef(null)
    const [closing, setClosing] = useState(false)
    const close = useCallback(() => setClosing(true), [])

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                close()
            }
        }

        closeRef.current.focus()
        window.addEventListener("keydown", handleKeyDown)

        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [close])

    const handlePointerDown = (event) => {
        if (event.target === event.currentTarget) {
            close()
        }
    }

    return (
        <div
            className = {closing ? `${styles.overlay} ${styles["overlay--closing"]}` : styles.overlay}
            onPointerDown = {handlePointerDown}
            onAnimationEnd = {(event) => {
                if (closing && event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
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
                    onClick = {close}
                >
                    <PanelCloseIcon />
                </button>
            </section>
        </div>
    )
}
