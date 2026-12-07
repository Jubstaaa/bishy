import type { ResourceProps } from '@refinedev/core'

import {
    BadgePercent,
    ChartPie,
    CirclePlay,
    Coins,
    FolderOpen,
    ImageIcon,
    Sparkles,
    Store,
    Target,
    Warehouse,
} from 'lucide-react'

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
        create: '/stories/create',
        edit: '/stories/edit/:id',
        list: '/stories',
        meta: {
            icon: <CirclePlay size={ICON_SIZE} />,
            label: t('backoffice.stories.title'),
        },
        name: 'stories',
        show: '/stories/show/:id',
    },
    {
        create: '/products/create',
        edit: '/products/edit/:id',
        list: '/products',
        meta: {
            icon: <Store size={ICON_SIZE} />,
            label: t('backoffice.products.title'),
        },
        name: 'products',
        show: '/products/show/:id',
    },
    {
        create: '/product-stocks/create',
        edit: '/product-stocks/edit/:id',
        list: '/product-stocks',
        meta: {
            icon: <Warehouse size={ICON_SIZE} />,
            label: t('backoffice.productStocks.title'),
        },
        name: 'productStocks',
        show: '/product-stocks/show/:id',
    },
    {
        create: '/story-categories/create',
        edit: '/story-categories/edit/:id',
        list: '/story-categories',
        meta: {
            icon: <FolderOpen size={ICON_SIZE} />,
            label: t('backoffice.storyCategories.title'),
        },
        name: 'storyCategories',
        show: '/story-categories/show/:id',
    },
    {
        create: '/changelog-stories/create',
        edit: '/changelog-stories/edit/:id',
        list: '/changelog-stories',
        meta: {
            icon: <Sparkles size={ICON_SIZE} />,
            label: t('backoffice.changelogStories.title'),
        },
        name: 'changelogStories',
        show: '/changelog-stories/show/:id',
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
