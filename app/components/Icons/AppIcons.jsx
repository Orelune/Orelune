// SHARED FRAME ------------------------------------------------------------------------------------------------------------------------------------|
function Icon({ children, size = 12, viewBox = "0 0 12 12" }) {
    return (
        <svg
            width = {size}
            height = {size}
            viewBox = {viewBox}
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

// SIDEBAR ICONS -----------------------------------------------------------------------------------------------------------------------------------|
export function SidebarIcon() {
    return (
        <Icon size = {16} viewBox = "0 0 16 16">
            <rect x = "1" y = "1" width = "14" height = "14" rx = "2.4" />
            <path d = "M6.2 1.3v13.4M11 5.3 8.8 8l2.2 2.7" />
        </Icon>
    )
}

export function SidebarExpandIcon() {
    return (
        <Icon size = {16} viewBox = "0 0 16 16">
            <rect x = "1" y = "1" width = "14" height = "14" rx = "2.4" />
            <path d = "M6.2 1.3v13.4M9 5.3 11.2 8 9 10.7" />
        </Icon>
    )
}
