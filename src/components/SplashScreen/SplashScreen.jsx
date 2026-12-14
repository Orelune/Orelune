// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SplashScreen.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { BrandMark, Wordmark } from "../Brand/Brand.jsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_NAME } from "../../config/app.js"

// TIMING ------------------------------------------------------------------------------------------------------------------------------------------|
const VISIBLE_MS = 2600
const EXIT_MS = 380

// SPLASH SCREEN -----------------------------------------------------------------------------------------------------------------------------------|
export default function SplashScreen({ onComplete }) {
    const [exiting, setExiting] = useState(false)
    const onCompleteRef = useRef(onComplete)

    useEffect(() => {
        onCompleteRef.current = onComplete
    }, [onComplete])

    useEffect(() => {
        let exitTimer = null

        const holdTimer = setTimeout(() => {
            setExiting(true)
            exitTimer = setTimeout(() => onCompleteRef.current?.(), EXIT_MS)
        }, VISIBLE_MS)

        return () => {
            clearTimeout(holdTimer)
            clearTimeout(exitTimer)
        }
    }, [])

    return (
        <section
            className = {`${styles.splash} ${exiting ? styles.exiting : ""}`}
            style = {{ "--splash-exit": `${EXIT_MS}ms` }}
            aria-label = {APP_NAME}
        >
            <div className = {styles.halo} aria-hidden = "true" />

            <div className = {styles.stage}>
                <BrandMark size = {160} />
                <Wordmark />
            </div>
        </section>
    )
}
