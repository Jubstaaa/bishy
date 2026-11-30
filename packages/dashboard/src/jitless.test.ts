import { afterEach, describe, expect, it, vi } from 'vitest'

describe('jitless', () => {
    afterEach(() => {
        vi.unstubAllGlobals()
        vi.resetModules()
    })

    it('builds and parses schemas without evaluating code, which the dashboard CSP forbids', async () => {
        vi.resetModules()
        const evaluated = vi.fn()
        vi.stubGlobal(
            'Function',
            new Proxy(Function, {
                construct(target, args, newTarget): object {
                    evaluated(args)
                    return Reflect.construct(target, args, newTarget) as object
                },
            })
        )

        await import('./jitless')
        const { z } = await import('zod')
        z.object({ name: z.string() }).parse({ name: 'bishy' })

        expect(evaluated).not.toHaveBeenCalled()
    })
})
