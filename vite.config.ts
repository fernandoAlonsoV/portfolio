import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // El sitio se publica en https://fernandoalonsov.github.io/portfolio/
  base: process.env.VITE_BASE ?? '/portfolio/',
  plugins: [react()],
})
