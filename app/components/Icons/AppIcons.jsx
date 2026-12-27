// SHARED FRAME ------------------------------------------------------------------------------------------------------------------------------------|
function Svg({ children, ...props }) {
    return (
        <svg
            fill = "none"
            stroke = "currentColor"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
            {...props}
        >
            {children}
        </svg>
    )
}

// Small 12px grid for window icons
function WindowIcon({ children }) {
    return (
        <Svg width = {12} height = {12} viewBox = "0 0 12 12" strokeWidth = {1.2}>
            {children}
        </Svg>
    )
}

// Large 24px grid for app icons
function Icon({ children, size = 18 }) {
    return (
        <Svg width = {size} height = {size} viewBox = "0 0 24 24" strokeWidth = {1.75}>
            {children}
        </Svg>
    )
}

// WINDOW CONTROL ICONS ----------------------------------------------------------------------------------------------------------------------------|
export function MinimizeIcon() {
    return (
        <WindowIcon>
            <path d = "M2.5 6h7" />
        </WindowIcon>
    )
}

export function MaximizeIcon() {
    return (
        <WindowIcon>
            <rect x = "2.5" y = "2.5" width = "7" height = "7" rx = "1.5" />
        </WindowIcon>
    )
}

export function RestoreIcon() {
    return (
        <WindowIcon>
            <rect x = "2" y = "4" width = "6" height = "6" rx = "1.5" />
            <path d = "M4.5 2h4A1.5 1.5 0 0 1 10 3.5v4" />
        </WindowIcon>
    )
}

export function CloseIcon() {
    return (
        <WindowIcon>
            <path d = "M3 3l6 6M9 3l-6 6" />
        </WindowIcon>
    )
}

// SIDEBAR ICONS -----------------------------------------------------------------------------------------------------------------------------------|
export function SidebarIcon({ size }) {
    return (
        <Icon size = {size}>
            <rect x = "3" y = "3" width = "18" height = "18" rx = "5" />
            <path d = "M9 3v18M16 9l-3 3 3 3" />
        </Icon>
    )
}

export function SidebarExpandIcon({ size }) {
    return (
        <Icon size = {size}>
            <rect x = "3" y = "3" width = "18" height = "18" rx = "5" />
            <path d = "M9 3v18M13 9l3 3-3 3" />
        </Icon>
    )
}

export function SettingsIcon({ size }) {
    return (
        <Icon size = {size}>
            <path d = "M4 7h9M19 7h1M4 17h1M11 17h9" />
            <circle cx = "16" cy = "7" r = "3" />
            <circle cx = "8" cy = "17" r = "3" />
        </Icon>
    )
}

// PANEL ICONS -------------------------------------------------------------------------------------------------------------------------------------|
export function PanelCloseIcon({ size }) {
    return (
        <Icon size = {size}>
            <path d = "M6 6l12 12M18 6 6 18" />
        </Icon>
    )
}
