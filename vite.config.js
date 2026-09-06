import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // ── base URL ────────────────────────────────────────────────────────────
  // Use '/' for Vercel (root deployment)
  // Use '/sriram-lightings/' for cPanel subfolder
  base: '/',

  // ── Dev server ──────────────────────────────────────────────────────────
  server: {
    port: 5173,
  },

  // ── Pre-bundle heavy deps so dev server starts fast ─────────────────────
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },

  // ── Build optimisation ──────────────────────────────────────────────────
  build: {
    chunkSizeWarningLimit: 1000,

    // Minification
    minify: 'esbuild',

    // Rollup code splitting
    rollupOptions: {
      output: {
        // Split heavy vendor libs into separate cached chunks
        manualChunks(id) {
          if (id.includes('node_modules/three') ||
              id.includes('@react-three/fiber') ||
              id.includes('@react-three/drei')) {
            return 'vendor-three'
          }
          if (id.includes('framer-motion')) {
            return 'vendor-motion'
          }
          if (id.includes('node_modules/react-dom') ||
              id.includes('node_modules/react/')) {
            return 'vendor-react'
          }
        },
      },
    },

    // Asset file naming — adds hash for cache busting
    assetsDir: 'assets',

    // Inline tiny assets as base64 (< 4 kB) to save requests
    assetsInlineLimit: 4096,

    // Enable CSS code splitting per chunk
    cssCodeSplit: true,
  },
})
