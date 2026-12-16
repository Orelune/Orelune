// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Workspace.module.css"

// WORKSPACE ---------------------------------------------------------------------------------------------------------------------------------------|
export default function Workspace({ header, footer, children, ariaLabel = "Workspace", className = "" }) {
    const classes = [styles.workspace, className].filter(Boolean).join(" ")

    return (
        <section className = {classes} aria-label = {ariaLabel}>
            <header className = {styles.header}>{header}</header>
            <div className = {styles.body}>{children}</div>
            {footer && <div className = {styles.footer}>{footer}</div>}
        </section>
    )
}
