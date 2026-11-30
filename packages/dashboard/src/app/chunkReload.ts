const STORAGE_KEY = 'bishy:chunk-reload'
const RELOAD_WINDOW_MS = 10_000

const CHUNK_ERROR =
    /dynamically imported module|importing a module script failed|unable to preload/i

export function isChunkError(error: unknown): boolean {
    return error instanceof Error && CHUNK_ERROR.test(error.message)
}

export function reloadOnceOnPreloadError({
    now = Date.now,
    reload = () => {
        window.location.reload()
    },
    storage = window.sessionStorage,
}: {
    now?: () => number
    reload?: () => void
    storage?: Pick<Storage, 'getItem' | 'setItem'>
} = {}): (event: Event) => void {
    return event => {
        const last = Number(storage.getItem(STORAGE_KEY) ?? 0)
        if (now() - last < RELOAD_WINDOW_MS) return
        storage.setItem(STORAGE_KEY, String(now()))
        event.preventDefault()
        reload()
    }
}
