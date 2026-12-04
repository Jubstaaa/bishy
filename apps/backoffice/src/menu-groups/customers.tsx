import type { ResourceProps } from '@refinedev/core'

import { UserX } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'

export const customersMenu: ResourceProps[] = [
    {
        list: '/uncompleted-customers',
        meta: {
            icon: <UserX size={ICON_SIZE} />,
            label: t('backoffice.resources.uncompletedCustomers'),
        },
        name: 'uncompletedCustomers',
        show: '/uncompleted-customers/show/:id',
    },
]
