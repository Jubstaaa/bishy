export interface Redirect {
    destination: string
    permanent: boolean
    source: string
}

const LEGACY_LOCALES = ['tr', 'en'] as const

const LEGACY_PAGES: readonly (readonly [string, string])[] = [
    ['/contact', '/iletisim'],
    ['/terms/kvkk', '/kvkk'],
    ['/terms/cookie-policy', '/cerez-politikasi'],
    ['/terms/usage-agreement', '/kullanim-sozlesmesi'],
    ['/terms/privacy-policy', '/aydinlatma-metni'],
]

export const redirects: readonly Redirect[] = [
    ...LEGACY_LOCALES.flatMap(locale =>
        LEGACY_PAGES.map(([source, destination]): Redirect => ({
            destination,
            permanent: true,
            source: `/${locale}${source}`,
        }))
    ),
    ...LEGACY_LOCALES.flatMap((locale): Redirect[] => [
        { destination: '/', permanent: true, source: `/${locale}` },
        {
            destination: '/:path*',
            permanent: true,
            source: `/${locale}/:path*`,
        },
    ]),
]
