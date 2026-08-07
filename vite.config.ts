import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Sirve desde la raíz; usa VITE_BASE si el sitio cuelga de un subdirectorio.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
