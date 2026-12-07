import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'

const githubPagesFallback = {
  name: 'github-pages-spa-fallback',
  apply: 'build',

  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html')
  },
}

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    githubPagesFallback,
  ],

  base: command === 'serve' ? '/' : '/Portfolio/',

  // Local frontend requests to /api are forwarded to the Vercel dev server.
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: false,
      },
    },
  },
}))
