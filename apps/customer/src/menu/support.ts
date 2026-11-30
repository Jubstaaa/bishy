import { Headphones01, HelpCircle } from '@untitledui/icons'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const supportEntries: MenuEntry[] = [
    {
        areas: ['menu'],
        description: t('customer.faq.menuDescription'),
        icon: HelpCircle,
        id: 'faq',
        label: t('customer.faq.title'),
        to: '/faq',
    },
    {
        areas: ['menu'],
        description: t('customer.support.menuDescription'),
        icon: Headphones01,
        id: 'support',
        label: t('customer.support.title'),
        to: '/support',
    },
]
