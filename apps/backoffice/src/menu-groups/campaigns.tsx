import type { ResourceProps } from '@refinedev/core'

import { Announcement01 } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const campaignsMenu: ResourceProps[] = [
    {
        create: '/communication-campaigns/create',
        list: '/communication-campaigns',
        meta: {
            icon: <Announcement01 size={ICON_SIZE} />,
            label: t('backoffice.resources.communicationCampaigns'),
        },
        name: 'communicationCampaigns',
        show: '/communication-campaigns/show/:id',
    },
]
