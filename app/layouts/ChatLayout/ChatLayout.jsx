// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./ChatLayout.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Sidebar from "../../components/Sidebar/Sidebar.jsx"
import Workspace from "../../components/Workspace/Workspace.jsx"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const DEFAULT_SIDEBAR_WIDTH = 260
const COLLAPSED_SIDEBAR_WIDTH = 56
const MIN_SIDEBAR_WIDTH = 180
const MAX_SIDEBAR_WIDTH = 440
const WIDTH_STORAGE_KEY = "orelune.sidebar-width"
const COLLAPSED_STORAGE_KEY = "orelune.sidebar-collapsed"

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function getMaxWidth() {
    return Math.min(MAX_SIDEBAR_WIDTH, Math.round(window.innerWidth * 0.45))
}

function clampWidth(width, maxWidth) {
    return Math.round(Math.min(Math.max(width, MIN_SIDEBAR_WIDTH), maxWidth))
}

function loadWidth() {
    return Number(localStorage.getItem(WIDTH_STORAGE_KEY)) || DEFAULT_SIDEBAR_WIDTH
}

function loadCollapsed() {
    return localStorage.getItem(COLLAPSED_STORAGE_KEY) === "true"
}

// LAYOUT ------------------------------------------------------------------------------------------------------------------------------------------|
export default function ChatLayout({ sidebar, children, onOpenSettings }) {
    const [preferredWidth, setPreferredWidth] = useState(loadWidth)
    const [maxWidth, setMaxWidth] = useState(getMaxWidth)
    const [collapsed, setCollapsed] = useState(loadCollapsed)
    const [resizing, setResizing] = useState(false)
    const dragRef = useRef(null)

    const sidebarWidth = clampWidth(preferredWidth, maxWidth)

    useEffect(() => {
        const syncMaxWidth = () => setMaxWidth(getMaxWidth())

        window.addEventListener("resize", syncMaxWidth)

        return () => window.removeEventListener("resize", syncMaxWidth)
    }, [])

    useEffect(() => {
        if (!resizing) {
            localStorage.setItem(WIDTH_STORAGE_KEY, String(preferredWidth))
        }
    }, [preferredWidth, resizing])

    useEffect(() => {
        localStorage.setItem(COLLAPSED_STORAGE_KEY, String(collapsed))
    }, [collapsed])

    const resizeTo = (width) => setPreferredWidth(clampWidth(width, maxWidth))

    const toggleSidebar = () => setCollapsed((value) => !value)

    const handlePointerDown = (event) => {
        if (event.button !== 0) {
            return
        }

        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        dragRef.current = { startX: event.clientX, startWidth: sidebarWidth }
        setResizing(true)
    }

    const handlePointerMove = (event) => {
        if (!dragRef.current) {
            return
        }

        resizeTo(dragRef.current.startWidth + event.clientX - dragRef.current.startX)
    }

    const stopResizing = () => {
        dragRef.current = null
        setResizing(false)
    }

    const handleKeyDown = (event) => {
        const step = event.shiftKey ? 32 : 16

        if (event.key === "ArrowLeft") {
            event.preventDefault()
            resizeTo(sidebarWidth - step)
        }
        else if (event.key === "ArrowRight") {
            event.preventDefault()
            resizeTo(sidebarWidth + step)
        }
        else if (event.key === "Home") {
            event.preventDefault()
            resizeTo(MIN_SIDEBAR_WIDTH)
        }
        else if (event.key === "End") {
            event.preventDefault()
            resizeTo(maxWidth)
        }
    }

    const layoutClass = resizing
        ? `${styles["chat-layout"]} ${styles["chat-layout--resizing"]}`
        : styles["chat-layout"]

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
                width = {collapsed ? COLLAPSED_SIDEBAR_WIDTH : sidebarWidth}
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
                aria-valuemin = {MIN_SIDEBAR_WIDTH}
                aria-valuemax = {maxWidth}
                aria-valuenow = {sidebarWidth}
                tabIndex = {0}
                onPointerDown = {handlePointerDown}
                onPointerMove = {handlePointerMove}
                onLostPointerCapture = {stopResizing}
                onDoubleClick = {() => setPreferredWidth(DEFAULT_SIDEBAR_WIDTH)}
                onKeyDown = {handleKeyDown}
            />

            <Workspace>{children}</Workspace>
        </div>
    )
}
