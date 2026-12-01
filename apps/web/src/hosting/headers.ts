import type { Header, HeaderRule } from '@bishy/app-config/headers'

import { createHash } from 'node:crypto'

import { metaPixelSnippet } from '@/features/consent/metaPixelEvents'
import { CONTRACT_PATH } from '@/features/documents/contract'
import { SITE_SETTINGS } from '@/site/siteSettings'

export interface HeaderOptions {
    deployEnv: 'dev' | 'production'
}

const PIXEL_SCRIPTS = 'https://connect.facebook.net'
const PIXEL_EVENTS = 'https://www.facebook.com'
const NO_PLUGINS = "object-src 'none'"
const OWN_BASE = "base-uri 'self'"

const PAGE_DIRECTIVES = [
    "default-src 'self'",
    NO_PLUGINS,
    OWN_BASE,
    "form-action 'self'",
    "font-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: https: ${PIXEL_EVENTS}`,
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

export function contractHeaders(): Header[] {
    return [
        { key: 'Cache-Control', value: 'no-store' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
    ]
}

export function headerPolicy(): string {
    return [
        "frame-ancestors 'none'",
        NO_PLUGINS,
        OWN_BASE,
        'upgrade-insecure-requests',
    ].join('; ')
}

export function headerRules(options: HeaderOptions): HeaderRule[] {
    return [
        { headers: securityHeaders(options), source: '/*' },
        { headers: immutableCacheHeaders(), source: '/_next/static/*' },
        { headers: immutableCacheHeaders(), source: '/media/*' },
        { headers: contractHeaders(), source: CONTRACT_PATH },
    ]
}

export function pagePolicy(
    apiOrigin: string | undefined,
    inlineScripts: readonly string[]
): string {
    return [
        ...PAGE_DIRECTIVES,
        connectSrc(apiOrigin),
        scriptSrc(inlineScripts),
    ].join('; ')
}

export function scriptHash(source: string): string {
    return `'sha256-${createHash('sha256').update(source).digest('base64')}'`
}

export function securityHeaders(options: HeaderOptions): Header[] {
    return [
        { key: 'Content-Security-Policy', value: headerPolicy() },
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

function connectSrc(apiOrigin: string | undefined): string {
    return ["connect-src 'self'", PIXEL_SCRIPTS, PIXEL_EVENTS, apiOrigin]
        .filter(source => source !== undefined)
        .join(' ')
}

function immutableCacheHeaders(): Header[] {
    return [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ]
}

function scriptSrc(inlineScripts: readonly string[]): string {
    const runtimeScripts = [metaPixelSnippet(SITE_SETTINGS.metaPixelId)]
    const hashes = new Set(
        [...inlineScripts, ...runtimeScripts].map(script => scriptHash(script))
    )
    return ["script-src 'self'", PIXEL_SCRIPTS, ...hashes].join(' ')
}
