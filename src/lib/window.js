// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { getCurrentWindow } from "@tauri-apps/api/window"

// WINDOW CONTROLS ---------------------------------------------------------------------------------------------------------------------------------|
export function minimizeWindow() {
    return getCurrentWindow().minimize()
}

export function toggleMaximizeWindow() {
    return getCurrentWindow().toggleMaximize()
}

export function closeWindow() {
    return getCurrentWindow().close()
}

// Reports the current state once, then again on every resize. Returns the unlisten function.
export async function watchMaximized(onChange) {
    const appWindow = getCurrentWindow()
    const sync = async () => onChange(await appWindow.isMaximized())

    await sync()
    return appWindow.onResized(sync)
}
