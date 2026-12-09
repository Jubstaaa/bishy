import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'

import { metaPixelSnippet } from '@/features/consent/meta-pixel-events'
import { SITE_SETTINGS } from '@/site/site-settings'

import {
    contractHeaders,
    headerPolicy,
    pagePolicy,
    scriptHash,
    securityHeaders,
} from './headers'

const value = (headers: ReturnType<typeof securityHeaders>, key: string) =>
    headers.find(header => header.key === key)?.value

describe('securityHeaders', () => {
    const production = securityHeaders({ deployEnv: 'production' })

    it('sends the fixed protections on every environment', () => {
        expect(value(production, 'X-Content-Type-Options')).toBe('nosniff')
        expect(value(production, 'Referrer-Policy')).toBe(
            'strict-origin-when-cross-origin'
        )
        expect(value(production, 'Cross-Origin-Opener-Policy')).toBe(
            'same-origin'
        )
        expect(value(production, 'Cross-Origin-Resource-Policy')).toBe(
            'same-origin'
        )
        expect(value(production, 'Strict-Transport-Security')).toContain(
            'max-age=31536000'
        )
        expect(value(production, 'Strict-Transport-Security')).not.toContain(
            'preload'
        )
    })

    it('denies every unused browser feature', () => {
        const policy = value(production, 'Permissions-Policy') ?? ''
        for (const feature of [
            'camera',
            'microphone',
            'geolocation',
            'payment',
        ]) {
            expect(policy).toContain(`${feature}=()`)
        }
    })

    it('keeps production indexable and hides dev from crawlers', () => {
        expect(value(production, 'X-Robots-Tag')).toBeUndefined()
        const dev = securityHeaders({ deployEnv: 'dev' })
        expect(value(dev, 'X-Robots-Tag')).toBe('noindex, nofollow')
    })
})

describe('content security policy', () => {
    const directive = (policy: string, name: string) =>
        policy
            .split('; ')
            .find(part => part.startsWith(`${name} `))
            ?.split(' ') ?? []
    const page = pagePolicy(undefined, [])

    it('sends the directives a <meta> policy cannot carry in the header', () => {
        const header = headerPolicy()
        expect(header).toContain("frame-ancestors 'none'")
        expect(header).toContain("object-src 'none'")
        expect(header).toContain("base-uri 'self'")
        expect(header).toContain('upgrade-insecure-requests')
    })

    it('leaves scripts to the page policy, which the header would otherwise intersect', () => {
        expect(headerPolicy()).not.toMatch(/(?:^|; )(?:default|script)-src /)
        expect(page).toContain("default-src 'self'")
        expect(page).toContain("object-src 'none'")
        expect(page).not.toContain('frame-ancestors')
    })

    it("allows the page's own inline scripts by hash and never all inline scripts", () => {
        const script = directive(pagePolicy(undefined, ['run()']), 'script-src')
        expect(script).toContain(scriptHash('run()'))
        expect(script).not.toContain("'unsafe-inline'")
        expect(script).not.toContain("'unsafe-eval'")
        expect(script.slice(0, 3)).toEqual([
            'script-src',
            "'self'",
            'https://connect.facebook.net',
        ])
    })

    it('always allows the Meta pixel snippet that runs after consent', () => {
        expect(directive(page, 'script-src')).toContain(
            scriptHash(metaPixelSnippet(SITE_SETTINGS.metaPixelId))
        )
    })

    it('lists a repeated inline script once', () => {
        const script = directive(
            pagePolicy(undefined, ['a', 'a']),
            'script-src'
        )
        expect(script.filter(token => token === scriptHash('a'))).toHaveLength(
            1
        )
    })

    it('allows only the Meta pixel loader as a third-party script', () => {
        const hosts = directive(page, 'script-src').filter(token =>
            token.startsWith('https:')
        )
        expect(hosts).toEqual(['https://connect.facebook.net'])
    })

    it('no longer mentions Turnstile and sets no frame-src', () => {
        for (const policy of [page, headerPolicy()]) {
            expect(policy).not.toContain('challenges.cloudflare.com')
            expect(policy).not.toContain('frame-src')
        }
    })

    it('lets the browser reach only itself, its blob URLs, the Meta pixel and the API origin', () => {
        const pixel = [
            'connect-src',
            "'self'",
            'blob:',
            'https://connect.facebook.net',
            'https://www.facebook.com',
        ]
        expect(directive(page, 'connect-src')).toEqual(pixel)
        const api = 'https://api.bishy.com.tr'
        expect(directive(pagePolicy(api, []), 'connect-src')).toEqual([
            ...pixel,
            api,
        ])
    })

    it('lets the pixel load its tracking image and carries no analytics host', () => {
        expect(directive(page, 'img-src')).toContain('https://www.facebook.com')
        expect(page).not.toContain('cloudflareinsights')
    })
})

describe('scriptHash', () => {
    it('is the CSP sha256 source of the exact script text', () => {
        const digest = createHash('sha256')
            .update('document.title="x"')
            .digest('base64')
        expect(scriptHash('document.title="x"')).toBe(`'sha256-${digest}'`)
    })
})

describe('contractHeaders', () => {
    it('keeps the query-filled contract out of caches and search results', () => {
        expect(contractHeaders()).toEqual([
            { key: 'Cache-Control', value: 'no-store' },
            { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ])
    })
})
