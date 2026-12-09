import { legalDocuments } from '@bishy/content/slugs'

import { localePath } from '@/i18n/locale-path'

export interface Redirect {
    destination: string
    source: string
}

const LEGACY_PAGES: readonly (readonly [string, string])[] = [
    ['/contact', '/iletisim'],
    ['/money-transfer', '/'],
    ['/cookie-policy', '/cerez-politikasi'],
    ['/usage-agreement', '/kullanim-sozlesmesi'],
    ['/privacy-policy', '/aydinlatma-metni'],
]

const TURKISH_ONLY_SECTIONS = [
    '/blogs',
    '/press-releases',
    '/social-responsibility-projects',
] as const

const legacy = (prefix: string, toEnglish: boolean): Redirect[] =>
    LEGACY_PAGES.map(([source, destination]) => ({
        destination: toEnglish ? localePath('en', destination) : destination,
        source: `${prefix}${source}`,
    }))

const minted = (prefix: string): Redirect => ({
    destination: '/docs/:splat',
    source: `${prefix}/minted-docs/*`,
})

export const redirects: readonly Redirect[] = [
    ...legacy('', false),
    ...legacy('/tr', false),
    ...legacy('/en', true),
    { destination: '/', source: '/tr' },
    ...TURKISH_ONLY_SECTIONS.map(path => ({
        destination: path,
        source: `/en${path}`,
    })),
    ...legalDocuments.map(document => ({
        destination: `/${document.slug}`,
        source: `/en/${document.slug}`,
    })),
    ...['', '/tr', '/en'].map(minted),
    ...TURKISH_ONLY_SECTIONS.map(path => ({
        destination: `${path}/:splat`,
        source: `/en${path}/*`,
    })),
    { destination: '/docs/:splat', source: '/en/docs/*' },
    { destination: '/:splat', source: '/tr/*' },
]
