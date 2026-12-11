import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Proxy di Safecast: /safecast/… va a tt.safecast.org, così il browser chiama il nostro server e non un altro sito (Safecast non lo accetta); vale con npm run dev e npm run preview
const SAFECAST_PROXY = {
  '/safecast': {
    target: 'https://tt.safecast.org',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/safecast/, ''),
  },
}

// Vite e Vitest: il proxy di Safecast; i test girano in jsdom, con i globali di Vitest (come nelle slide W10-D4) e i matcher di jest-dom
export default defineConfig({
  plugins: [react()],
  server: { proxy: SAFECAST_PROXY },
  preview: { proxy: SAFECAST_PROXY },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
