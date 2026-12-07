import {
    commonNotificationDeleteNotification,
    commonNotificationGetNotifications,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

export const resources = defineResources({
    dashboard: { permissions: { list: true } },
    notifications: {
        list: {
            call: commonNotificationGetNotifications,
            filters: {
                content: 'ContentQuery',
                from: 'StartDate',
                status: 'Status',
                title: 'TitleQuery',
                to: 'EndDate',
            },
            sorts: { createDate: 'CreateDate' },
        },
        permissions: { list: true },
        remove: commonNotificationDeleteNotification,
    },
    profile: { permissions: { list: true } },
    support: { permissions: { list: true } },
    taxExemption: { permissions: { list: true } },
})
