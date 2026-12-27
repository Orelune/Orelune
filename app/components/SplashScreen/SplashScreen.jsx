// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useId, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SplashScreen.module.css"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const DEFAULT_DURATION_MS = 2800
const EXIT_DURATION_MS = 800

// GEOMETRY ----------------------------------------------------------------------------------------------------------------------------------------|
const RING_PATH = `
    M490.0 256.0
    C490.0 283.2 473.3 309.7 448.6 326.1
    C424.0 342.5 393.0 348.7 368.6 350.5
    C344.2 352.3 326.9 351.3 315.0 358.2
    C303.1 365.1 295.3 380.5 281.5 400.8
    C267.7 421.0 246.9 444.8 220.4 457.9
    C193.9 471.0 162.6 472.3 139.0 458.6
    C115.4 445.0 100.9 417.3 99.0 387.8
    C97.1 358.2 107.2 328.3 117.9 306.3
    C128.5 284.2 138.0 269.7 138.0 256.0
    C138.0 242.3 128.5 227.8 117.9 205.7
    C107.2 183.7 97.1 153.8 99.0 124.2
    C100.9 94.7 115.4 67.0 139.0 53.4
    C162.6 39.7 193.9 41.0 220.4 54.1
    C246.9 67.2 267.7 91.0 281.5 111.2
    C295.3 131.5 303.1 146.9 315.0 153.8
    C326.9 160.7 344.2 159.7 368.6 161.5
    C393.0 163.3 424.0 169.5 448.6 185.9
    C473.3 202.3 490.0 228.8 490.0 256.0 Z
`

const RING_LAYERS = [
    { angle: 0, stroke: "#8A3B12" },
    { angle: -40, stroke: "#C25A18" },
    { angle: -80, stroke: "#E8913A" }
]

// LOGO MARK ---------------------------------------------------------------------------------------------------------------------------------------|
function LogoMark() {
    const idPrefix = useId()

    return (
        <div className = {styles["orelune-mark"]}>
            <div className = {styles["orelune-mark-orbit"]}>
                {RING_LAYERS.map((layer, index) => {
                    const ringId = `${idPrefix}-ring-${index}`
                    const pairId = `${idPrefix}-pair-${index}`
                    const cutsId = `${idPrefix}-cuts-${index}`
                    const gapsId = `${idPrefix}-gaps-${index}`
                    const insideId = `${idPrefix}-inside-${index}`

                    return (
                        <div
                            className = {`${styles["orelune-ring-layer"]} ${styles[`orelune-ring-layer--${index}`]}`}
                            key = {layer.angle}
                        >
                            <svg className = {styles["orelune-ring-svg"]} viewBox = "-8 -8 528 528">
                                <defs>
                                    <path id = {ringId} fill = "none" strokeWidth = "44" d = {RING_PATH} />

                                    <g id = {pairId} fill = "none">
                                        <path d = "M364.7 316.3 C365.3 325.7 367.3 337.1 368.6 350.5 C369.9 363.9 370.6 379.3 368.7 395.1" />
                                        <path d = "M260.0 483.6 C245.3 478.8 231.6 469.7 220.4 457.9 C209.2 446.1 200.4 431.8 194.0 417.5" />
                                    </g>

                                    <g id = {cutsId}>
                                        <use href = {`#${pairId}`} />
                                        <use href = {`#${pairId}`} transform = "rotate(120 256 256)" />
                                        <use href = {`#${pairId}`} transform = "rotate(240 256 256)" />
                                    </g>

                                    <mask id = {gapsId} maskUnits = "userSpaceOnUse" x = "-8" y = "-8" width = "528" height = "528">
                                        <rect x = "-8" y = "-8" width = "528" height = "528" fill = "#fff" />
                                        <use href = {`#${cutsId}`} stroke = "#000" strokeWidth = "56" />
                                    </mask>

                                    <mask id = {insideId} maskUnits = "userSpaceOnUse" x = "-8" y = "-8" width = "528" height = "528">
                                        <use href = {`#${ringId}`} stroke = "#fff" />
                                    </mask>
                                </defs>

                                <g transform = {`rotate(${layer.angle} 256 256)`}>
                                    <g mask = {`url(#${gapsId})`}>
                                        <path
                                            className = {`${styles["orelune-strip"]} ${styles[`orelune-strip--${index}`]}`}
                                            d = {RING_PATH}
                                            pathLength = "100"
                                            stroke = {layer.stroke}
                                        />
                                    </g>

                                    <g
                                        className = {`${styles["orelune-depth"]} ${styles[`orelune-depth--${index}`]}`}
                                        mask = {`url(#${gapsId})`}
                                    >
                                        <g mask = {`url(#${insideId})`} stroke = "#000" strokeOpacity = "0.2">
                                            <use href = {`#${cutsId}`} strokeWidth = "78" />
                                            <use href = {`#${cutsId}`} strokeWidth = "66" />
                                        </g>
                                    </g>
                                </g>
                            </svg>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

// SPLASH SCREEN -----------------------------------------------------------------------------------------------------------------------------------|
export default function SplashScreen({ duration = DEFAULT_DURATION_MS, onComplete }) {
    const [exiting, setExiting] = useState(false)

    useEffect(() => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const splashDuration = reducedMotion ? 0 : duration

        const exitTimer = setTimeout(() => {
            setExiting(true)
        }, splashDuration)

        const doneTimer = setTimeout(() => {
            onComplete?.()
        }, splashDuration + (reducedMotion ? 0 : EXIT_DURATION_MS))

        return () => {
            clearTimeout(exitTimer)
            clearTimeout(doneTimer)
        }
    }, [duration, onComplete])

    const splashClass = exiting
        ? `${styles.splash} ${styles["splash--exiting"]}`
        : styles.splash

    return (
        <div className = {splashClass} data-tauri-drag-region>
            <div className = {styles["splash-aura"]} aria-hidden = "true" />

            <div className = {styles["splash-stage"]} aria-hidden = "true">
                <LogoMark />
            </div>
        </div>
    )
}
