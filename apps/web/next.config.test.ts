import { afterEach, describe, expect, it, vi } from 'vitest'

import config from './next.config'
import { CONTRACT_PATH } from './src/config/contract'

const BUILD = 'phase-production-build'

async function load(phase: string) {
    const resolved = config(phase)
    return {
        headers: (await resolved.headers?.()) ?? [],
        redirects: (await resolved.redirects?.()) ?? [],
    }
}

function stubEnv(deploy: 'dev' | 'production', site: string): void {
    vi.stubEnv('API_URL', 'https://api.example.com')
    vi.stubEnv('DEPLOY_ENV', deploy)
    vi.stubEnv('SITE_URL', site)
}

afterEach(() => {
    vi.unstubAllEnvs()
})

describe('next config', () => {
    it('redirects www to the apex in production, permanently', async () => {
        stubEnv('production', 'https://bishy.com.tr')
        const { redirects } = await load(BUILD)
        expect(redirects[0]).toEqual({
            destination: 'https://bishy.com.tr/:path*',
            has: [{ type: 'host', value: 'www.bishy.com.tr' }],
            permanent: true,
            source: '/:path*',
        })
    })

    it('keeps the legacy locale redirects after the host redirect', async () => {
        stubEnv('production', 'https://bishy.com.tr')
        const { redirects } = await load(BUILD)
        expect(
            redirects.some(redirect => redirect.source === '/tr/contact')
        ).toBe(true)
    })

    it('does not redirect on dev and marks every response noindex', async () => {
        stubEnv('dev', 'https://testwww.bishy.com.tr')
        const { headers, redirects } = await load(BUILD)
        expect(redirects.every(redirect => !('has' in redirect))).toBe(true)
        const keys = headers.flatMap(rule =>
            rule.headers.map(header => header.key)
        )
        expect(keys).toContain('X-Robots-Tag')
        expect(keys).toContain('Content-Security-Policy')
    })

    it('allows the API origin in connect-src from the build environment', async () => {
        stubEnv('production', 'https://bishy.com.tr')
        const { headers } = await load(BUILD)
        const csp = headers
            .flatMap(rule => rule.headers)
            .find(header => header.key === 'Content-Security-Policy')
        expect(csp?.value).toContain(
            "connect-src 'self' https://cloudflareinsights.com https://api.example.com;"
        )
    })

    it('caches the content-hashed hero videos for a year', async () => {
        stubEnv('production', 'https://bishy.com.tr')
        const { headers } = await load(BUILD)
        const media = headers.find(rule => rule.source === '/media/:path*')
        expect(media?.headers).toEqual([
            {
                key: 'Cache-Control',
                value: 'public, max-age=31536000, immutable',
            },
        ])
    })

    it('turns Cloudflare image delivery on only for https deployments', () => {
        stubEnv('production', 'https://bishy.com.tr')
        expect(config(BUILD).env).toEqual({ CF_IMAGE_DELIVERY: 'true' })
        stubEnv('production', 'http://localhost:3000')
        expect(config(BUILD).env).toEqual({ CF_IMAGE_DELIVERY: 'false' })
    })

    it('fails the build when the environment is incomplete', () => {
        vi.stubEnv('API_URL', '')
        expect(() => config(BUILD)).toThrow()
    })

    it('does not require the environment outside a build', () => {
        expect(() => config('phase-development-server')).not.toThrow()
    })

    it('sends no-store and noindex for the contract route only, after the site-wide rule', async () => {
        stubEnv('production', 'https://bishy.com.tr')
        const { headers } = await load(BUILD)
        const contract = headers.filter(rule => rule.source === CONTRACT_PATH)
        expect(contract).toHaveLength(1)
        expect(contract[0]?.headers).toEqual(
            expect.arrayContaining([
                { key: 'Cache-Control', value: 'no-store' },
                { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
            ])
        )
        expect(headers.findIndex(rule => rule.source === CONTRACT_PATH)).toBe(
            headers.length - 1
        )
        const others = headers.filter(rule => rule.source !== CONTRACT_PATH)
        expect(
            others.every(rule =>
                rule.headers.every(
                    header =>
                        header.key !== 'Cache-Control' ||
                        header.value !== 'no-store'
                )
            )
        ).toBe(true)
    })
})
