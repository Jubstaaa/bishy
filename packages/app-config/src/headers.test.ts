import { describe, expect, it } from 'vitest'

import {
    contentSecurityPolicy,
    headerRules,
    renderHeaders,
    securityHeaders,
} from './headers.ts'

const API_ORIGIN = 'https://api.example.test'
const QR_SCANNER = { qrScanner: true }

function emittedHeaders(plugin: ReturnType<typeof securityHeaders>): string {
    let source = ''
    const emitFile = (file: { source: string }) => {
        source = file.source
    }
    Reflect.apply(plugin.generateBundle as () => void, { emitFile }, [])
    return source
}

function permissionsPolicy(text: string): string {
    return /Permissions-Policy: (?<policy>.*)/u.exec(text)?.groups?.policy ?? ''
}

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

    it('leaves chunks on ETag revalidation, so a removed chunk is never cached for a year', () => {
        expect(renderHeaders(headerRules(API_ORIGIN))).not.toContain(
            'immutable'
        )
    })

    it('keeps every app out of search engines', () => {
        expect(renderHeaders(headerRules(API_ORIGIN))).toContain(
            'X-Robots-Tag: noindex, nofollow'
        )
    })

    it('denies the camera and WebAssembly to apps that do not scan', () => {
        const text = renderHeaders(headerRules(API_ORIGIN))
        expect(permissionsPolicy(text)).toContain('camera=()')
        expect(text).not.toContain('wasm-unsafe-eval')
    })

    it('lets the QR scanner open the camera on its own origin only', () => {
        const policy = permissionsPolicy(
            renderHeaders(headerRules(API_ORIGIN, QR_SCANNER))
        )
        expect(policy).toContain('camera=(self)')
        expect(policy).toContain('microphone=()')
        expect(policy.match(/=\(self\)/gu)).toHaveLength(1)
    })

    it('lets the QR scanner compile its WebAssembly decoder', () => {
        expect(contentSecurityPolicy(API_ORIGIN, QR_SCANNER)).toContain(
            "script-src 'self' 'wasm-unsafe-eval';"
        )
    })

    it('emits the scanner permissions into the built _headers file', () => {
        const text = emittedHeaders(
            securityHeaders(`${API_ORIGIN}/v1`, QR_SCANNER)
        )
        expect(text).toContain(`connect-src 'self' ${API_ORIGIN};`)
        expect(permissionsPolicy(text)).toContain('camera=(self)')
        expect(text).toContain("'wasm-unsafe-eval'")
    })
})
