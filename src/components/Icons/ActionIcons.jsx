// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Icon from "./Icon.jsx"

// DEFAULT ICON PROPS ------------------------------------------------------------------------------------------------------------------------------|
const actionIconProps = {
    size: 16,
    viewBox: "0 0 24 24",
    strokeWidth: 1.75
}

// ACTION ICONS ------------------------------------------------------------------------------------------------------------------------------------|
export function SidebarCollapseIcon({ size = actionIconProps.size }) {
    return (
        <Icon {...actionIconProps} size = {size}>
            <rect x = "3" y = "4" width = "18" height = "16" rx = "3" />
            <path d = "M9 4v16" />
            <path d = "M16 9.5l-2.5 2.5 2.5 2.5" />
        </Icon>
    )
}

export function SidebarExpandIcon({ size = actionIconProps.size }) {
    return (
        <Icon {...actionIconProps} size = {size}>
            <rect x = "3" y = "4" width = "18" height = "16" rx = "3" />
            <path d = "M9 4v16" />
            <path d = "M13.5 9.5l2.5 2.5-2.5 2.5" />
        </Icon>
    )
}
