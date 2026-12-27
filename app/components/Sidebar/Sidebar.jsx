// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar() {
    return (
        <aside className = {styles.sidebar}>
            <div className = {styles["sidebar-header"]} />
            <div className = {styles["sidebar-content"]} />
            <div className = {styles["sidebar-footer"]} />
        </aside>
    )
}
