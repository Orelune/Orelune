// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useId } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Brand.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_NAME } from "../../config/app.js"

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
const classNames = (...names) => names.filter(Boolean).join(" ")

// BRAND GEOMETRY ----------------------------------------------------------------------------------------------------------------------------------|
const OUTER_HEX = "M512 96 L872 304 L872 720 L512 928 L152 720 L152 304 Z"
const INNER_HEX = "M512 232 L754 372 L754 652 L512 792 L270 652 L270 372 Z"

const FACETS = [
    { beam: "M512 512 L512 232", plane: "M512 512 L512 232 L754 372 Z", color: "#8f7cff", alpha: 0.0784 },
    { beam: "M512 512 L754 652", plane: "M512 512 L754 652 L512 792 Z", color: "#3ddcff", alpha: 0.0484 },
    { beam: "M512 512 L270 652", plane: "M512 512 L270 652 L270 372 Z", color: "#a393ff", alpha: 0.04 }
]

// BRAND MARK --------------------------------------------------------------------------------------------------------------------------------------|
export function BrandMark({ size = 148, animated = true, className = "" }) {
    const uid = useId().replace(/[^\w-]/g, "")
    const id = (name) => `orelune-${name}-${uid}`
    const ref = (name) => `url(#${id(name)})`

    return (
        <div
            className = {classNames(styles.wrapper, animated && styles.animated, className)}
            style = {{ width: size, height: size }}
            aria-hidden = "true"
        >
            <svg className = {styles.svg} viewBox = "0 0 1024 1024" fill = "none">
                <defs>
                    <linearGradient id = {id("brand")} x1 = "180" y1 = "120" x2 = "844" y2 = "904" gradientUnits = "userSpaceOnUse">
                        <stop offset = "0" stopColor = "#8f7cff" />
                        <stop offset = "1" stopColor = "#3ddcff" />
                    </linearGradient>

                    <linearGradient id = {id("brand-rev")} x1 = "844" y1 = "120" x2 = "180" y2 = "904" gradientUnits = "userSpaceOnUse">
                        <stop offset = "0" stopColor = "#a393ff" />
                        <stop offset = "1" stopColor = "#3ddcff" />
                    </linearGradient>

                    <radialGradient id = {id("core")} cx = "512" cy = "512" r = "150" gradientUnits = "userSpaceOnUse">
                        <stop offset = "0" stopColor = "#ffffff" />
                        <stop offset = "0.35" stopColor = "#3ddcff" />
                        <stop offset = "1" stopColor = "#8f7cff" />
                    </radialGradient>

                    <radialGradient id = {id("halo")} cx = "512" cy = "512" r = "260" gradientUnits = "userSpaceOnUse">
                        <stop offset = "0" stopColor = "#8f7cff" stopOpacity = "0.45" />
                        <stop offset = "1" stopColor = "#8f7cff" stopOpacity = "0" />
                    </radialGradient>

                    <filter id = {id("glow")} x = "-30%" y = "-30%" width = "160%" height = "160%">
                        <feGaussianBlur stdDeviation = "14" result = "blur" />
                        <feMerge>
                            <feMergeNode in = "blur" />
                            <feMergeNode in = "SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <circle className = {styles.halo} cx = "512" cy = "512" r = "260" fill = {ref("halo")} />

                <path
                    className = {styles.outerHex}
                    d = {OUTER_HEX}
                    pathLength = "1000"
                    stroke = {ref("brand")}
                    strokeWidth = "40"
                    strokeLinecap = "round"
                    strokeLinejoin = "round"
                    filter = {ref("glow")}
                />

                <path className = {styles.innerFill} d = {INNER_HEX} fill = "#1a1736" fillOpacity = "0.3025" />
                <path
                    className = {styles.innerStroke}
                    d = {INNER_HEX}
                    pathLength = "1000"
                    stroke = {ref("brand-rev")}
                    strokeWidth = "22"
                    strokeLinecap = "round"
                    strokeLinejoin = "round"
                />

                {FACETS.map((facet, index) => (
                    <path
                        key = {facet.beam}
                        className = {styles.beam}
                        style = {{ "--i": index }}
                        d = {facet.beam}
                        pathLength = "1000"
                        stroke = {ref("brand")}
                        strokeWidth = "22"
                        strokeLinecap = "round"
                        opacity = "0.9"
                    />
                ))}

                {FACETS.map((facet, index) => (
                    <path
                        key = {facet.plane}
                        className = {styles.plane}
                        style = {{ "--i": index }}
                        d = {facet.plane}
                        fill = {facet.color}
                        fillOpacity = {facet.alpha}
                    />
                ))}

                <circle className = {styles.coreOuter} cx = "512" cy = "512" r = "74" fill = {ref("core")} filter = {ref("glow")} />
                <circle className = {styles.coreInner} cx = "512" cy = "512" r = "30" fill = "#ffffff" fillOpacity = "0.9" />
            </svg>
        </div>
    )
}

// WORDMARK ----------------------------------------------------------------------------------------------------------------------------------------|
export function Wordmark({ animated = true, className = "" }) {
    return (
        <h1 className = {classNames(styles.wordmark, animated && styles.animated, className)}>
            <span className = {styles.baseLayer}>{APP_NAME}</span>
            {animated && (
                <span className = {styles.sheenLayer} aria-hidden = "true">
                    {APP_NAME}
                </span>
            )}
        </h1>
    )
}
