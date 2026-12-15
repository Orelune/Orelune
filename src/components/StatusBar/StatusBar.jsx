// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./StatusBar.module.css"

// STATUS BAR --------------------------------------------------------------------------------------------------------------------------------------|
export default function StatusBar({
    left,
    center,
    right,
    ariaLabel = "Status bar",
    className = ""
}) {
    const classes = [styles.statusBar, className].filter(Boolean).join(" ")

    return (
        <footer className = {classes} aria-label = {ariaLabel}>
            <div className = {styles.left}>{left}</div>
            <div className = {styles.center}>{center}</div>
            <div className = {styles.right}>{right}</div>
        </footer>
    )
}
