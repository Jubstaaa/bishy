import type { ResourceProps } from '@refinedev/core'

import { ChartColumnBig, CreditCard, Gift, Users } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'

export const coreMenu: ResourceProps[] = [
    {
        list: '/',
        meta: {
            icon: <ChartColumnBig size={ICON_SIZE} />,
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
            icon: <Users size={ICON_SIZE} />,
            label: t('backoffice.resources.customers'),
        },
        name: 'customers',
        show: '/customers/show/:id',
    },
    {
        list: '/accounts',
        meta: {
            hide: true,
            icon: <CreditCard size={ICON_SIZE} />,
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
            hide: true,
            icon: <Gift size={ICON_SIZE} />,
            label: t('backoffice.resources.referenceCodes'),
        },
        name: 'referenceCodes',
        show: '/reference-codes/show/:id',
    },
]
