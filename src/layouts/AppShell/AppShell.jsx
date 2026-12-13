// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import TitleBar from "../../components/TitleBar/TitleBar.jsx"

// LIB ---------------------------------------------------------------------------------------------------------------------------------------------|
import { isDesktop } from "../../lib/platform.js"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./AppShell.module.css"

// APPLICATION SHELL -------------------------------------------------------------------------------------------------------------------------------|
export default function AppShell({ children }) {
    return (
        <div className = {styles.shell}>
            {isDesktop && <TitleBar />}
            <main className = {styles.content}>{children}</main>
        </div>
    )
}
