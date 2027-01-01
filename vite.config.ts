import { defineConfig, type Plugin } from 'vite'

// A short address for the page that checks the controllers. Only while developing.
const controllerCheck: Plugin = {
  name: 'controller-check',
  configureServer(server) {
    server.middlewares.use('/controllers', (_, answer) => {
      answer.writeHead(302, { Location: '/src/domain/controls/controller/check/index.html' })
      answer.end()
    })
  },
}

export default defineConfig({
  base: './',                                                                // The game works at any address, also in a folder
  plugins: [controllerCheck],
  server: { port: 5200, strictPort: true },
  preview: { port: 5201, strictPort: true },
  build: { chunkSizeWarningLimit: 2000 },
})
