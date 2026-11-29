import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Duas paginas: o portfolio dev (/) e o portfolio 3D (/3d/).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        tresd: resolve(__dirname, '3d/index.html'),
      },
    },
  },
})
