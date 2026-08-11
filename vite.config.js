import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for React and Vitest testing.
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})