import { defineConfig } from "vite"

import react from "@vitejs/plugin-react"

import tailwindcss from "@tailwindcss/vite"

import path from "node:path"

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    dedupe: ["react", "react-dom"],

    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  optimizeDeps: {
    include: [
      "react",

      "react-dom",

      "react-dom/client",

      "gsap",

      "gsap/ScrollTrigger",

      "lenis",
    ],
  },

  server: {
    host: "0.0.0.0",

    port: parseInt(process.env.PORT || "8443", 10),

    strictPort: true,
  },

  preview: {
    host: "0.0.0.0",

    port: parseInt(process.env.PORT || "8443", 10),
  },
})
