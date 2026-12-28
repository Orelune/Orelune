// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./AppLayout.module.css"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import useSidebar from "../../hooks/useSidebar.js"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Sidebar from "../../components/Sidebar/Sidebar.jsx"
import Workspace from "../../components/Workspace/Workspace.jsx"

// LAYOUT ------------------------------------------------------------------------------------------------------------------------------------------|
export default function AppLayout({ sidebar, children, onOpenSettings }) {
    const { collapsed, resizing, width, toggleSidebar, handleProps } = useSidebar()

    const layoutClass = resizing
        ? `${styles["app-layout"]} ${styles["app-layout--resizing"]}`
        : styles["app-layout"]

    const handleClass = [
        styles["resize-handle"],
        resizing && styles["resize-handle--active"],
        collapsed && styles["resize-handle--hidden"]
    ]
        .filter(Boolean)
        .join(" ")

    return (
        <div className = {layoutClass}>
            <Sidebar
                width = {width}
                collapsed = {collapsed}
                resizing = {resizing}
                onToggle = {toggleSidebar}
                onOpenSettings = {onOpenSettings}
            >
                {sidebar}
            </Sidebar>

            <div
                className = {handleClass}
                role = "separator"
                aria-orientation = "vertical"
                aria-label = "Resize sidebar"
                tabIndex = {0}
                {...handleProps}
            />

            <Workspace>{children}</Workspace>
        </div>
    )
}
