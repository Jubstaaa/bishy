import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'

import {
    contentSecurityPolicy,
    headerRules,
    renderHeaders,
    scriptHash,
} from './headers.ts'

const API_ORIGIN = 'https://api.example.test'

describe('security headers', () => {
    it('lets the page talk to itself and the API only', () => {
        const policy = contentSecurityPolicy(API_ORIGIN)
        expect(policy).toContain(`connect-src 'self' ${API_ORIGIN}`)
        expect(policy).toContain("script-src 'self'")
        expect(policy).toContain("frame-ancestors 'none'")
    })

    it('allows only the hashed inline scripts', () => {
        const script = 'document.title="x"'
        const digest = createHash('sha256').update(script).digest('base64')
        expect(scriptHash(script)).toBe(`'sha256-${digest}'`)
        expect(contentSecurityPolicy(API_ORIGIN, [script])).toContain(
            `script-src 'self' 'sha256-${digest}';`
        )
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

    it('keeps every app out of search engines', () => {
        expect(renderHeaders(headerRules(API_ORIGIN))).toContain(
            'X-Robots-Tag: noindex, nofollow'
        )
    })
})
