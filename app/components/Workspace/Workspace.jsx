// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Workspace.module.css"

// COMPONENT ---------------------------------------------------------------------------------------------------------------------------------------|
export default function Workspace({ children }) {
    return (
        <section className = {styles.workspace}>
            {children}
        </section>
    )
}
