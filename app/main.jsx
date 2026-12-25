// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
import App from "./App.jsx"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import "./styles/global.css"
import "@fontsource-variable/martian-mono"
import "@fontsource-variable/schibsted-grotesk"
import "@fontsource-variable/bricolage-grotesque"

// ENTRY POINT -------------------------------------------------------------------------------------------------------------------------------------|
const root = createRoot(document.getElementById("root"))

root.render(
    <StrictMode>
        <App />
    </StrictMode>
)
