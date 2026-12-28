import { createServer, defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const prerendu = {
  name: 'prerendu',
  apply: 'build',
  async transformIndexHtml(html) {
    const serveur = await createServer({
      configFile: false,
      plugins: [vue()],
      appType: 'custom',
      server: { middlewareMode: true, ws: false },
      optimizeDeps: { noDiscovery: true },
    })
    try {
      const { rendre } = await serveur.ssrLoadModule('/src/prerendu.js')
      const contenu = await rendre()
      return html.replace('<div id="app"></div>', () => `<div id="app">${contenu}</div>`)
    } finally {
      await serveur.close()
    }
  },
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), prerendu],
})
