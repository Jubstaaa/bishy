import { ScrollText, ShieldCheck, UserPen } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'
import { menuGroup } from '@/menu-groups/menu-group'

export const accessMenu = menuGroup(
    'accessGroup',
    {
        icon: <ShieldCheck size={ICON_SIZE} />,
        label: t('backoffice.menuGroups.access'),
    },
    [
        {
            create: '/employees/create',
            edit: '/employees/edit/:id',
            list: '/employees',
            meta: {
                icon: <UserPen size={ICON_SIZE} />,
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
                icon: <ShieldCheck size={ICON_SIZE} />,
                label: t('backoffice.resources.roles'),
            },
            name: 'roles',
            show: '/roles/show/:id',
        },
        {
            list: '/logs',
            meta: {
                icon: <ScrollText size={ICON_SIZE} />,
                label: t('backoffice.resources.logs'),
            },
            name: 'logs',
            show: '/logs/show/:id',
        },
    ]
)
