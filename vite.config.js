import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Basic Vite config: React plugin only, no extras.
export default defineConfig({
  plugins: [react()]
})
