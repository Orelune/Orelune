// LIBRARES ----------------------------------------------------------------------------------------------------------------------------------------|
import { defineConfig } from "vite"
import { readFileSync } from "node:fs"
import react from "@vitejs/plugin-react"

// APPLICATION VERSION -----------------------------------------------------------------------------------------------------------------------------|
const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8"))

// VITE CONFIGURATION ------------------------------------------------------------------------------------------------------------------------------|
export default defineConfig({
    plugins: [react()],
    
    define: {
        __APP_VERSION__: JSON.stringify(pkg.version)
    },

    clearScreen: false,
    envPrefix: ["VITE_", "TAURI_ENV_"],
    server: {
        port: 1420,
        strictPort: true,
        watch: {
            ignored: ["**src/-tauri/**"]
        }
    }
})
