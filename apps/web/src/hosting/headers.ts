import {
    type Header,
    type HeaderRule,
    scriptHash,
} from '@bishy/app-config/headers'
import { THEME_BOOT_SCRIPT } from '@bishy/ui/theme-boot'

import { CONTRACT_PATH } from '@/features/documents/contract'

export interface HeaderOptions {
    apiOrigin?: string
    deployEnv: 'dev' | 'production'
}

const PIXEL_SCRIPTS = 'https://connect.facebook.net'
const PIXEL_EVENTS = 'https://www.facebook.com'

const COMMON_DIRECTIVES = [
    "default-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "font-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: https: ${PIXEL_EVENTS}`,
]

function connectSrc(apiOrigin: string | undefined): string {
    return ["connect-src 'self'", PIXEL_SCRIPTS, PIXEL_EVENTS, apiOrigin]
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

export function contentSecurityPolicy(apiOrigin?: string): string {
    return [
        ...COMMON_DIRECTIVES,
        connectSrc(apiOrigin),
        `script-src 'self' 'unsafe-inline' ${PIXEL_SCRIPTS}`,
        'upgrade-insecure-requests',
    ].join('; ')
}

export function contractHeaders(): Header[] {
    return [
        { key: 'Cache-Control', value: 'no-store' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
    ]
}

export function headerRules(options: HeaderOptions): HeaderRule[] {
    return [
        { headers: securityHeaders(options), source: '/*' },
        { headers: immutableCacheHeaders(), source: '/_next/static/*' },
        { headers: immutableCacheHeaders(), source: '/media/*' },
        { headers: contractHeaders(), source: CONTRACT_PATH },
    ]
}

export function securityHeaders(options: HeaderOptions): Header[] {
    return [
        {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy(options.apiOrigin),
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
        `script-src 'self' ${scriptHash(THEME_BOOT_SCRIPT)} ${PIXEL_SCRIPTS}`,
    ].join('; ')
}

function immutableCacheHeaders(): Header[] {
    return [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ]
}
