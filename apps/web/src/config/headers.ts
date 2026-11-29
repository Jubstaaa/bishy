export interface Header {
    key: string
    value: string
}

export interface HeaderOptions {
    apiOrigin?: string
    deployEnv: 'dev' | 'production'
    development: boolean
}

type PolicyOptions = Pick<HeaderOptions, 'apiOrigin' | 'development'>

const BEACON = 'https://static.cloudflareinsights.com'

const COMMON_DIRECTIVES = [
    "default-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "font-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
]

function connectSrc(apiOrigin: string | undefined): string {
    return ["connect-src 'self'", 'https://cloudflareinsights.com', apiOrigin]
        .filter(source => source !== undefined)
        .join(' ')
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
    'publickey-credentials-get',
    'usb',
].map(feature => `${feature}=()`)

export function contentSecurityPolicy({
    apiOrigin,
    development,
}: PolicyOptions): string {
    const script = ["'self'", "'unsafe-inline'", BEACON]
    if (development) {
        script.push("'unsafe-eval'")
    }
    return [
        ...COMMON_DIRECTIVES,
        connectSrc(apiOrigin),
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
            value: strictScriptPolicy(options.apiOrigin),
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

export function strictScriptPolicy(apiOrigin?: string): string {
    return [
        ...COMMON_DIRECTIVES,
        connectSrc(apiOrigin),
        `script-src 'self' ${BEACON}`,
    ].join('; ')
}
