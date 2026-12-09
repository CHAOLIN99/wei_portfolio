import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// The build goes to site/dist; the Pages workflow publishes it, so index.html and
// stories.html keep their public URLs.
export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: false,
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        stories: resolve(__dirname, 'stories.html'),
      },
    },
  },
})
