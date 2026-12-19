import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the custom domain root (spendora.me), so base stays '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
