import type { Header, HeaderRule } from '@bishy/app-config/headers'

import { createHash } from 'node:crypto'

import { metaPixelSnippet } from '@/features/consent/metaPixelEvents'
import { CONTRACT_PATH } from '@/features/documents/contract'
import { SITE_SETTINGS } from '@/site/siteSettings'

import type { ExportedPage } from './exportedPage'

export interface HeaderOptions {
    apiOrigin?: string
    deployEnv: 'dev' | 'production'
    pages: readonly ExportedPage[]
}

export const NOT_FOUND_ROUTE = '/404'
const CSP = 'Content-Security-Policy'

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

export function contentSecurityPolicy(
    apiOrigin: string | undefined,
    inlineScripts: readonly string[]
): string {
    return [
        ...COMMON_DIRECTIVES,
        connectSrc(apiOrigin),
        scriptSrc(inlineScripts),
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
        ...options.pages
            .filter(page => page.route !== NOT_FOUND_ROUTE)
            .map(page => pageRule(page, options.apiOrigin)),
    ]
}

export function scriptHash(source: string): string {
    return `'sha256-${createHash('sha256').update(source).digest('base64')}'`
}

export function securityHeaders(options: HeaderOptions): Header[] {
    const notFound = options.pages.find(page => page.route === NOT_FOUND_ROUTE)
    return [
        policyHeader(options.apiOrigin, notFound?.inlineScripts ?? []),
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

function immutableCacheHeaders(): Header[] {
    return [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ]
}

function pageRule(
    page: ExportedPage,
    apiOrigin: string | undefined
): HeaderRule {
    return {
        detach: [CSP],
        headers: [
            policyHeader(apiOrigin, page.inlineScripts),
            ...(page.route === CONTRACT_PATH ? contractHeaders() : []),
        ],
        source: page.route,
    }
}

function policyHeader(
    apiOrigin: string | undefined,
    inlineScripts: readonly string[]
): Header {
    return { key: CSP, value: contentSecurityPolicy(apiOrigin, inlineScripts) }
}

function scriptSrc(inlineScripts: readonly string[]): string {
    const runtimeScripts = [metaPixelSnippet(SITE_SETTINGS.metaPixelId)]
    const hashes = new Set(
        [...inlineScripts, ...runtimeScripts].map(script => scriptHash(script))
    )
    return ["script-src 'self'", PIXEL_SCRIPTS, ...hashes].join(' ')
}
