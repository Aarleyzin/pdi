import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Em build (produção) usamos o base do GitHub Pages; em dev servimos na raiz.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/pdi/' : '/',
  plugins: [react()],
}))
