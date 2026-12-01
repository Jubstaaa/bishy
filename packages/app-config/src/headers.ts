import type { Plugin } from 'vite'

import { createHash } from 'node:crypto'

export interface Header {
    key: string
    value: string
}

export interface HeaderRule {
    headers: Header[]
    source: string
}

const PERMISSIONS = [
    'accelerometer',
    'autoplay',
    'camera',
    'display-capture',
    'geolocation',
    'gyroscope',
    'magnetometer',
    'microphone',
    'payment',
    'usb',
]
    .map(feature => `${feature}=()`)
    .join(', ')

export function contentSecurityPolicy(
    apiOrigin: string,
    inlineScripts: readonly string[] = []
): string {
    return [
        "default-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
        "font-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob: https:",
        `connect-src 'self' ${apiOrigin}`,
        ["script-src 'self'", ...inlineScripts.map(scriptHash)].join(' '),
        'upgrade-insecure-requests',
    ].join('; ')
}

export function headerRules(
    apiOrigin: string,
    inlineScripts: readonly string[] = []
): HeaderRule[] {
    return [
        {
            headers: [
                {
                    key: 'Content-Security-Policy',
                    value: contentSecurityPolicy(apiOrigin, inlineScripts),
                },
                {
                    key: 'Strict-Transport-Security',
                    value: 'max-age=31536000; includeSubDomains',
                },
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                {
                    key: 'Referrer-Policy',
                    value: 'strict-origin-when-cross-origin',
                },
                { key: 'Permissions-Policy', value: PERMISSIONS },
                { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
                { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
                { key: 'X-Frame-Options', value: 'DENY' },
                { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
            ],
            source: '/*',
        },
        {
            headers: [
                {
                    key: 'Cache-Control',
                    value: 'public, max-age=31536000, immutable',
                },
            ],
            source: '/assets/*',
        },
    ]
}

export function renderHeaders(rules: readonly HeaderRule[]): string {
    return rules
        .map(({ headers, source }) =>
            [
                source,
                ...headers.map(({ key, value }) => `  ${key}: ${value}`),
            ].join('\n')
        )
        .join('\n\n')
        .concat('\n')
}

export function scriptHash(source: string): string {
    return `'sha256-${createHash('sha256').update(source).digest('base64')}'`
}

export function securityHeaders(
    apiUrl: string,
    inlineScripts: readonly string[]
): Plugin {
    return {
        apply: 'build',
        generateBundle() {
            this.emitFile({
                fileName: '_headers',
                source: renderHeaders(
                    headerRules(new URL(apiUrl).origin, inlineScripts)
                ),
                type: 'asset',
            })
        },
        name: 'bishy-security-headers',
    }
}
