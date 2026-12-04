import type { ResourceProps } from '@refinedev/core'

import {
    BarChartSquare02,
    CreditCard01,
    Gift01,
    Users01,
} from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const coreMenu: ResourceProps[] = [
    {
        list: '/',
        meta: {
            icon: <BarChartSquare02 size={ICON_SIZE} />,
            label: t('backoffice.resources.dashboard'),
        },
        name: 'dashboard',
    },
    {
        list: '/profile',
        meta: { hide: true, label: t('backoffice.resources.profile') },
        name: 'profile',
    },
    {
        edit: '/customers/edit/:id',
        list: '/customers',
        meta: {
            icon: <Users01 size={ICON_SIZE} />,
            label: t('backoffice.resources.customers'),
        },
        name: 'customers',
        show: '/customers/show/:id',
    },
    {
        list: '/accounts',
        meta: {
            icon: <CreditCard01 size={ICON_SIZE} />,
            label: t('backoffice.resources.accounts'),
        },
        name: 'accounts',
        show: '/accounts/show/:id',
    },
    {
        create: '/reference-codes/create',
        edit: '/reference-codes/edit/:id',
        list: '/reference-codes',
        meta: {
            icon: <Gift01 size={ICON_SIZE} />,
            label: t('backoffice.resources.referenceCodes'),
        },
        name: 'referenceCodes',
        show: '/reference-codes/show/:id',
    },
]
