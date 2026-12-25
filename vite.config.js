// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// VITE CONFIGURATION ------------------------------------------------------------------------------------------------------------------------------|
export default defineConfig({
    plugins: [react()],

    base: "./",
    clearScreen: false,

    server: {
        host: "127.0.0.1",
        port: 1420,
        strictPort: true,
        watch: {
            ignored: ["**/core/**", "**/target/**"]
        }
    }
})
