import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
// GitHub Pages serves 404.html for unknown paths; copying the built index there
// lets deep links such as /medicines/paracetamol-500 load the SPA instead of a 404.
function spaFallback() {
  return {
    name: "spa-fallback",
    closeBundle() {
      const fs = require("node:fs")
      const path = require("node:path")
      const dist = path.resolve(__dirname, "dist")
      fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallback()],
  base: "/pharmacy/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})