import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// Las carpetas /Productos y /Paginas viven fuera de /frontend, por eso se permite
// que el servidor de desarrollo lea un nivel por encima.
export default defineConfig({
  plugins: [react()],
  server: {
    fs: { allow: [path.resolve(import.meta.dirname, '..')] },
  },
})
