import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Public, shareable document pages, built straight from documents/ so they
// never drift from the source. Each one is served at /<route> (cleanUrls in
// vercel.json), with its PDF at the site root.
const DOCS = [
  { route: 'cv', name: 'Austin-Chris-Iwu-CV' },
  { route: 'resume', name: 'Austin-Chris-Iwu-Resume' },
  { route: 'academic-cv', name: 'Austin-Chris-Iwu-Graduate-CV' },
]

const read = (file, enc) => readFileSync(resolve(__dirname, 'documents', file), enc)

// The document's Download link is relative; make it absolute so it works on
// /cv and /cv/ alike.
const pageHtml = ({ name }) =>
  read(`${name}.html`, 'utf-8').replace(`href="${name}.pdf"`, `href="/${name}.pdf"`)

function documentPages() {
  return {
    name: 'document-pages',
    // Build: emit /<route>.html and the PDF into dist.
    generateBundle() {
      for (const doc of DOCS) {
        this.emitFile({ type: 'asset', fileName: `${doc.route}.html`, source: pageHtml(doc) })
        this.emitFile({ type: 'asset', fileName: `${doc.name}.pdf`, source: read(`${doc.name}.pdf`) })
      }
    },
    // Dev: serve the same routes from the dev server.
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0].replace(/\/$/, '')
        const doc = DOCS.find((d) => path === `/${d.route}` || path === `/${d.name}.pdf`)
        if (!doc) return next()
        const isPdf = path.endsWith('.pdf')
        res.setHeader('Content-Type', isPdf ? 'application/pdf' : 'text/html; charset=utf-8')
        res.end(isPdf ? read(`${doc.name}.pdf`) : pageHtml(doc))
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), documentPages()],
})
