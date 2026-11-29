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

    it('allows only Turnstile and the analytics beacon as third-party scripts', () => {
        const script =
            contentSecurityPolicy({ development: false })
                .split('; ')
                .find(directive => directive.startsWith('script-src')) ?? ''
        const hosts = script
            .split(' ')
            .filter(token => token.startsWith('https:'))
        expect(hosts).toEqual([
            'https://challenges.cloudflare.com',
            'https://static.cloudflareinsights.com',
        ])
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
