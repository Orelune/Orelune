// SHARED FRAME ------------------------------------------------------------------------------------------------------------------------------------|
function Icon({ children }) {
    return (
        <svg
            width = "12"
            height = "12"
            viewBox = "0 0 12 12"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.2"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            {children}
        </svg>
    )
}

// WINDOW CONTROL ICONS ----------------------------------------------------------------------------------------------------------------------------|
export function MinimizeIcon() {
    return (
        <Icon>
            <path d = "M2 6h8" />
        </Icon>
    )
}

export function MaximizeIcon() {
    return (
        <Icon>
            <rect x = "2" y = "2" width = "8" height = "8" rx = "1.5" />
        </Icon>
    )
}

export function RestoreIcon() {
    return (
        <Icon>
            <rect x = "1.5" y = "3.5" width = "7" height = "7" rx = "1.5" />
            <path d = "M4 1.5h5A1.5 1.5 0 0 1 10.5 3v5" />
        </Icon>
    )
}

export function CloseIcon() {
    return (
        <Icon>
            <path d = "M2.5 2.5l7 7M9.5 2.5l-7 7" />
        </Icon>
    )
}
