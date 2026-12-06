import { clients } from '@bishy/api/shell'

import { isExpired, type TokenExpiry } from './token-expiry'

const AUTH_PATH = '/Auth/'

export function installRefreshInterceptors({
    expiry,
    recover,
}: {
    expiry: TokenExpiry
    recover: (sentWith: string | undefined) => Promise<void>
}): () => void {
    const sent = new WeakMap<
        Request,
        { clone: Request; expireDate: string | undefined }
    >()

    const disposers = clients.map(client => {
        const requestInterceptor = client.interceptors.request.use(
            async request => {
                const clone = request.clone()
                const expireDate = expiry.get()
                if (
                    expireDate !== undefined &&
                    isExpired(expireDate) &&
                    !isAuthRequest(request)
                )
                    await recover(expireDate)
                sent.set(request, { clone, expireDate: expiry.get() })
                return request
            }
        )
        const responseInterceptor = client.interceptors.response.use(
            async (response, request, options) => {
                const attempt = sent.get(request)
                if (
                    response.status !== 401 ||
                    !attempt ||
                    isAuthRequest(request)
                )
                    return response
                try {
                    await recover(attempt.expireDate)
                } catch {
                    return response
                }
                return (options.fetch ?? globalThis.fetch)(attempt.clone)
            }
        )

        return () => {
            client.interceptors.request.eject(requestInterceptor)
            client.interceptors.response.eject(responseInterceptor)
        }
    })
    return () => {
        for (const dispose of disposers) dispose()
    }
}

function isAuthRequest(request: Request): boolean {
    return new URL(request.url).pathname.includes(AUTH_PATH)
}
