import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project sites are served from /<repo>/. Keep local dev at root.
  base: process.env.GITHUB_ACTIONS ? '/portfoliosite/' : '/',
  plugins: [react(), tailwindcss()],
})
