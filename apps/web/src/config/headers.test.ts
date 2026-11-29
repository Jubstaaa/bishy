import { describe, expect, it } from 'vitest'

import {
    contentSecurityPolicy,
    contractHeaders,
    securityHeaders,
    strictScriptPolicy,
} from './headers'

const value = (headers: ReturnType<typeof securityHeaders>, key: string) =>
    headers.find(header => header.key === key)?.value

describe('securityHeaders', () => {
    const production = securityHeaders({
        deployEnv: 'production',
        development: false,
    })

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
        const dev = securityHeaders({ deployEnv: 'dev', development: false })
        expect(value(dev, 'X-Robots-Tag')).toBe('noindex, nofollow')
    })
})

describe('content security policy', () => {
    it('forbids framing, plugins and foreign bases', () => {
        const policy = contentSecurityPolicy({ development: false })
        expect(policy).toContain("frame-ancestors 'none'")
        expect(policy).toContain("object-src 'none'")
        expect(policy).toContain("base-uri 'self'")
        expect(policy).toContain('upgrade-insecure-requests')
    })

    it('allows eval only while developing', () => {
        expect(contentSecurityPolicy({ development: false })).not.toContain(
            'unsafe-eval'
        )
        expect(contentSecurityPolicy({ development: true })).toContain(
            'unsafe-eval'
        )
    })

    it('reports against a script policy without inline scripts', () => {
        const script = strictScriptPolicy()
            .split('; ')
            .find(directive => directive.startsWith('script-src'))
        expect(script).not.toContain('unsafe-inline')
        expect(script).toMatch(/^script-src 'self' https:/)
    })

    it('allows only the analytics beacon as a third-party script', () => {
        const script =
            contentSecurityPolicy({ development: false })
                .split('; ')
                .find(directive => directive.startsWith('script-src')) ?? ''
        const hosts = script
            .split(' ')
            .filter(token => token.startsWith('https:'))
        expect(hosts).toEqual(['https://static.cloudflareinsights.com'])
    })

    it('no longer mentions Turnstile and sets no frame-src', () => {
        for (const policy of [
            contentSecurityPolicy({ development: false }),
            strictScriptPolicy(),
        ]) {
            expect(policy).not.toContain('challenges.cloudflare.com')
            expect(policy).not.toContain('frame-src')
        }
    })

    it('lets the browser reach only itself, the beacon and the API origin', () => {
        const connect = (policy: string) =>
            policy.split('; ').find(part => part.startsWith('connect-src'))
        expect(connect(contentSecurityPolicy({ development: false }))).toBe(
            "connect-src 'self' https://cloudflareinsights.com"
        )
        const api = 'https://api.bishy.com.tr'
        expect(
            connect(
                contentSecurityPolicy({ apiOrigin: api, development: false })
            )
        ).toBe(`connect-src 'self' https://cloudflareinsights.com ${api}`)
        expect(connect(strictScriptPolicy(api))).toBe(
            `connect-src 'self' https://cloudflareinsights.com ${api}`
        )
    })

    it('puts the API origin in the policy that securityHeaders sends', () => {
        const headers = securityHeaders({
            apiOrigin: 'https://testapi.bishy.com.tr',
            deployEnv: 'dev',
            development: false,
        })
        expect(value(headers, 'Content-Security-Policy')).toContain(
            'https://testapi.bishy.com.tr'
        )
        expect(value(headers, 'Content-Security-Policy-Report-Only')).toContain(
            'https://testapi.bishy.com.tr'
        )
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
