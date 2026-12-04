import type { ResourceProps } from '@refinedev/core'

import { Inbox } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'

export const ledgerMenu: ResourceProps[] = [
    {
        list: '/transactions',
        meta: {
            hide: true,
            icon: <Inbox size={ICON_SIZE} />,
            label: t('backoffice.resources.transactions'),
        },
        name: 'transactions',
        show: '/transactions/show/:id',
    },
]
