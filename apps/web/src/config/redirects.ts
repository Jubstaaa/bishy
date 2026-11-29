export interface Redirect {
    destination: string
    permanent: boolean
    source: string
}

const LEGACY_LOCALES = ['tr', 'en'] as const

const LEGACY_PAGES: readonly (readonly [string, string])[] = [
    ['/contact', '/iletisim'],
    ['/money-transfer', '/'],
    ['/cookie-policy', '/cerez-politikasi'],
    ['/usage-agreement', '/kullanim-sozlesmesi'],
    ['/privacy-policy', '/aydinlatma-metni'],
    [
        '/minted-docs/gizlilik-ve-cerez-politikasi',
        '/docs/gizlilik-ve-cerez-politikasi',
    ],
    [
        '/minted-docs/mesafeli-satis-sozlesmesi',
        '/docs/mesafeli-satis-sozlesmesi',
    ],
    ['/minted-docs/uyelik-sozlesmesi', '/docs/uyelik-sozlesmesi'],
]

export const redirects: readonly Redirect[] = [
    ...['', ...LEGACY_LOCALES.map(locale => `/${locale}`)].flatMap(prefix =>
        LEGACY_PAGES.map(([source, destination]): Redirect => ({
            destination,
            permanent: true,
            source: `${prefix}${source}`,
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
