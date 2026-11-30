import type { ResourceProps } from '@refinedev/core'

import {
    CreditCard,
    Gift,
    LayoutDashboard,
    Mail,
    MessageSquare,
    PhoneCall,
    Store,
    Users,
} from 'lucide-react'

import { t } from '@/copy'

const ICON_SIZE = 18

export const refineResources: ResourceProps[] = [
    {
        list: '/',
        meta: {
            icon: <LayoutDashboard size={ICON_SIZE} />,
            label: t('backoffice.resources.dashboard'),
        },
        name: 'dashboard',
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
            icon: <Gift size={ICON_SIZE} />,
            label: t('backoffice.resources.referenceCodes'),
        },
        name: 'referenceCodes',
        show: '/reference-codes/show/:id',
    },
    {
        edit: '/feedbacks/edit/:id',
        list: '/feedbacks',
        meta: {
            icon: <MessageSquare size={ICON_SIZE} />,
            label: t('backoffice.resources.feedbacks'),
        },
        name: 'feedbacks',
        show: '/feedbacks/show/:id',
    },
    {
        edit: '/call-requests/edit/:id',
        list: '/call-requests',
        meta: {
            icon: <PhoneCall size={ICON_SIZE} />,
            label: t('backoffice.resources.callRequests'),
        },
        name: 'callRequests',
        show: '/call-requests/show/:id',
    },
    {
        list: '/contacts',
        meta: {
            icon: <Mail size={ICON_SIZE} />,
            label: t('backoffice.resources.contacts'),
        },
        name: 'contacts',
        show: '/contacts/show/:id',
    },
    {
        list: '/vpos-applies',
        meta: {
            icon: <Store size={ICON_SIZE} />,
            label: t('backoffice.resources.vposApplies'),
        },
        name: 'vposApplies',
        show: '/vpos-applies/show/:id',
    },
]
