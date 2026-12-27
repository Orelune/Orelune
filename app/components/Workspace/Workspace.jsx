// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Workspace.module.css"

// WORKSPACE ---------------------------------------------------------------------------------------------------------------------------------------|
export default function Workspace({ children }) {
    return (
        <section className = {styles.workspace}>
            {children}
        </section>
    )
}
