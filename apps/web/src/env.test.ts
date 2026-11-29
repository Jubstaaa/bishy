import { describe, expect, it } from 'vitest'

import { parseEnv, parseServerEnv } from './env'

const base = {
    API_URL: 'https://api.example.com',
    ASSET_BASE_URL: 'https://assets.example.com/',
    DEPLOY_ENV: 'production',
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'site',
    SITE_URL: 'https://bishy.com.tr/',
}

describe('parseEnv', () => {
    it('normalises the site url and leaves optional ids unset', () => {
        const env = parseEnv(base)
        expect(env.SITE_URL).toBe('https://bishy.com.tr')
        expect(env.ASSET_BASE_URL).toBe('https://assets.example.com')
        expect(env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN).toBeUndefined()
        expect(env.NEXT_PUBLIC_SAME_AS).toBeUndefined()
    })

    it('treats an empty optional value as unset', () => {
        expect(
            parseEnv({ ...base, NEXT_PUBLIC_APP_STORE_URL: '' })
                .NEXT_PUBLIC_APP_STORE_URL
        ).toBeUndefined()
    })

    it('splits the sameAs list', () => {
        expect(
            parseEnv({
                ...base,
                NEXT_PUBLIC_SAME_AS:
                    'https://x.com/bishy, https://instagram.com/bishy',
            }).NEXT_PUBLIC_SAME_AS
        ).toEqual(['https://x.com/bishy', 'https://instagram.com/bishy'])
    })

    it('rejects a missing or malformed value', () => {
        expect(() => parseEnv({ ...base, API_URL: 'nope' })).toThrow()
        expect(() => parseEnv({ ...base, DEPLOY_ENV: 'staging' })).toThrow()
    })

    it('requires the Turnstile secret on the server only', () => {
        expect(() => parseServerEnv({})).toThrow()
        expect(
            parseServerEnv({ TURNSTILE_SECRET_KEY: 'secret' })
                .TURNSTILE_SECRET_KEY
        ).toBe('secret')
    })
})
