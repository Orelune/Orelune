// ICON BASE ---------------------------------------------------------------------------------------------------------------------------------------|
export default function Icon({
    size = 16,
    viewBox = "0 0 24 24",
    strokeWidth = 1.5,
    strokeLinecap = "round",
    strokeLinejoin = "round",
    children,
    ...props
}) {
    return (
        <svg
            width = {size}
            height = {size}
            viewBox = {viewBox}
            fill = "none"
            stroke = "currentColor"
            strokeWidth = {strokeWidth}
            strokeLinecap = {strokeLinecap}
            strokeLinejoin = {strokeLinejoin}
            aria-hidden = "true"
            {...props}
        >
            {children}
        </svg>
    )
}
