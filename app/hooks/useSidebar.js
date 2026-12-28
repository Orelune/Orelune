// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useRef, useState } from "react"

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

// HOOK --------------------------------------------------------------------------------------------------------------------------------------------|
export default function useSidebar() {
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
        const targets = {
            ArrowLeft: sidebarWidth - step,
            ArrowRight: sidebarWidth + step,
            Home: MIN_SIDEBAR_WIDTH,
            End: maxWidth
        }

        if (event.key in targets) {
            event.preventDefault()
            resizeTo(targets[event.key])
        }
    }

    return {
        collapsed,
        resizing,
        width: collapsed ? COLLAPSED_SIDEBAR_WIDTH : sidebarWidth,
        toggleSidebar,
        handleProps: {
            "aria-valuemin": MIN_SIDEBAR_WIDTH,
            "aria-valuemax": maxWidth,
            "aria-valuenow": sidebarWidth,
            onPointerDown: handlePointerDown,
            onPointerMove: handlePointerMove,
            onLostPointerCapture: stopResizing,
            onDoubleClick: () => setPreferredWidth(DEFAULT_SIDEBAR_WIDTH),
            onKeyDown: handleKeyDown
        }
    }
}
