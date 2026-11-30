import type { ResourceProps } from '@refinedev/core'

import {
    Bell,
    CalendarSearch,
    MessageSquareText,
    UserSearch,
} from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menuGroups/iconSize'

export const reportsMenu: ResourceProps[] = [
    {
        list: '/customer-reports',
        meta: {
            icon: <UserSearch size={ICON_SIZE} />,
            label: t('backoffice.resources.customerReports'),
        },
        name: 'customerReports',
    },
    {
        list: '/customer-event-reports',
        meta: {
            icon: <CalendarSearch size={ICON_SIZE} />,
            label: t('backoffice.resources.customerEventReports'),
        },
        name: 'customerEventReports',
    },
    {
        list: '/sms-logs',
        meta: {
            icon: <MessageSquareText size={ICON_SIZE} />,
            label: t('backoffice.resources.smsLogs'),
        },
        name: 'smsLogs',
    },
    {
        list: '/notification-logs',
        meta: {
            icon: <Bell size={ICON_SIZE} />,
            label: t('backoffice.resources.notificationLogs'),
        },
        name: 'notificationLogs',
    },
]
