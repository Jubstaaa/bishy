import {
    Bell,
    Calendar,
    ChartNoAxesCombined,
    MessageSquareText,
    Search,
} from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'
import { menuGroup } from '@/menu-groups/menu-group'

export const reportsMenu = menuGroup(
    'reportsGroup',
    {
        icon: <ChartNoAxesCombined size={ICON_SIZE} />,
        label: t('backoffice.menuGroups.reports'),
    },
    [
        {
            list: '/customer-reports',
            meta: {
                icon: <Search size={ICON_SIZE} />,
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
)
