// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// COMPONENT ---------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar({ children, width }) {
    return (
        <aside className = {styles.sidebar} style = {{ width }}>
            {children}
        </aside>
    )
}
