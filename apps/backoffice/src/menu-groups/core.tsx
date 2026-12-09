import type { ResourceProps } from '@refinedev/core'

import { ChartColumnBig } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'

export const coreMenu: ResourceProps[] = [
    {
        list: '/',
        meta: {
            icon: <ChartColumnBig size={ICON_SIZE} />,
            label: t('backoffice.resources.dashboard'),
        },
        name: 'dashboard',
    },
    {
        list: '/profile',
        meta: { hide: true, label: t('backoffice.resources.profile') },
        name: 'profile',
    },
]
