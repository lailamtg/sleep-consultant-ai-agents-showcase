import http, { IncomingMessage, ServerResponse } from 'node:http'
import { wakeWindowRecommendationHandler } from '../pages/api/wake-window/recommendation'

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000

const readBody = async (req: IncomingMessage): Promise<string> => {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
    })
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

const sendNotFound = (res: ServerResponse) => {
  res.statusCode = 404
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify({ error: 'Not Found' }))
}

const createAdapterRes = (res: ServerResponse) => {
  const adapter = {
    status: (statusCode: number) => {
      res.statusCode = statusCode
      return adapter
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

  return adapter
}

const server = http.createServer(async (req, res) => {
  const url = req.url ?? ''

  if (url.startsWith('/api/wake-window/recommendation')) {
    const bodyText = await readBody(req)
    const reqLike = {
      method: req.method,
      headers: req.headers as Record<string, string | string[] | undefined>,
      body: bodyText.length > 0 ? bodyText : undefined,
    }

    const resLike = createAdapterRes(res)
    await wakeWindowRecommendationHandler(reqLike, resLike)
    return
  }

  sendNotFound(res)
})

server.listen(PORT, () => {
  // Intentionally no logging per MVP constraints.
})
