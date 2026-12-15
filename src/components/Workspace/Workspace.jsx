// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Workspace.module.css"

// WORKSPACE ---------------------------------------------------------------------------------------------------------------------------------------|
export default function Workspace({
    header,
    footer,
    children,
    showHeader = true,
    showFooter = false,
    ariaLabel = "Workspace",
    className = ""
}) {
    const classes = [styles.workspace, className].filter(Boolean).join(" ")

    return (
        <section className = {classes} aria-label = {ariaLabel}>
            {(showHeader || header) && <header className = {styles.header}>{header}</header>}
            <div className = {styles.body}>{children}</div>
            {(showFooter || footer) && <div className = {styles.footer}>{footer}</div>}
        </section>
    )
}
