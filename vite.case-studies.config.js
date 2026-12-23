import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { caseStudiesBase, define } from './site.config.js'

// The confidential case studies: a self-contained app in dist/case-studies/, so the
// server can put one password on the whole folder (server/site.conf).
// Run after the homepage build, which clears dist/.
export default defineConfig({
  root: 'case-studies',
  plugins: [react()],
  base: caseStudiesBase,
  define,
  publicDir: false,
  build: { outDir: '../dist/case-studies', emptyOutDir: true, assetsInlineLimit: 0 },
  server: { port: 5174, strictPort: true }
})
