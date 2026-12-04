import type { ResourceProps } from '@refinedev/core'

import { Inbox01 } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const ledgerMenu: ResourceProps[] = [
    {
        list: '/transactions',
        meta: {
            hide: true,
            icon: <Inbox01 size={ICON_SIZE} />,
            label: t('backoffice.resources.transactions'),
        },
        name: 'transactions',
        show: '/transactions/show/:id',
    },
]
