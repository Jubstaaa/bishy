import type { Plugin } from 'vite'

export interface AppCapabilities {
    qrScanner?: boolean
}

export interface Header {
    key: string
    value: string
}

export interface HeaderRule {
    headers: Header[]
    source: string
}

const FEATURES = [
    'accelerometer',
    'autoplay',
    'camera',
    'display-capture',
    'geolocation',
    'gyroscope',
    'magnetometer',
    'microphone',
    'payment',
    'publickey-credentials-get',
    'usb',
]

export function baseSecurityHeaders(
    capabilities: AppCapabilities = {}
): Header[] {
    return [
        {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
        },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        {
            key: 'Permissions-Policy',
            value: permissionsPolicy(capabilities),
        },
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
    ]
}

export function contentSecurityPolicy(
    apiOrigin: string,
    { qrScanner = false }: AppCapabilities = {}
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
        "media-src 'self' blob: https:",
        `connect-src 'self' ${apiOrigin}`,
        qrScanner
            ? "script-src 'self' 'wasm-unsafe-eval'"
            : "script-src 'self'",
        'upgrade-insecure-requests',
    ].join('; ')
}

export function headerRules(
    apiOrigin: string,
    capabilities: AppCapabilities = {}
): HeaderRule[] {
    return [
        {
            headers: [
                {
                    key: 'Content-Security-Policy',
                    value: contentSecurityPolicy(apiOrigin, capabilities),
                },
                ...baseSecurityHeaders(capabilities),
                { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
            ],
            source: '/*',
        },
        {
            headers: [{ key: 'Cache-Control', value: 'no-store' }],
            source: '/pluginWebUpdateNotice/web_version_by_plugin.json',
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

export function securityHeaders(
    apiUrl: string,
    capabilities: AppCapabilities = {}
): Plugin {
    return {
        apply: 'build',
        generateBundle() {
            this.emitFile({
                fileName: '_headers',
                source: renderHeaders(
                    headerRules(new URL(apiUrl).origin, capabilities)
                ),
                type: 'asset',
            })
        },
        name: 'bishy-security-headers',
    }
}

function permissionsPolicy({ qrScanner = false }: AppCapabilities): string {
    return FEATURES.map(
        feature =>
            `${feature}=(${qrScanner && feature === 'camera' ? 'self' : ''})`
    ).join(', ')
}
