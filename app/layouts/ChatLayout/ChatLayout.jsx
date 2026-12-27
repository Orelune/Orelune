// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./ChatLayout.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Sidebar from "../../components/Sidebar/Sidebar.jsx"
import Workspace from "../../components/Workspace/Workspace.jsx"

// CHAT LAYOUT -------------------------------------------------------------------------------------------------------------------------------------|
export default function ChatLayout() {
    return (
        <main className = {styles["chat-layout"]}>
            <Sidebar />
            <Workspace />
        </main>
    )
}
