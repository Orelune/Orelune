// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useState } from "react"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_NAME } from "../../config/app.js"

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
    const [collapsed, setCollapsed] = useState(false)
    const { resizing, workbenchRef, workbenchStyle, separatorProps } = useSidebarResize({ disabled: collapsed })

    return (
        <div className = {styles.layout}>
            <div ref = {workbenchRef} style = {workbenchStyle} className = {styles.workbench}>
                <Sidebar
                    title = {APP_NAME}
                    logoSrc = "/logo.svg"
                    collapsed = {collapsed}
                    resizing = {resizing}
                    onToggleCollapse = {() => setCollapsed((prev) => !prev)}
                    ariaLabel = "Chat sidebar"
                />
                <div className = {styles.resizeHandle} {...separatorProps} />
                <Workspace ariaLabel = "Chat workspace" />
            </div>
            <StatusBar ariaLabel = "Chat status bar" />
        </div>
    )
}
