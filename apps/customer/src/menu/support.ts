import { CircleHelp } from 'lucide-react'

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
]
