// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { SidebarCollapseIcon, SidebarExpandIcon } from "../Icons/ActionIcons.jsx"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar({
    title,
    logoSrc,
    children,
    collapsed = false,
    resizing = false,
    onToggleCollapse,
    ariaLabel = "Sidebar",
    className = ""
}) {
    const classes = [styles.sidebar, className].filter(Boolean).join(" ")
    const toggleLabel = collapsed ? "Expand sidebar" : "Collapse sidebar"

    return (
        <aside
            className = {classes}
            data-collapsed = {collapsed || undefined}
            data-resizing = {resizing || undefined}
            aria-label = {ariaLabel}
        >
            <div className = {styles.header}>
                <span className = {styles.title} aria-hidden = {collapsed || undefined}>
                    {title}
                </span>
                <button
                    type = "button"
                    className = {styles.toggleButton}
                    onClick = {onToggleCollapse}
                    aria-label = {toggleLabel}
                    aria-expanded = {!collapsed}
                >
                    {logoSrc && (
                        <img className = {styles.toggleLogo} src = {logoSrc} alt = "" draggable = {false} />
                    )}
                    <span className = {styles.toggleIcon}>
                        {collapsed ? <SidebarExpandIcon size = {20} /> : <SidebarCollapseIcon size = {20} />}
                    </span>
                </button>
            </div>

            <div className = {styles.body} inert = {collapsed}>
                {children}
            </div>
        </aside>
    )
}
