import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  // Роутер на хешах, поэтому относительных путей хватает и для GitHub Pages, и для Vercel.
  // Если нужен точный путь, задайте VITE_BASE, например /nomad-duken/
  base: process.env.VITE_BASE || './',
  plugins: [vue()],
  build: { modulePreload: { polyfill: false } },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
