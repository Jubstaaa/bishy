import { describe, expect, it } from 'vitest'

import { contentSecurityPolicy, headerRules, renderHeaders } from './headers.ts'

const API_ORIGIN = 'https://api.example.test'

describe('security headers', () => {
    it('lets the page talk to itself and the API only', () => {
        const policy = contentSecurityPolicy(API_ORIGIN)
        expect(policy).toContain(`connect-src 'self' ${API_ORIGIN}`)
        expect(policy).toContain("script-src 'self'")
        expect(policy).toContain("frame-ancestors 'none'")
    })

    it('allows scripts from the app itself only', () => {
        expect(contentSecurityPolicy(API_ORIGIN)).toContain(
            "script-src 'self';"
        )
    })

    it('renders one block per source with indented header lines', () => {
        const text = renderHeaders(headerRules(API_ORIGIN))
        expect(text).toMatch(/^\/\*\n {2}Content-Security-Policy: /)
        expect(text.endsWith('\n')).toBe(true)
    })

    // A chunk an open tab asks for after a deploy no longer exists. Without a Worker the
    // assets fallback answers it with index.html and a 200, so a long-lived Cache-Control
    // on /assets/* would pin that HTML under the chunk's URL for a year. Assets keep the
    // platform default: revalidated with their ETag, a 304 when unchanged.
    it('leaves the hashed assets on the revalidating platform default', () => {
        expect(renderHeaders(headerRules(API_ORIGIN))).not.toContain(
            'immutable'
        )
    })

    it('keeps every app out of search engines', () => {
        expect(renderHeaders(headerRules(API_ORIGIN))).toContain(
            'X-Robots-Tag: noindex, nofollow'
        )
    })
})
