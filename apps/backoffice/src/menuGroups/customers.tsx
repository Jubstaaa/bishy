import type { ResourceProps } from '@refinedev/core'

import { UserRoundX } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menuGroups/iconSize'

export const customersMenu: ResourceProps[] = [
    {
        list: '/uncompleted-customers',
        meta: {
            icon: <UserRoundX size={ICON_SIZE} />,
            label: t('backoffice.resources.uncompletedCustomers'),
        },
        name: 'uncompletedCustomers',
        show: '/uncompleted-customers/show/:id',
    },
]
