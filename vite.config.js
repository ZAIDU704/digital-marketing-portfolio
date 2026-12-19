import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo at https://<user>.github.io/digital-marketing-portfolio/
// so every asset must be prefixed with /digital-marketing-portfolio/.
// Override with VITE_BASE=/ when deploying to a custom domain or user-site root.
const base = process.env.VITE_BASE || '/digital-marketing-portfolio/'

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    target: 'es2019',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap', 'gsap/ScrollTrigger', 'gsap/ScrollToPlugin'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
})
