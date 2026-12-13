// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import { useMaximized } from "../../hooks/useMaximized.js"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_NAME } from "../../config/app.js"

// LIB ---------------------------------------------------------------------------------------------------------------------------------------------|
import { closeWindow, minimizeWindow, toggleMaximizeWindow } from "../../lib/window.js"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { CloseIcon, MaximizeIcon, MinimizeIcon, RestoreIcon } from "../Icons/WindowIcons.jsx"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./TitleBar.module.css"

// TITLE BAR ---------------------------------------------------------------------------------------------------------------------------------------|
export default function TitleBar({ children }) {
    const maximized = useMaximized()
    const maximizeLabel = maximized ? "Restore" : "Maximize"

    return (
        <header className = {styles.titleBar}>
            {/* Brand area */} 
            <div className = {styles.brand} data-tauri-drag-region>
                <img className = {styles.logo} src = "/favicon.svg" alt = "" draggable = {false} />
                <span className = {styles.title}>{APP_NAME}</span>
            </div>

            {/* Center slot (draggable) */}
            <div className = {styles.center} data-tauri-drag-region>
                {children && <div className = {styles.centerContent}>{children}</div>}
            </div>

            {/* Windows Control */}
            <div className = {styles.controls}>
                {/* Minimize button */}
                <button
                    type = "button"
                    className = {styles.control}
                    onClick = {minimizeWindow}
                    title = "Minimize"
                    aria-label = "Minimize"
                >
                    <MinimizeIcon />
                </button>

                {/* Maximize / restore Button */}
                <button
                    type = "button"
                    className = {styles.control}
                    onClick = {toggleMaximizeWindow}
                    title = {maximizeLabel}
                    aria-label = {maximizeLabel}
                >
                    {maximized ? <RestoreIcon /> : <MaximizeIcon />}
                </button>

                {/* Close button */}
                <button
                    type = "button"
                    className = {`${styles.control} ${styles.close}`}
                    onClick = {closeWindow}
                    title = "Close"
                    aria-label = "Close"
                >
                    <CloseIcon />
                </button>
            </div>
        </header>
    )
}
