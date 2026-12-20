import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  build: {
    // MUI + motion + GSAP ayrıştırılmış vendor parçaları.
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              tags: ['$initial'],
            },
            {
              name: 'mui-vendor',
              test: /node_modules[\\/](@mui|@emotion)[\\/]/,
              tags: ['$initial'],
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](motion|framer-motion|gsap|lenis)[\\/]/,
              tags: ['$initial'],
            },
          ],
        },
      },
    },
  },
})
