import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Caminhos relativos: funciona na raiz ou em um subdiretório do GitHub Pages.
  base: './',
  plugins: [react(), tailwindcss()],
})
