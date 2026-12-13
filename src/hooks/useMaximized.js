// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useState } from "react"

// LIB ---------------------------------------------------------------------------------------------------------------------------------------------|
import { watchMaximized } from "../lib/window.js"

// MAXIMIZED STATE ---------------------------------------------------------------------------------------------------------------------------------|
export function useMaximized() {
    const [maximized, setMaximized] = useState(false)

    useEffect(() => {
        let cancelled = false
        let unlisten = null

        watchMaximized(setMaximized).then((stop) => {
            if (cancelled) {
                stop()
            } else {
                unlisten = stop
            }
        })

        return () => {
            cancelled = true
            unlisten?.()
        }
    }, [])

    return maximized
}
