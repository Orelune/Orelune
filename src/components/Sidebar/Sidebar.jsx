// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar({
    header,
    footer,
    children,
    showHeader = true,
    showFooter = false,
    width,
    ariaLabel = "Sidebar",
    className = ""
}) {
    const classes = [styles.sidebar, className].filter(Boolean).join(" ")
    const resolvedWidth = typeof width === "number" ? `${width}px` : width
    const inlineStyle = resolvedWidth ? { "--sidebar-width": resolvedWidth } : undefined

    return (
        <aside className = {classes} style = {inlineStyle} aria-label = {ariaLabel}>
            {(showHeader || header) && <div className = {styles.header}>{header}</div>}
            <div className = {styles.body}>{children}</div>
            {(showFooter || footer) && <div className = {styles.footer}>{footer}</div>}
        </aside>
    )
}
