import { describe, expect, it, vi } from 'vitest'

import { isChunkError, reloadOnceOnPreloadError } from './chunk-reload'

function memoryStorage() {
    const data = new Map<string, string>()
    return {
        getItem: (key: string) => data.get(key) ?? null,
        setItem: (key: string, value: string) => data.set(key, value),
    }
}

describe('isChunkError', () => {
    it.each([
        'Failed to fetch dynamically imported module: /assets/Page-abc.js',
        'error loading dynamically imported module',
        'Importing a module script failed.',
        'Unable to preload CSS for /assets/index.css',
    ])('recognises %s', message => {
        expect(isChunkError(new Error(message))).toBe(true)
    })

    it('ignores other errors', () => {
        expect(isChunkError(new Error('Network down'))).toBe(false)
        expect(isChunkError('Importing a module script failed.')).toBe(false)
    })
})

describe('reloadOnceOnPreloadError', () => {
    it('reloads and cancels the error the first time', () => {
        const reload = vi.fn()
        const event = new Event('vite:preloadError', { cancelable: true })

        reloadOnceOnPreloadError({ reload, storage: memoryStorage() })(event)

        expect(reload).toHaveBeenCalledOnce()
        expect(event.defaultPrevented).toBe(true)
    })

    it('lets the error through when it already reloaded a moment ago', () => {
        const reload = vi.fn()
        const handler = reloadOnceOnPreloadError({
            now: () => 100_000,
            reload,
            storage: memoryStorage(),
        })
        handler(new Event('vite:preloadError'))
        const second = new Event('vite:preloadError', { cancelable: true })

        handler(second)

        expect(reload).toHaveBeenCalledOnce()
        expect(second.defaultPrevented).toBe(false)
    })

    it('reloads again after a later deploy', () => {
        const reload = vi.fn()
        let time = 100_000
        const handler = reloadOnceOnPreloadError({
            now: () => time,
            reload,
            storage: memoryStorage(),
        })
        handler(new Event('vite:preloadError'))
        time += 60_000

        handler(new Event('vite:preloadError'))

        expect(reload).toHaveBeenCalledTimes(2)
    })
})
