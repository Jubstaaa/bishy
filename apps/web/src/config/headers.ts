export interface Header {
    key: string
    value: string
}

export interface HeaderOptions {
    deployEnv: 'dev' | 'production'
    development: boolean
}

const TURNSTILE = 'https://challenges.cloudflare.com'
const BEACON = 'https://static.cloudflareinsights.com'

const COMMON_DIRECTIVES = [
    "default-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    `frame-src ${TURNSTILE}`,
    "font-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "connect-src 'self' https://cloudflareinsights.com",
]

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
    'publickey-credentials-get',
    'usb',
].map(feature => `${feature}=()`)

export function contentSecurityPolicy({
    development,
}: Pick<HeaderOptions, 'development'>): string {
    const script = ["'self'", "'unsafe-inline'", TURNSTILE, BEACON]
    if (development) {
        script.push("'unsafe-eval'")
    }
    return [
        ...COMMON_DIRECTIVES,
        `script-src ${script.join(' ')}`,
        ...(development ? [] : ['upgrade-insecure-requests']),
    ].join('; ')
}

export function contractHeaders(): Header[] {
    return [
        { key: 'Cache-Control', value: 'no-store' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
    ]
}

export function mediaCacheHeaders(): Header[] {
    return [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ]
}

export function securityHeaders(options: HeaderOptions): Header[] {
    return [
        {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy(options),
        },
        {
            key: 'Content-Security-Policy-Report-Only',
            value: strictScriptPolicy(),
        },
        {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
        },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: PERMISSIONS.join(', ') },
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        ...(options.deployEnv === 'dev'
            ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
            : []),
    ]
}

export function strictScriptPolicy(): string {
    return [
        ...COMMON_DIRECTIVES,
        `script-src 'self' ${TURNSTILE} ${BEACON}`,
    ].join('; ')
}
