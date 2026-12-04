import { Gauge } from 'lucide-react'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const coreEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.limits.menuDescription'),
        icon: Gauge,
        id: 'limits',
        label: t('customer.nav.limits'),
        to: '/limits',
    },
]
