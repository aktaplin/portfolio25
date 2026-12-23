// Serves dist/ much as the real server (server/site.conf) does, including the case study password, for
// local checks and the e2e tests. Usage: npm run preview [-- --port 4173]
// Username and password: preview / preview
import { createReadStream, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { parseArgs } from 'node:util'
import { caseStudiesBase, siteBase } from '../site.config.js'

const { values } = parseArgs({ options: { port: { type: 'string', default: '4173' } } })
const LOGIN = `Basic ${btoa('preview:preview')}`
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg'
}

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false

createServer((req, res) => {
  const send = (status, file, headers = {}) => {
    res.writeHead(status, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', ...headers })
    createReadStream(file).pipe(res)
  }

  const path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname))
  if (!path.startsWith(siteBase)) return res.writeHead(404).end('Not found')

  const isCaseStudy = path.startsWith(caseStudiesBase)
  if (isCaseStudy && req.headers.authorization !== LOGIN) {
    return send(401, 'dist/password-needed.html', { 'WWW-Authenticate': 'Basic realm="Case studies"' })
  }

  const relative = path.slice(siteBase.length)
  const file = join('dist', relative.endsWith('/') || !relative ? `${relative}index.html` : relative)
  if (!file.includes('/.') && isFile(file)) return send(200, file)
  if (isCaseStudy && !relative.startsWith('case-studies/assets/')) return send(200, 'dist/case-studies/index.html')
  res.writeHead(404).end('Not found')
}).listen(Number(values.port), () => {
  console.log(`http://localhost:${values.port}${siteBase} (case studies: preview / preview)`)
})
