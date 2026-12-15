// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Sidebar from "../../components/Sidebar/Sidebar.jsx"
import StatusBar from "../../components/StatusBar/StatusBar.jsx"
import Workspace from "../../components/Workspace/Workspace.jsx"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./ChatLayout.module.css"

// CHAT LAYOUT -------------------------------------------------------------------------------------------------------------------------------------|
export default function ChatLayout() {
    return (
        <div className = {styles.layout}>
            <div className = {styles.workbench}>
                <Sidebar
                    className = {styles.sidebar}
                    ariaLabel = "Chat sidebar"
                />
                <Workspace ariaLabel = "Chat workspace" />
            </div>
            <StatusBar ariaLabel = "Chat status bar" />
        </div>
    )
}
