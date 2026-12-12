import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

const SITE = 'https://mudithakandewatta.me'

// Link scrapers (WhatsApp, LinkedIn, ...) don't run JavaScript, so each route that needs its own
// link preview gets a static copy of index.html with its own title/description/image tags.
const routes = [
  {
    path: 'designs',
    title: 'Designs — Muditha Kandewatta',
    description: 'Instagram stories, posts, campaign videos and event edits I made for AIESEC.',
    image: 'og-designs.jpg',
  },
]

function setTag(html: string, attr: 'property' | 'name', key: string, value: string) {
  return html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${value}$2`)
}

function routeMeta(): Plugin {
  let outDir = ''
  return {
    name: 'route-meta',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const base = readFileSync(resolve(outDir, 'index.html'), 'utf-8')
      for (const route of routes) {
        const url = `${SITE}/${route.path}`
        const image = `${SITE}/${route.image}`
        let html = base.replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
        html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
        html = setTag(html, 'name', 'description', route.description)
        html = setTag(html, 'property', 'og:title', route.title)
        html = setTag(html, 'property', 'og:description', route.description)
        html = setTag(html, 'property', 'og:url', url)
        html = setTag(html, 'property', 'og:image', image)
        html = setTag(html, 'name', 'twitter:title', route.title)
        html = setTag(html, 'name', 'twitter:description', route.description)
        html = setTag(html, 'name', 'twitter:image', image)
        mkdirSync(resolve(outDir, route.path), { recursive: true })
        writeFileSync(resolve(outDir, route.path, 'index.html'), html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), routeMeta()],
})
