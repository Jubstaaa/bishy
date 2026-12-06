import type { ResourceProps } from '@refinedev/core'

import { BadgePercent, ChartPie, Coins, ImageIcon, Target } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'

export const appContentMenu: ResourceProps[] = [
    {
        create: '/cashbacks/create',
        edit: '/cashbacks/edit/:id',
        list: '/cashbacks',
        meta: {
            icon: <BadgePercent size={ICON_SIZE} />,
            label: t('backoffice.cashbacks.title'),
        },
        name: 'cashbacks',
        show: '/cashbacks/show/:id',
    },
    {
        create: '/splashes/create',
        edit: '/splashes/edit/:id',
        list: '/splashes',
        meta: {
            icon: <ImageIcon size={ICON_SIZE} />,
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
            icon: <Target size={ICON_SIZE} />,
            label: t('backoffice.fortuneWheels.title'),
        },
        name: 'fortuneWheels',
        show: '/fortune-wheels/show/:id',
    },
    {
        list: '/user-fortune-wheels',
        meta: {
            icon: <ChartPie size={ICON_SIZE} />,
            label: t('backoffice.userFortuneWheels.title'),
        },
        name: 'userFortuneWheels',
    },
    {
        create: '/currencies/create',
        edit: '/currencies/edit/:id',
        list: '/currencies',
        meta: {
            icon: <Coins size={ICON_SIZE} />,
            label: t('backoffice.currencies.title'),
        },
        name: 'currencies',
        show: '/currencies/show/:id',
    },
]
