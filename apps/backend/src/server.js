import { createServer } from 'node:http'
import { env } from './config/env.js'
import { apartments } from './modules/apartments/data.js'
import { calculateNights } from './modules/bookings/service.js'

const jsonResponse = (statusCode, payload) => ({
  statusCode,
  body: JSON.stringify(payload),
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': env.frontendOrigin,
  },
})

export const createRequestHandler = () => {
  return async (request) => {
    const { method, url } = request

    if (method === 'GET' && url === '/health') {
      return jsonResponse(200, { status: 'ok' })
    }

    if (method === 'GET' && url === '/api/apartments') {
      return jsonResponse(200, { data: apartments })
    }

    if (method === 'POST' && url === '/api/bookings/quote') {
      const body = await request.json()
      const apartment = apartments.find((item) => item.id === body.apartmentId)
      const nights = calculateNights(body.checkIn, body.checkOut)

      if (!apartment || nights === 0) {
        return jsonResponse(400, { error: 'Invalid booking request' })
      }

      return jsonResponse(200, {
        data: {
          apartmentId: apartment.id,
          nights,
          total: apartment.pricePerNight * nights,
          currency: 'EUR',
        },
      })
    }

    return jsonResponse(404, { error: 'Not found' })
  }
}

const handler = createRequestHandler()

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'access-control-allow-origin': env.frontendOrigin,
      'access-control-allow-methods': 'GET,POST,OPTIONS',
      'access-control-allow-headers': 'content-type',
    })
    res.end()
    return
  }

  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }

  const rawBody = Buffer.concat(chunks).toString('utf8')
  const response = await handler({
    method: req.method,
    url: req.url,
    json: async () => (rawBody ? JSON.parse(rawBody) : {}),
  })

  res.writeHead(response.statusCode, response.headers)
  res.end(response.body)
})

server.listen(env.port, () => {
  console.log(`Backend API listening on port ${env.port}`)
})
