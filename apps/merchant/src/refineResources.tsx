import type { ResourceProps } from '@refinedev/core'

import {
    BarChartSquare02,
    Bell01,
    Calculator,
    LifeBuoy01,
    User01,
} from '@untitledui/icons'

import { t } from '@/copy'

const ICON_SIZE = 18

export const refineResources: ResourceProps[] = [
    {
        list: '/',
        meta: {
            icon: <BarChartSquare02 size={ICON_SIZE} />,
            label: t('merchant.resources.dashboard'),
        },
        name: 'dashboard',
    },
    {
        list: '/notifications',
        meta: {
            icon: <Bell01 size={ICON_SIZE} />,
            label: t('merchant.resources.notifications'),
        },
        name: 'notifications',
    },
    {
        list: '/profile',
        meta: {
            icon: <User01 size={ICON_SIZE} />,
            label: t('merchant.resources.profile'),
        },
        name: 'profile',
    },
    {
        list: '/support',
        meta: {
            icon: <LifeBuoy01 size={ICON_SIZE} />,
            label: t('merchant.resources.support'),
        },
        name: 'support',
    },
    {
        list: '/tax-exemption',
        meta: {
            icon: <Calculator size={ICON_SIZE} />,
            label: t('merchant.resources.taxExemption'),
        },
        name: 'taxExemption',
    },
]
