import { client } from '@bishy/api'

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
    client.setConfig({
        baseUrl,
        credentials: 'include',
        headers: { ...COOKIE_MODE_HEADERS, 'X-Auth-Audience': audience },
        throwOnError: true,
    })
    const errorInterceptor = client.interceptors.error.use((body, response) =>
        toApiError(body, response)
    )
    return () => {
        client.interceptors.error.eject(errorInterceptor)
    }
}
