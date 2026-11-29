import { afterEach, describe, expect, it, vi } from 'vitest'

import { verifyTurnstile } from './turnstile'

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('verifyTurnstile', () => {
    it('posts the secret, token and ip to siteverify', async () => {
        const fetchMock = vi.fn(() =>
            Promise.resolve(Response.json({ success: true }))
        )
        vi.stubGlobal('fetch', fetchMock)

        await expect(verifyTurnstile('s', 't', '1.2.3.4')).resolves.toBe(true)

        const [url, init] = fetchMock.mock.calls[0] as unknown as [
            string,
            RequestInit,
        ]
        expect(url).toBe(
            'https://challenges.cloudflare.com/turnstile/v0/siteverify'
        )
        expect(init.body).toBeInstanceOf(URLSearchParams)
        expect((init.body as URLSearchParams).toString()).toBe(
            'response=t&secret=s&remoteip=1.2.3.4'
        )
    })

    it('fails closed on a negative answer, a bad body or a network error', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.resolve(Response.json({ success: false })))
        )
        await expect(verifyTurnstile('s', 't', undefined)).resolves.toBe(false)
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.resolve(new Response('<html>')))
        )
        await expect(verifyTurnstile('s', 't', undefined)).resolves.toBe(false)
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.reject(new Error('offline')))
        )
        await expect(verifyTurnstile('s', 't', undefined)).resolves.toBe(false)
    })
})
