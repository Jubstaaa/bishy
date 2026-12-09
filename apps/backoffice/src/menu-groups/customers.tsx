import { CreditCard, Gift, Inbox, Users, UsersRound, UserX } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'
import { menuGroup } from '@/menu-groups/menu-group'

export const customersMenu = menuGroup(
    'customersGroup',
    {
        icon: <UsersRound size={ICON_SIZE} />,
        label: t('backoffice.menuGroups.customers'),
    },
    [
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
            list: '/uncompleted-customers',
            meta: {
                icon: <UserX size={ICON_SIZE} />,
                label: t('backoffice.resources.uncompletedCustomers'),
            },
            name: 'uncompletedCustomers',
            show: '/uncompleted-customers/show/:id',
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
            list: '/transactions',
            meta: {
                hide: true,
                icon: <Inbox size={ICON_SIZE} />,
                label: t('backoffice.resources.transactions'),
            },
            name: 'transactions',
            show: '/transactions/show/:id',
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
)
