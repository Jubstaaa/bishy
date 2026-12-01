import type { ResourceProps } from '@refinedev/core'

import {
    Mail01,
    MessageSquare01,
    PhoneCall01,
    ShoppingBag02,
} from '@untitledui/icons'

import { t } from '@/copy'
import { NewCallRequestBadge, UnresolvedFeedbackBadge } from '@/menuBadges'
import { ICON_SIZE } from '@/menuGroups/iconSize'

export const supportMenu: ResourceProps[] = [
    {
        edit: '/feedbacks/edit/:id',
        list: '/feedbacks',
        meta: {
            badge: UnresolvedFeedbackBadge,
            icon: <MessageSquare01 size={ICON_SIZE} />,
            label: t('backoffice.resources.feedbacks'),
        },
        name: 'feedbacks',
        show: '/feedbacks/show/:id',
    },
    {
        edit: '/call-requests/edit/:id',
        list: '/call-requests',
        meta: {
            badge: NewCallRequestBadge,
            icon: <PhoneCall01 size={ICON_SIZE} />,
            label: t('backoffice.resources.callRequests'),
        },
        name: 'callRequests',
        show: '/call-requests/show/:id',
    },
    {
        list: '/contacts',
        meta: {
            icon: <Mail01 size={ICON_SIZE} />,
            label: t('backoffice.resources.contacts'),
        },
        name: 'contacts',
        show: '/contacts/show/:id',
    },
    {
        list: '/vpos-applies',
        meta: {
            icon: <ShoppingBag02 size={ICON_SIZE} />,
            label: t('backoffice.resources.vposApplies'),
        },
        name: 'vposApplies',
        show: '/vpos-applies/show/:id',
    },
]
