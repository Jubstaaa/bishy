import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'

import { metaPixelSnippet } from '@/features/consent/metaPixelEvents'
import { CONTRACT_PATH } from '@/features/documents/contract'
import { SITE_SETTINGS } from '@/site/siteSettings'

import {
    contentSecurityPolicy,
    contractHeaders,
    headerRules,
    NOT_FOUND_ROUTE,
    scriptHash,
    securityHeaders,
} from './headers'

const CSP = 'Content-Security-Policy'

const value = (headers: ReturnType<typeof securityHeaders>, key: string) =>
    headers.find(header => header.key === key)?.value

describe('securityHeaders', () => {
    const production = securityHeaders({ deployEnv: 'production', pages: [] })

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
        const dev = securityHeaders({ deployEnv: 'dev', pages: [] })
        expect(value(dev, 'X-Robots-Tag')).toBe('noindex, nofollow')
    })
})

describe('content security policy', () => {
    const scriptSrc = (policy: string) =>
        policy
            .split('; ')
            .find(directive => directive.startsWith('script-src'))
            ?.split(' ') ?? []

    it('forbids framing, plugins and foreign bases', () => {
        const policy = contentSecurityPolicy(undefined, [])
        expect(policy).toContain("frame-ancestors 'none'")
        expect(policy).toContain("object-src 'none'")
        expect(policy).toContain("base-uri 'self'")
        expect(policy).toContain('upgrade-insecure-requests')
    })

    it("allows the page's own inline scripts by hash and never all inline scripts", () => {
        const script = scriptSrc(contentSecurityPolicy(undefined, ['run()']))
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
        expect(scriptSrc(contentSecurityPolicy(undefined, []))).toContain(
            scriptHash(metaPixelSnippet(SITE_SETTINGS.metaPixelId))
        )
    })

    it('lists a repeated inline script once', () => {
        const script = scriptSrc(contentSecurityPolicy(undefined, ['a', 'a']))
        expect(script.filter(token => token === scriptHash('a'))).toHaveLength(
            1
        )
    })

    it('allows only the Meta pixel loader as a third-party script', () => {
        const hosts = scriptSrc(contentSecurityPolicy(undefined, [])).filter(
            token => token.startsWith('https:')
        )
        expect(hosts).toEqual(['https://connect.facebook.net'])
    })

    it('no longer mentions Turnstile and sets no frame-src', () => {
        const policy = contentSecurityPolicy(undefined, [])
        expect(policy).not.toContain('challenges.cloudflare.com')
        expect(policy).not.toContain('frame-src')
    })

    it('lets the browser reach only itself, the Meta pixel and the API origin', () => {
        const connect = (policy: string) =>
            policy.split('; ').find(part => part.startsWith('connect-src'))
        const pixel =
            "connect-src 'self' https://connect.facebook.net https://www.facebook.com"
        expect(connect(contentSecurityPolicy(undefined, []))).toBe(pixel)
        const api = 'https://api.bishy.com.tr'
        expect(connect(contentSecurityPolicy(api, []))).toBe(`${pixel} ${api}`)
    })

    it('lets the pixel load its tracking image and carries no analytics host', () => {
        const policy = contentSecurityPolicy(undefined, [])
        expect(policy).toContain('img-src')
        expect(policy).toContain('https://www.facebook.com')
        expect(policy).not.toContain('cloudflareinsights')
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

describe('headerRules', () => {
    const pages = [
        { inlineScripts: ['home()'], route: '/' },
        { inlineScripts: ['missing()'], route: NOT_FOUND_ROUTE },
        { inlineScripts: ['contract()'], route: CONTRACT_PATH },
    ]
    const rules = headerRules({
        apiOrigin: 'https://testapi.bishy.com.tr',
        deployEnv: 'dev',
        pages,
    })
    const rule = (source: string) =>
        rules.find(candidate => candidate.source === source)
    const policy = (source: string) =>
        rule(source)?.headers.find(header => header.key === CSP)?.value ?? ''

    it('sends one enforced policy, with the API origin, and no report-only copy', () => {
        const all = rule('/*')?.headers.map(header => header.key)
        expect(all?.filter(key => key.startsWith(CSP))).toEqual([CSP])
        expect(policy('/*')).toContain('https://testapi.bishy.com.tr')
    })

    it('covers the 404 page, served on any unknown path, with the catch-all policy', () => {
        expect(policy('/*')).toContain(scriptHash('missing()'))
        expect(rule(NOT_FOUND_ROUTE)).toBeUndefined()
    })

    it('replaces the catch-all policy on each page with one listing its own scripts', () => {
        expect(rules[0]?.source).toBe('/*')
        expect(rule('/')?.detach).toEqual([CSP])
        expect(policy('/')).toContain(scriptHash('home()'))
        expect(policy('/')).not.toContain(scriptHash('missing()'))
    })

    it('keeps one rule per path, so the contract page carries its policy and its cache headers', () => {
        const sources = rules.map(candidate => candidate.source)
        expect(new Set(sources).size).toBe(sources.length)
        expect(policy(CONTRACT_PATH)).toContain(scriptHash('contract()'))
        expect(rule(CONTRACT_PATH)?.headers).toEqual(
            expect.arrayContaining(contractHeaders())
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
