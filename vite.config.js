// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { defineConfig } from "vite"
import { readFileSync } from "node:fs"
import react from "@vitejs/plugin-react"

// APP METADATA ------------------------------------------------------------------------------------------------------------------------------------|
const readText = (path) => readFileSync(new URL(path, import.meta.url), "utf8")

const APP_NAME = JSON.parse(readText("./core/tauri.conf.json")).productName
const APP_VERSION = readText("./Cargo.toml")
    .match(/^\[workspace\.package\][^\[]*?^version\s*=\s*"([^"]+)"/m)?.[1]

if (!APP_NAME || !APP_VERSION) {
    throw new Error("App name or version is missing")
}

const htmlMetadata = {
    name: "html-metadata",
    transformIndexHtml: (html) => html.replaceAll("%APP_NAME%", APP_NAME)
}

// VITE CONFIGURATION ------------------------------------------------------------------------------------------------------------------------------|
export default defineConfig({
    plugins: [react()],

    define: {
        __APP_NAME__: JSON.stringify(APP_NAME),
        __APP_VERSION__: JSON.stringify(APP_VERSION)
    },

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
