import { clients } from '@bishy/api/shell'

import { toApiError } from './errors'

const COOKIE_MODE_HEADERS = {
    'Accept-Language': 'tr',
    'X-Auth-Mode': 'cookie',
    'X-Requested-With': 'XMLHttpRequest',
} as const

export function configureCookieClient(
    baseUrl: string,
    audience: string
): () => void {
    const disposers = clients.map(client => {
        client.setConfig({
            baseUrl,
            credentials: 'include',
            headers: { ...COOKIE_MODE_HEADERS, 'X-Auth-Audience': audience },
            throwOnError: true,
        })
        const errorInterceptor = client.interceptors.error.use(
            (body, response) => toApiError(body, response)
        )
        return () => {
            client.interceptors.error.eject(errorInterceptor)
        }
    })
    return () => {
        for (const dispose of disposers) dispose()
    }
}
