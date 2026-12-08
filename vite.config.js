import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? (process.env.GITHUB_ACTIONS ? '/portfolio/' : './') : '/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
}))
