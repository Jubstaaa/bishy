import type { ResourceProps } from '@refinedev/core'

import { Megaphone } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'

export const campaignsMenu: ResourceProps[] = [
    {
        create: '/communication-campaigns/create',
        list: '/communication-campaigns',
        meta: {
            icon: <Megaphone size={ICON_SIZE} />,
            label: t('backoffice.resources.communicationCampaigns'),
        },
        name: 'communicationCampaigns',
        show: '/communication-campaigns/show/:id',
    },
]
