import { client } from '@bishy/api'

const AUTH_PATH = '/Auth/'

export function retryOnceAfterRefresh(
    refresh: () => Promise<void>
): () => void {
    const clones = new WeakMap<Request, Request>()
    let inFlight: Promise<void> | undefined

    const refreshOnce = (): Promise<void> => {
        inFlight ??= refresh().finally(() => {
            inFlight = undefined
        })
        return inFlight
    }

    const requestInterceptor = client.interceptors.request.use(request => {
        clones.set(request, request.clone())
        return request
    })
    const responseInterceptor = client.interceptors.response.use(
        async (response, request, options) => {
            const retry = clones.get(request)
            if (
                response.status !== 401 ||
                !retry ||
                new URL(request.url).pathname.includes(AUTH_PATH)
            )
                return response
            try {
                await refreshOnce()
            } catch {
                return response
            }
            return (options.fetch ?? globalThis.fetch)(retry)
        }
    )

    return () => {
        client.interceptors.request.eject(requestInterceptor)
        client.interceptors.response.eject(responseInterceptor)
    }
}
