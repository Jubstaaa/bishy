import type { ResourceProps } from '@refinedev/core'

import { Bell, LayoutDashboard, UserRound } from 'lucide-react'

import { t } from '@/copy'

const ICON_SIZE = 18

export const refineResources: ResourceProps[] = [
    {
        list: '/',
        meta: {
            icon: <LayoutDashboard size={ICON_SIZE} />,
            label: t('merchant.resources.dashboard'),
        },
        name: 'dashboard',
    },
    {
        list: '/notifications',
        meta: {
            icon: <Bell size={ICON_SIZE} />,
            label: t('merchant.resources.notifications'),
        },
        name: 'notifications',
    },
    {
        list: '/profile',
        meta: {
            icon: <UserRound size={ICON_SIZE} />,
            label: t('merchant.resources.profile'),
        },
        name: 'profile',
    },
]
