// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { SettingsButton } from "../Buttons/Buttons.jsx"
import { SidebarExpandIcon, SidebarIcon } from "../Icons/AppIcons.jsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../config/appInfo.js"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const APP_NAME = APP_INFO.name
const LOGO_SRC = `${import.meta.env.BASE_URL}logo.svg`

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar({ children, width, collapsed, resizing, onToggle, onOpenSettings }) {
    const sidebarClass = [
        styles.sidebar,
        collapsed && styles["sidebar--collapsed"],
        resizing && styles["sidebar--resizing"]
    ]
        .filter(Boolean)
        .join(" ")

    return (
        <aside className = {sidebarClass} style = {{ width }}>
            {/* Sidebar header */}
            <header className = {styles["sidebar-header"]}>
                <span className = {styles["sidebar-title"]} aria-hidden = {collapsed}>{APP_NAME}</span>

                <button
                    type = "button"
                    className = {styles["sidebar-button"]}
                    aria-label = {collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-expanded = {!collapsed}
                    onClick = {onToggle}
                >
                    {collapsed ? (
                        <>
                            <img className = {styles["sidebar-logo"]} src = {LOGO_SRC} alt = "" />
                            <span className = {styles["sidebar-expand-icon"]}>
                                <SidebarExpandIcon />
                            </span>
                        </>
                    ) : (
                        <SidebarIcon />
                    )}
                </button>
            </header>

            <div className = {styles["sidebar-divider"]} aria-hidden = "true" />

            {/* Sidebar content */}
            <div className = {styles["sidebar-content"]}>{children}</div>

            {/* Sidebar footer */}
            <div className = {styles["sidebar-divider"]} aria-hidden = "true" />
            
            <footer className = {styles["sidebar-footer"]}>
                <SettingsButton onClick = {onOpenSettings} />
            </footer>
        </aside>
    )
}
