// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Buttons.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { SettingsIcon } from "../Icons/AppIcons.jsx"

// BASE BUTTON -------------------------------------------------------------------------------------------------------------------------------------|
function Button({ icon, label, ...props }) {
    return (
        <button type = "button" className = {styles.button} aria-label = {label} {...props}>
            {icon}
            <span className = {styles["button-label"]}>{label}</span>
        </button>
    )
}

// SETTINGS BUTTON ---------------------------------------------------------------------------------------------------------------------------------|
export function SettingsButton(props) {
    return <Button icon = {<SettingsIcon />} label = "Settings" {...props} />
}
