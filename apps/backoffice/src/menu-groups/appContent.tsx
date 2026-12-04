import type { ResourceProps } from '@refinedev/core'

import { Coins01, Image01, PieChart01, Target01 } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const appContentMenu: ResourceProps[] = [
    {
        create: '/splashes/create',
        edit: '/splashes/edit/:id',
        list: '/splashes',
        meta: {
            icon: <Image01 size={ICON_SIZE} />,
            label: t('backoffice.splashes.title'),
        },
        name: 'splashes',
        show: '/splashes/show/:id',
    },
    {
        create: '/fortune-wheels/create',
        edit: '/fortune-wheels/edit/:id',
        list: '/fortune-wheels',
        meta: {
            icon: <Target01 size={ICON_SIZE} />,
            label: t('backoffice.fortuneWheels.title'),
        },
        name: 'fortuneWheels',
        show: '/fortune-wheels/show/:id',
    },
    {
        list: '/user-fortune-wheels',
        meta: {
            icon: <PieChart01 size={ICON_SIZE} />,
            label: t('backoffice.userFortuneWheels.title'),
        },
        name: 'userFortuneWheels',
    },
    {
        create: '/currencies/create',
        edit: '/currencies/edit/:id',
        list: '/currencies',
        meta: {
            icon: <Coins01 size={ICON_SIZE} />,
            label: t('backoffice.currencies.title'),
        },
        name: 'currencies',
        show: '/currencies/show/:id',
    },
]
