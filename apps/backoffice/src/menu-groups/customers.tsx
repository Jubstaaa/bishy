import type { ResourceProps } from '@refinedev/core'

import { UserX01 } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const customersMenu: ResourceProps[] = [
    {
        list: '/uncompleted-customers',
        meta: {
            icon: <UserX01 size={ICON_SIZE} />,
            label: t('backoffice.resources.uncompletedCustomers'),
        },
        name: 'uncompletedCustomers',
        show: '/uncompleted-customers/show/:id',
    },
]
