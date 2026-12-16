// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useEffect, useRef, useState } from "react"

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function clampWidth(width, containerWidth, minWidth, maxWidth, minContentWidth) {
    const maxAllowed = containerWidth > 0
        ? Math.max(minWidth, Math.min(maxWidth, containerWidth - minContentWidth))
        : maxWidth

    return Math.round(Math.min(maxAllowed, Math.max(minWidth, width)))
}

// SIDEBAR RESIZE HOOK -----------------------------------------------------------------------------------------------------------------------------|
export function useSidebarResize({
    defaultWidth = 236,
    minWidth = 180,
    maxWidth = 360,
    minContentWidth = 320,
    step = 12,
    disabled = false
} = {}) {
    const workbenchRef = useRef(null)
    const dragRef = useRef(null)
    const [width, setWidth] = useState(defaultWidth)
    const [resizing, setResizing] = useState(false)

    const updateWidth = useCallback((nextWidth) => {
        const containerWidth = workbenchRef.current?.clientWidth ?? 0
        setWidth(clampWidth(nextWidth, containerWidth, minWidth, maxWidth, minContentWidth))
    }, [minWidth, maxWidth, minContentWidth])

    useEffect(() => {
        const handleResize = () => {
            const containerWidth = workbenchRef.current?.clientWidth ?? 0
            setWidth((prev) => clampWidth(prev, containerWidth, minWidth, maxWidth, minContentWidth))
        }

        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [minWidth, maxWidth, minContentWidth])

    useEffect(() => {
        if (!resizing) {
            return undefined
        }

        const prevCursor = document.body.style.cursor
        const prevUserSelect = document.body.style.userSelect
        document.body.style.cursor = "col-resize"
        document.body.style.userSelect = "none"

        return () => {
            document.body.style.cursor = prevCursor
            document.body.style.userSelect = prevUserSelect
        }
    }, [resizing])

    const handlePointerDown = (event) => {
        if (disabled || event.button !== 0) {
            return
        }
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        dragRef.current = { startX: event.clientX, startWidth: width }
        setResizing(true)
    }

    const handlePointerMove = (event) => {
        if (!dragRef.current) {
            return
        }
        updateWidth(dragRef.current.startWidth + (event.clientX - dragRef.current.startX))
    }

    const endDrag = (event) => {
        if (!dragRef.current) {
            return
        }
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }
        dragRef.current = null
        setResizing(false)
    }

    const handleKeyDown = (event) => {
        if (disabled) {
            return
        }
        if (event.key === "ArrowLeft") {
            event.preventDefault()
            updateWidth(width - step)
        } else if (event.key === "ArrowRight") {
            event.preventDefault()
            updateWidth(width + step)
        } else if (event.key === "Home") {
            event.preventDefault()
            updateWidth(defaultWidth)
        }
    }

    return {
        width,
        resizing,
        workbenchRef,
        separatorProps: {
            role: "separator",
            "aria-orientation": "vertical",
            "aria-label": "Resize sidebar",
            "aria-valuemin": minWidth,
            "aria-valuemax": maxWidth,
            "aria-valuenow": width,
            "aria-hidden": disabled || undefined,
            tabIndex: disabled ? -1 : 0,
            "data-resizing": resizing || undefined,
            "data-disabled": disabled || undefined,
            onPointerDown: handlePointerDown,
            onPointerMove: handlePointerMove,
            onPointerUp: endDrag,
            onPointerCancel: endDrag,
            onLostPointerCapture: endDrag,
            onDoubleClick: disabled ? undefined : () => updateWidth(defaultWidth),
            onKeyDown: handleKeyDown
        }
    }
}
