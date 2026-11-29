import type { Messages } from '@bishy/i18n'

export interface NavLink {
    href: string
    label: keyof Messages['nav']
}

export const HEADER_LINKS: readonly NavLink[] = [
    { href: '/', label: 'home' },
    { href: '/cashback', label: 'cashback' },
    { href: '/bishy-card', label: 'card' },
    { href: '/vpos', label: 'vpos' },
    { href: '/iletisim', label: 'contact' },
]

export const PRODUCT_LINKS: readonly NavLink[] = [
    { href: '/cashback', label: 'cashback' },
    { href: '/bishy-card', label: 'card' },
    { href: '/fees-and-limits', label: 'fees' },
    { href: '/vpos', label: 'vpos' },
    { href: '/pay-with-link', label: 'payLink' },
    { href: '/faq', label: 'faq' },
]

export const LEGAL_LINKS: readonly NavLink[] = [
    { href: '/todeb-hakem-heyeti', label: 'hakem' },
]
