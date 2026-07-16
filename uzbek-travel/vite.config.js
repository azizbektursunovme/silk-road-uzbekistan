import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // BASE_PATH is set by the GitHub Pages workflow (e.g. /silk-road-uzbekistan/).
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
