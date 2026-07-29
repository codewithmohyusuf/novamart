import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: change "novamart" to your exact GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/novamart/',
})
