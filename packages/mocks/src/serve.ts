import { getResponse } from 'msw'

import { OTP_CODE } from './fixtures'
import { createMockApi } from './handlers'

export interface MockServerOptions {
    appOrigin: string
    port: number
}

export function serveMockApi({ appOrigin, port }: MockServerOptions): void {
    const { handlers } = createMockApi(`http://localhost:${String(port)}`)

    const withCors = (response: Response, request: Request): Response => {
        const headers = new Headers(response.headers)
        headers.set('Access-Control-Allow-Origin', appOrigin)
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
        port,
    })

    process.stdout.write(
        `Mock API on http://localhost:${String(port)}, one time code ${OTP_CODE}\n`
    )
}
