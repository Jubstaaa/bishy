import { describe, expect, it } from 'vitest'

import { parseEnv } from './env'

const base = {
    API_URL: 'https://api.example.com',
    DEPLOY_ENV: 'production',
    SITE_URL: 'https://bishy.com.tr/',
}

describe('parseEnv', () => {
    it('normalises the site url', () => {
        expect(parseEnv(base).SITE_URL).toBe('https://bishy.com.tr')
    })

    it('turns Cloudflare image delivery on only when asked', () => {
        expect(parseEnv(base).CF_IMAGE_DELIVERY).toBe(false)
        expect(
            parseEnv({ ...base, CF_IMAGE_DELIVERY: 'true' }).CF_IMAGE_DELIVERY
        ).toBe(true)
        expect(() =>
            parseEnv({ ...base, CF_IMAGE_DELIVERY: 'maybe' })
        ).toThrow()
    })

    it('rejects a missing or malformed value', () => {
        expect(() => parseEnv({ ...base, API_URL: 'nope' })).toThrow()
        expect(() => parseEnv({ ...base, DEPLOY_ENV: 'staging' })).toThrow()
    })
})
