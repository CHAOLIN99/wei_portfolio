import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Source lives in site/. The build is written to the repo root, which GitHub Pages serves
// as-is, so index.html and stories.html keep their public URLs.
export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: false,
  build: {
    outDir: resolve(__dirname, '..'),
    emptyOutDir: false,
    assetsDir: 'build',
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        stories: resolve(__dirname, 'stories.html'),
      },
    },
  },
})
