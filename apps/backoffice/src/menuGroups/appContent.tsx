import type { ResourceProps } from '@refinedev/core'

import {
    ChartPie,
    Coins,
    Disc3,
    GalleryHorizontal,
    History,
    Image,
    Layers,
} from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menuGroups/iconSize'

export const appContentMenu: ResourceProps[] = [
    {
        create: '/splashes/create',
        edit: '/splashes/edit/:id',
        list: '/splashes',
        meta: {
            icon: <Image size={ICON_SIZE} />,
            label: t('backoffice.splashes.title'),
        },
        name: 'splashes',
        show: '/splashes/show/:id',
    },
    {
        create: '/story-categories/create',
        edit: '/story-categories/edit/:id',
        list: '/story-categories',
        meta: {
            icon: <Layers size={ICON_SIZE} />,
            label: t('backoffice.storyCategories.title'),
        },
        name: 'storyCategories',
        show: '/story-categories/show/:id',
    },
    {
        create: '/stories/create',
        edit: '/stories/edit/:id',
        list: '/stories',
        meta: {
            icon: <GalleryHorizontal size={ICON_SIZE} />,
            label: t('backoffice.stories.title'),
        },
        name: 'stories',
        show: '/stories/show/:id',
    },
    {
        create: '/changelog-stories/create',
        edit: '/changelog-stories/edit/:id',
        list: '/changelog-stories',
        meta: {
            icon: <History size={ICON_SIZE} />,
            label: t('backoffice.changelogStories.title'),
        },
        name: 'changelogStories',
        show: '/changelog-stories/show/:id',
    },
    {
        create: '/fortune-wheels/create',
        edit: '/fortune-wheels/edit/:id',
        list: '/fortune-wheels',
        meta: {
            icon: <Disc3 size={ICON_SIZE} />,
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
