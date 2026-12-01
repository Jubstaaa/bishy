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
        expect(text).toContain(
            '\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n'
        )
        expect(text.endsWith('\n')).toBe(true)
    })

    it('detaches inherited headers before setting the rule headers', () => {
        const text = renderHeaders([
            {
                detach: ['Content-Security-Policy'],
                headers: [{ key: 'Content-Security-Policy', value: 'x' }],
                source: '/page',
            },
        ])
        expect(text).toBe(
            '/page\n  ! Content-Security-Policy\n  Content-Security-Policy: x\n'
        )
    })

    it('keeps every app out of search engines', () => {
        expect(renderHeaders(headerRules(API_ORIGIN))).toContain(
            'X-Robots-Tag: noindex, nofollow'
        )
    })
})
