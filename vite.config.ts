import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Portfolio demo build — fully client-side, served from a GitHub Pages project subfolder.
export default defineConfig({
  base: '/food-tracker-miniapp/',
  plugins: [react(), tailwindcss()],
})
