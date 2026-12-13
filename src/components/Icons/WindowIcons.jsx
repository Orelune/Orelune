// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Icon from "./Icon.jsx"

// DEFAULT ICON PROPS ------------------------------------------------------------------------------------------------------------------------------|
const windowIconProps = {
    size: 10,
    viewBox: "0 0 10 10",
    strokeWidth: 1,
    strokeLinecap: "square",
    strokeLinejoin: "miter"
}

// WINDOW ICONS ------------------------------------------------------------------------------------------------------------------------------------|
export function MinimizeIcon() {
    return (
        <Icon {...windowIconProps} shapeRendering = "crispEdges">
            <path d = "M1 5.5h8" />
        </Icon>
    )
}

export function MaximizeIcon() {
    return (
        <Icon {...windowIconProps} shapeRendering = "crispEdges">
            <rect x = "1.5" y = "1.5" width = "7" height = "7" />
        </Icon>
    )
}

export function RestoreIcon() {
    return (
        <Icon {...windowIconProps} shapeRendering = "crispEdges">
            <rect x = "1.5" y = "3.5" width = "5" height = "5" />
            <path d = "M3.5 3.5v-2h5v5h-2" />
        </Icon>
    )
}

export function CloseIcon() {
    return (
        <Icon {...windowIconProps}>
            <path d = "M1.5 1.5l7 7M8.5 1.5l-7 7" />
        </Icon>
    )
}
