import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { caseStudiesBase, define, siteBase } from './site.config.js'

// Stops the build if the public homepage would include anything confidential.
function keepCaseStudiesPrivate() {
  return {
    name: 'keep-case-studies-private',
    apply: 'build',
    transform: {
      order: 'pre',
      handler(_code, id) {
        if (id.includes('/src/case-studies/')) {
          this.error(`The public homepage must not import from src/case-studies/: ${id}`)
        }
      }
    }
  }
}

// The public homepage. The case studies are built by vite.case-studies.config.js.
export default defineConfig({
  plugins: [react(), keepCaseStudiesPrivate()],
  base: siteBase,
  define,
  server: {
    // `npm run dev:case-studies` serves these.
    proxy: { [caseStudiesBase]: { target: 'http://localhost:5174', ws: true } }
  }
})
