import type { ResourceProps } from '@refinedev/core'

import {
    Bell01,
    Calendar,
    MessageTextSquare01,
    SearchLg,
} from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const reportsMenu: ResourceProps[] = [
    {
        list: '/customer-reports',
        meta: {
            icon: <SearchLg size={ICON_SIZE} />,
            label: t('backoffice.resources.customerReports'),
        },
        name: 'customerReports',
    },
    {
        list: '/customer-event-reports',
        meta: {
            icon: <Calendar size={ICON_SIZE} />,
            label: t('backoffice.resources.customerEventReports'),
        },
        name: 'customerEventReports',
    },
    {
        list: '/sms-logs',
        meta: {
            icon: <MessageTextSquare01 size={ICON_SIZE} />,
            label: t('backoffice.resources.smsLogs'),
        },
        name: 'smsLogs',
    },
    {
        list: '/notification-logs',
        meta: {
            icon: <Bell01 size={ICON_SIZE} />,
            label: t('backoffice.resources.notificationLogs'),
        },
        name: 'notificationLogs',
    },
]
