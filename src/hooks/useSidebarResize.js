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

    const clamp = useCallback((value) => {
        const containerWidth = workbenchRef.current?.clientWidth ?? 0
        return clampWidth(value, containerWidth, minWidth, maxWidth, minContentWidth)
    }, [minWidth, maxWidth, minContentWidth])

    const updateWidth = (nextWidth) => setWidth(clamp(nextWidth))

    useEffect(() => {
        const handleResize = () => setWidth((prev) => clamp(prev))

        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [clamp])

    const handlePointerDown = (event) => {
        if (disabled || event.button !== 0) {
            return
        }
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        dragRef.current = { startX: event.clientX, startWidth: width, width }
        setResizing(true)
    }

    const handlePointerMove = (event) => {
        const drag = dragRef.current
        if (!drag) {
            return
        }
        drag.width = clamp(drag.startWidth + (event.clientX - drag.startX))
        workbenchRef.current?.style.setProperty("--sidebar-width", `${drag.width}px`)
    }

    const endDrag = (event) => {
        const drag = dragRef.current
        if (!drag) {
            return
        }
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }
        dragRef.current = null
        setWidth(drag.width)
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
        resizing,
        workbenchRef,
        workbenchStyle: { "--sidebar-width": `${width}px` },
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
