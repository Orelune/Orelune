// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Sidebar from "../../components/Sidebar/Sidebar.jsx"
import StatusBar from "../../components/StatusBar/StatusBar.jsx"
import Workspace from "../../components/Workspace/Workspace.jsx"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import { useSidebarResize } from "../../hooks/useSidebarResize.js"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./ChatLayout.module.css"

// CHAT LAYOUT -------------------------------------------------------------------------------------------------------------------------------------|
export default function ChatLayout() {
    const { width, workbenchRef, separatorProps } = useSidebarResize()

    return (
        <div className = {styles.layout}>
            <div ref = {workbenchRef} className = {styles.workbench}>
                <Sidebar
                    className = {styles.sidebar}
                    width = {width}
                    ariaLabel = "Chat sidebar"
                />
                <div className = {styles.resizeHandle} {...separatorProps} />
                <Workspace ariaLabel = "Chat workspace" />
            </div>
            <StatusBar ariaLabel = "Chat status bar" />
        </div>
    )
}
