import { defineConfig } from 'vite'
import type { IncomingMessage } from 'node:http'
import type { PluginOption } from 'vite'
import { wakeWindowRecommendationHandler } from './src/pages/api/wake-window/recommendation'

// Minimal dev-server proxy so the UI can call the local Node API server.
const readRequestBody = async (req: IncomingMessage): Promise<string> =>
  await new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
    })
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })

const wakeWindowDevApi = (): PluginOption => ({
  name: 'wake-window-dev-api',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/api/wake-window/recommendation', async (req, res, next) => {
      try {
        const bodyText = await readRequestBody(req)
        const reqLike = {
          method: req.method,
          headers: req.headers,
          body: bodyText.length > 0 ? bodyText : undefined,
        }
        const resLike = {
          status: (statusCode: number) => {
            res.statusCode = statusCode
            return resLike
          },
          json: (payload: unknown) => {
            if (!res.getHeader('Content-Type')) {
              res.setHeader('Content-Type', 'application/json')
            }
            res.end(JSON.stringify(payload))
          },
          setHeader: (name: string, value: string) => {
            res.setHeader(name, value)
          },
        }
        await wakeWindowRecommendationHandler(reqLike, resLike)
      } catch (error) {
        next(error)
      }
    })
  },
})

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  plugins: [wakeWindowDevApi()],
})
