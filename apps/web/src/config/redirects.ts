export interface Redirect {
    destination: string
    source: string
}

const LEGACY_LOCALES = ['tr', 'en'] as const
const PREFIXES = ['', ...LEGACY_LOCALES.map(locale => `/${locale}`)]

const LEGACY_PAGES: readonly (readonly [string, string])[] = [
    ['/contact', '/iletisim'],
    ['/money-transfer', '/'],
    ['/cookie-policy', '/cerez-politikasi'],
    ['/usage-agreement', '/kullanim-sozlesmesi'],
    ['/privacy-policy', '/aydinlatma-metni'],
]

export const redirects: readonly Redirect[] = [
    ...PREFIXES.flatMap(prefix =>
        LEGACY_PAGES.map(([source, destination]): Redirect => ({
            destination,
            source: `${prefix}${source}`,
        }))
    ),
    ...LEGACY_LOCALES.map((locale): Redirect => ({
        destination: '/',
        source: `/${locale}`,
    })),
    ...PREFIXES.map((prefix): Redirect => ({
        destination: '/docs/:splat',
        source: `${prefix}/minted-docs/*`,
    })),
    ...LEGACY_LOCALES.map((locale): Redirect => ({
        destination: '/:splat',
        source: `/${locale}/*`,
    })),
]
