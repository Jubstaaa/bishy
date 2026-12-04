import type { ResourceProps } from '@refinedev/core'

import { ShieldTick, UsersEdit } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const accessMenu: ResourceProps[] = [
    {
        create: '/employees/create',
        edit: '/employees/edit/:id',
        list: '/employees',
        meta: {
            icon: <UsersEdit size={ICON_SIZE} />,
            label: t('backoffice.resources.employees'),
        },
        name: 'employees',
        show: '/employees/show/:id',
    },
    {
        create: '/roles/create',
        edit: '/roles/edit/:id',
        list: '/roles',
        meta: {
            icon: <ShieldTick size={ICON_SIZE} />,
            label: t('backoffice.resources.roles'),
        },
        name: 'roles',
        show: '/roles/show/:id',
    },
]
