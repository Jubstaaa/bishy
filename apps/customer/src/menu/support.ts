import { CircleHelp, Headphones } from 'lucide-react'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const supportEntries: MenuEntry[] = [
    {
        areas: ['menu'],
        description: t('customer.faq.menuDescription'),
        icon: CircleHelp,
        id: 'faq',
        label: t('customer.faq.title'),
        to: '/faq',
    },
    {
        areas: ['menu'],
        description: t('customer.support.menuDescription'),
        icon: Headphones,
        id: 'support',
        label: t('customer.support.title'),
        to: '/support',
    },
]
