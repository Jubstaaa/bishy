import type { ResourceProps } from '@refinedev/core'

import { UserSearch } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menuGroups/iconSize'

export const reportsMenu: ResourceProps[] = [
    {
        list: '/customer-reports',
        meta: {
            icon: <UserSearch size={ICON_SIZE} />,
            label: t('backoffice.resources.customerReports'),
        },
        name: 'customerReports',
    },
]
