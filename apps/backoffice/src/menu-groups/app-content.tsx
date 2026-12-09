import {
    BadgePercent,
    ChartPie,
    CircleHelp,
    CirclePlay,
    FolderOpen,
    ImageIcon,
    Smartphone,
    Sparkles,
    Target,
} from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'
import { menuGroup } from '@/menu-groups/menu-group'

export const appContentMenu = menuGroup(
    'appContentGroup',
    {
        icon: <Smartphone size={ICON_SIZE} />,
        label: t('backoffice.menuGroups.appContent'),
    },
    [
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
            create: '/faqs/create',
            edit: '/faqs/edit/:id',
            list: '/faqs',
            meta: {
                icon: <CircleHelp size={ICON_SIZE} />,
                label: t('backoffice.resources.faqs'),
            },
            name: 'faqs',
            show: '/faqs/show/:id',
        },
    ]
)
