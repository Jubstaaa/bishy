import type { Locale } from '@bishy/i18n'

const ENGLISH_PREFIX = '/en'

export const BILINGUAL_PATHS: readonly string[] = [
    '/',
    '/about-us',
    '/bishy-card',
    '/cashback',
    '/faq',
    '/fees-and-limits',
    '/iletisim',
    '/pay-with-link',
    '/todeb-hakem-heyeti',
    '/vpos',
]

export function documentLocale(): Locale {
    return typeof document !== 'undefined' &&
        document.documentElement.lang === 'en'
        ? 'en'
        : 'tr'
}

export function isBilingual(path: string): boolean {
    return BILINGUAL_PATHS.includes(pathOnly(path))
}

export function localePath(locale: Locale, path: string): string {
    if (locale === 'tr' || !isBilingual(path)) return path
    return path.startsWith('/#') || path === '/'
        ? `${ENGLISH_PREFIX}${path.slice(1)}`
        : `${ENGLISH_PREFIX}${path}`
}

export function unlocalizedPath(pathname: string): string {
    if (pathname === ENGLISH_PREFIX) return '/'
    return pathname.startsWith(`${ENGLISH_PREFIX}/`)
        ? pathname.slice(ENGLISH_PREFIX.length)
        : pathname
}

function pathOnly(path: string): string {
    return path.split('#')[0] || '/'
}
