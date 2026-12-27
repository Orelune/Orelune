// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { defineConfig } from "vite"
import { readFileSync } from "node:fs"
import react from "@vitejs/plugin-react"
import { execFileSync } from "node:child_process"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const tauriConfig = JSON.parse(readFileSync(new URL("./core/tauri.conf.json", import.meta.url), "utf8"))
const cargoMetadata = JSON.parse(execFileSync("cargo", ["metadata", "--no-deps", "--format-version", "1"], { encoding: "utf8" }))
const corePackage = cargoMetadata.packages.find((item) => item.name === "orelune-core")

const appInfo = {
    name: tauriConfig.productName,
    identifier: tauriConfig.identifier,
    version: corePackage.version,
    description: corePackage.description,
    repository: corePackage.repository,
    license: corePackage.license
}

// HTML PLUGIN -------------------------------------------------------------------------------------------------------------------------------------|
const themeCss = readFileSync(new URL("./app/styles/themes/default.css", import.meta.url), "utf8")
const themeBackground = themeCss.match(/--color-bg:\s*(#[0-9a-f]+)/i)[1]

const htmlAppInfo = {
    name: "html-app-info",
    transformIndexHtml: (html) => ({
        html: html.replaceAll("%APP_NAME%", appInfo.name),
        tags: [
            {
                tag: "style",
                children: `html { background: ${themeBackground}; }`,
                injectTo: "head"
            }
        ]
    })
}

// VITE CONFIGURATION ------------------------------------------------------------------------------------------------------------------------------|
export default defineConfig({
    plugins: [
        react(),
        htmlAppInfo
    ],
    define: { __APP_INFO__: JSON.stringify(appInfo) },

    base: "./",
    build: { assetsInlineLimit: 0 },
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
