import type { Messages } from '@bishy/i18n'

export interface NavLink {
    href: string
    label: keyof Messages['nav']
}

export const HEADER_LINKS: readonly NavLink[] = [
    { href: '/', label: 'home' },
    { href: '/bishy-card', label: 'card' },
    { href: '/iletisim', label: 'contact' },
]

export const PRODUCT_LINKS: readonly NavLink[] = [
    { href: '/bishy-card', label: 'card' },
]
