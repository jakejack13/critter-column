import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// GitHub Pages serves this repo at /critter-column/, so assets need that base path.
export default defineConfig({
  base: '/critter-column/',
  plugins: [react()],
})
