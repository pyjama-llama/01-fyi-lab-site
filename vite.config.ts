import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function standaloneStoriesPlugin(): Plugin {
  const rewriteToStoryIndex = (rootDir: string, url?: string): string | null => {
    if (!url) return null
    const [pathname, query] = url.split('?')
    const match = pathname.match(/^\/stories\/([^/]+)\/?$/)
    if (!match) return null
    const slug = match[1]
    const indexPath = path.resolve(rootDir, 'stories', slug, 'index.html')
    if (!fs.existsSync(indexPath)) return null
    return `/stories/${slug}/index.html${query ? `?${query}` : ''}`
  }

  return {
    name: 'standalone-stories-rewrite',
    configureServer(server) {
      const publicDir = server.config.publicDir
      server.middlewares.use((req, _res, next) => {
        const rewritten = rewriteToStoryIndex(publicDir, req.url)
        if (rewritten) req.url = rewritten
        next()
      })
    },
    configurePreviewServer(server) {
      const distDir = path.resolve(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, _res, next) => {
        const rewritten = rewriteToStoryIndex(distDir, req.url)
        if (rewritten) req.url = rewritten
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), standaloneStoriesPlugin()],
})
