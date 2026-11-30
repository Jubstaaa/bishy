import type { Messages } from '@bishy/i18n'

import { SITE_SETTINGS } from '@/config/siteSettings'

export interface NavLink {
    href: string
    label: FooterKey | NavKey
}
export interface NavMenu {
    label: NavKey
    links: readonly NavLink[]
}

type FooterKey = `footer.${Extract<keyof Messages['footer'], string>}`

type NavKey = `nav.${Extract<keyof Messages['nav'], string>}`

export const HEADER_MENUS: readonly NavMenu[] = [
    {
        label: 'nav.individual',
        links: [
            { href: '/bishy-card', label: 'nav.card' },
            { href: '/cashback', label: 'nav.cashback' },
        ],
    },
    {
        label: 'nav.corporate',
        links: [
            { href: '/vpos', label: 'nav.vpos' },
            { href: '/pay-with-link', label: 'nav.payLink' },
        ],
    },
]

export const POS_APPLY_HREF = '/vpos'

export interface FooterColumn {
    heading: 'footer.legal' | 'nav.corporate' | 'nav.individual'
    links: readonly NavLink[]
}

export const FOOTER_SERVICES: readonly NavLink[] = [
    { href: '/about-us', label: 'nav.about' },
    { href: '/faq', label: 'nav.faq' },
    { href: '/blogs', label: 'nav.blog' },
    { href: '/press-releases', label: 'nav.press' },
    { href: '/social-responsibility-projects', label: 'nav.projects' },
    { href: '/iletisim', label: 'nav.contact' },
]

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
    {
        heading: 'nav.individual',
        links: [
            { href: '/cashback', label: 'nav.cashback' },
            { href: '/bishy-card', label: 'nav.card' },
            { href: '/fees-and-limits', label: 'nav.fees' },
        ],
    },
    {
        heading: 'nav.corporate',
        links: [
            { href: '/vpos', label: 'nav.vpos' },
            { href: '/pay-with-link', label: 'nav.payLink' },
        ],
    },
    {
        heading: 'footer.legal',
        links: [
            { href: '/kvkk', label: 'footer.kvkk' },
            { href: '/cerez-politikasi', label: 'footer.cookie' },
            { href: '/aydinlatma-metni', label: 'footer.privacy' },
            {
                href: '/complaint-and-satisfaction-policy',
                label: 'footer.complaint',
            },
            { href: '/information-security', label: 'footer.security' },
            { href: '/kullanim-sozlesmesi', label: 'footer.usage' },
            { href: '/todeb-hakem-heyeti', label: 'nav.hakem' },
        ],
    },
]

const SOCIAL_ORDER = [
    { footer: 'icon-[logos--facebook] size-8', name: 'Facebook' },
    { footer: 'icon-[skill-icons--instagram] size-8', name: 'Instagram' },
    {
        footer: 'icon-[bi--twitter-x] size-6',
        frame: 'flex size-8 items-center justify-center rounded-full bg-white text-black',
        name: 'X',
    },
    { footer: 'icon-[skill-icons--linkedin] size-8', name: 'LinkedIn' },
    { footer: 'icon-[logos--youtube-icon] size-8', name: 'YouTube' },
] as const

export const SOCIAL_LINKS = SOCIAL_ORDER.flatMap(item => {
    const profile = SITE_SETTINGS.socialProfiles.find(
        candidate => candidate.name === item.name
    )
    return profile ? [{ ...item, href: profile.url }] : []
})
