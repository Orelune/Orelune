// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useState } from "react"
import { isTauri } from "@tauri-apps/api/core"
import { getCurrentWindow } from "@tauri-apps/api/window"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Titlebar.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { CloseIcon, MaximizeIcon, MinimizeIcon, RestoreIcon } from "../Icons/AppIcons.jsx"

// ASSETS ------------------------------------------------------------------------------------------------------------------------------------------|
const LOGO_SRC = `${import.meta.env.BASE_URL}logo.svg`

// PLATFORM ----------------------------------------------------------------------------------------------------------------------------------------|
const IS_DESKTOP = isTauri()

// COMPONENT ---------------------------------------------------------------------------------------------------------------------------------------|
export default function Titlebar() {
    const [maximized, setMaximized] = useState(false)
    const buttonClass = styles["titlebar-button"]

    useEffect(() => {
        if (!isTauri()) {
            return
        }

        const appWindow = getCurrentWindow()
        const sync = () => appWindow.isMaximized().then(setMaximized)

        sync()
        const unlisten = appWindow.onResized(sync)

        return () => {
            unlisten.then((stop) => stop())
        }
    }, [])

    if (!IS_DESKTOP) {
        return null
    }

    return (
        <header className = {styles.titlebar} data-tauri-drag-region>
            <img className = {styles["titlebar-logo"]} src = {LOGO_SRC} alt = "" />

            <div className = {styles["titlebar-controls"]}>
                <button
                    type = "button"
                    className = {buttonClass}
                    aria-label = "Minimize"
                    onClick = {() => getCurrentWindow().minimize()}
                >
                    <MinimizeIcon />
                </button>

                <button
                    type = "button"
                    className = {buttonClass}
                    aria-label = {maximized ? "Restore" : "Maximize"}
                    onClick = {() => getCurrentWindow().toggleMaximize()}
                >
                    {maximized ? <RestoreIcon /> : <MaximizeIcon />}
                </button>

                <button
                    type = "button"
                    className = {`${buttonClass} ${styles["titlebar-button--close"]}`}
                    aria-label = "Close"
                    onClick = {() => getCurrentWindow().close()}
                >
                    <CloseIcon />
                </button>
            </div>
        </header>
    )
}
