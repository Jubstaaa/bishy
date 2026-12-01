import { scriptHash } from '@bishy/app-config/headers'
import { THEME_BOOT_SCRIPT } from '@bishy/ui/theme-boot'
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
    it('forbids framing, plugins and foreign bases', () => {
        const policy = contentSecurityPolicy()
        expect(policy).toContain("frame-ancestors 'none'")
        expect(policy).toContain("object-src 'none'")
        expect(policy).toContain("base-uri 'self'")
        expect(policy).toContain('upgrade-insecure-requests')
    })

    it('reports against a script policy that allows only the theme boot script inline', () => {
        const script = strictScriptPolicy()
            .split('; ')
            .find(directive => directive.startsWith('script-src'))
        expect(script).not.toContain('unsafe-inline')
        expect(script).toBe(
            `script-src 'self' ${scriptHash(THEME_BOOT_SCRIPT)} https://connect.facebook.net`
        )
    })

    it('keeps the enforced script policy free of hashes so unsafe-inline still applies', () => {
        expect(contentSecurityPolicy()).not.toContain('sha256-')
    })

    it('allows only the Meta pixel loader as a third-party script', () => {
        const script =
            contentSecurityPolicy()
                .split('; ')
                .find(directive => directive.startsWith('script-src')) ?? ''
        const hosts = script
            .split(' ')
            .filter(token => token.startsWith('https:'))
        expect(hosts).toEqual(['https://connect.facebook.net'])
    })

    it('no longer mentions Turnstile and sets no frame-src', () => {
        for (const policy of [contentSecurityPolicy(), strictScriptPolicy()]) {
            expect(policy).not.toContain('challenges.cloudflare.com')
            expect(policy).not.toContain('frame-src')
        }
    })

    it('lets the browser reach only itself, the Meta pixel and the API origin', () => {
        const connect = (policy: string) =>
            policy.split('; ').find(part => part.startsWith('connect-src'))
        const pixel =
            "connect-src 'self' https://connect.facebook.net https://www.facebook.com"
        expect(connect(contentSecurityPolicy())).toBe(pixel)
        const api = 'https://api.bishy.com.tr'
        expect(connect(contentSecurityPolicy(api))).toBe(`${pixel} ${api}`)
        expect(connect(strictScriptPolicy(api))).toBe(`${pixel} ${api}`)
    })

    it('lets the pixel load its tracking image and carries no analytics host', () => {
        for (const policy of [contentSecurityPolicy(), strictScriptPolicy()]) {
            expect(policy).toContain('img-src')
            expect(policy).toContain('https://www.facebook.com')
            expect(policy).not.toContain('cloudflareinsights')
        }
    })

    it('puts the API origin in the policy that securityHeaders sends', () => {
        const headers = securityHeaders({
            apiOrigin: 'https://testapi.bishy.com.tr',
            deployEnv: 'dev',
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
