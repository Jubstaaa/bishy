import { Speedometer01 } from '@untitledui/icons'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const coreEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.limits.menuDescription'),
        icon: Speedometer01,
        id: 'limits',
        label: t('customer.nav.limits'),
        to: '/limits',
    },
]
