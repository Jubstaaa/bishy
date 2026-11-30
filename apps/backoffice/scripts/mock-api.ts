import { createMockApi, OTP_CODE } from '@bishy/mocks'
import { getResponse } from 'msw'

const PORT = 5100
const ORIGIN = 'http://localhost:5174'

const { handlers } = createMockApi(`http://localhost:${String(PORT)}`)

function withCors(response: Response, request: Request): Response {
    const headers = new Headers(response.headers)
    headers.set('Access-Control-Allow-Origin', ORIGIN)
    headers.set('Access-Control-Allow-Credentials', 'true')
    headers.set(
        'Access-Control-Allow-Headers',
        request.headers.get('Access-Control-Request-Headers') ?? '*'
    )
    headers.set('Access-Control-Allow-Methods', '*')
    return new Response(response.body, {
        headers,
        status: response.status,
        statusText: response.statusText,
    })
}

Bun.serve({
    fetch: async request =>
        withCors(
            request.method === 'OPTIONS'
                ? new Response(null, { status: 204 })
                : ((await getResponse(handlers, request)) ??
                      new Response(null, { status: 404 })),
            request
        ),
    port: PORT,
})

console.log(
    `Mock API on http://localhost:${String(PORT)}, one time code ${OTP_CODE}`
)
