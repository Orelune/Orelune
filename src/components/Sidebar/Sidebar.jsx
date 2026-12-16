// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { SidebarCollapseIcon, SidebarExpandIcon } from "../Icons/ActionIcons.jsx"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar({
    title,
    logoSrc,
    header,
    footer,
    children,
    showHeader = true,
    showFooter = false,
    width,
    collapsed = false,
    resizing = false,
    onToggleCollapse,
    ariaLabel = "Sidebar",
    className = ""
}) {
    const classes = [styles.sidebar, className].filter(Boolean).join(" ")
    const resolvedWidth = typeof width === "number" ? `${width}px` : width
    const inlineStyle = resolvedWidth ? { "--sidebar-width": resolvedWidth } : undefined
    const hasDefaultHeader = Boolean(title || onToggleCollapse)
    const toggleLabel = collapsed ? "Expand sidebar" : "Collapse sidebar"

    return (
        <aside
            className = {classes}
            style = {inlineStyle}
            data-collapsed = {collapsed || undefined}
            data-resizing = {resizing || undefined}
            aria-label = {ariaLabel}
        >
            {(showHeader || header || hasDefaultHeader) && (
                <div className = {styles.header}>
                    {header ?? (hasDefaultHeader && (
                        <>
                            {title && (
                                <span
                                    className = {styles.title}
                                    aria-hidden = {collapsed || undefined}
                                >
                                    {title}
                                </span>
                            )}
                            {onToggleCollapse && (
                                <button
                                    type = "button"
                                    className = {styles.toggleButton}
                                    onClick = {onToggleCollapse}
                                    aria-label = {toggleLabel}
                                    aria-expanded = {!collapsed}
                                >
                                    {logoSrc && (
                                        <img
                                            className = {styles.toggleLogo}
                                            src = {logoSrc}
                                            alt = ""
                                            draggable = {false}
                                        />
                                    )}
                                    <span className = {styles.toggleIcon}>
                                        {collapsed ? <SidebarExpandIcon size = {20} /> : <SidebarCollapseIcon size = {20} />}
                                    </span>
                                </button>
                            )}
                        </>
                    ))}
                </div>
            )}

            <div className = {styles.body} aria-hidden = {collapsed || undefined}>
                {children}
            </div>

            {(showFooter || footer) && (
                <div className = {styles.footer} aria-hidden = {collapsed || undefined}>
                    {footer}
                </div>
            )}
        </aside>
    )
}
