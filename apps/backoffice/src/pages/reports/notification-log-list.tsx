import type { EmployeeGetNotificationsForEmployeeViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    filterOnlyColumn,
    formatDateTime,
    type ListScope,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { NOTIFICATION_TYPES, USER_TYPES, YES_NO, yesNo } from '@/enum-options'
import { resources } from '@/resources'

type Notification = EmployeeGetNotificationsForEmployeeViewModel

const column = createColumnHelper<Notification>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.communicationLogs.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.communicationLogs.filters.title'),
            },
        },
    }),
    column.accessor('content', {
        enableSorting: false,
        header: t('backoffice.communicationLogs.columns.content'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.communicationLogs.filters.content'),
            },
            wrap: true,
        },
    }),
    filterOnlyColumn<Notification>('isRead', {
        kind: 'select',
        label: t('backoffice.communicationLogs.filters.isRead'),
        options: YES_NO,
    }),
    filterOnlyColumn<Notification>('userType', {
        kind: 'select',
        label: t('backoffice.communicationLogs.filters.userType'),
        options: USER_TYPES,
    }),
    column.accessor('date', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.communicationLogs.columns.date'),
    }),
    ...dateRangeColumns<Notification>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function NotificationLogList({
    embedded = false,
    resource = 'notificationLogs',
    scope,
}: {
    embedded?: boolean
    resource?: 'campaignNotifications' | 'notificationLogs'
    scope?: ListScope
}) {
    return (
        <ResourceListPage<Notification>
            columns={columns}
            embedded={embedded}
            filtersCollapsed
            list={resources[resource].list}
            resource={resource}
            rowDialog={notification => ({
                items: [
                    {
                        label: t('backoffice.communicationLogs.columns.title'),
                        value: notification.title,
                    },
                    {
                        label: t(
                            'backoffice.communicationLogs.columns.fullName'
                        ),
                        value: `${notification.name} ${notification.surname}`,
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.email'),
                        value: notification.email,
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.phone'),
                        value: notification.phoneNumber,
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.type'),
                        value: NOTIFICATION_TYPES.find(
                            option => option.value === notification.type
                        )?.label,
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.isRead'),
                        value: yesNo(notification.isRead),
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.date'),
                        value: formatDateTime(notification.date),
                    },
                    {
                        label: t(
                            'backoffice.communicationLogs.columns.content'
                        ),
                        value: notification.content,
                    },
                ],
                title: t('backoffice.communicationLogs.notifications.show'),
            })}
            {...(scope ? { scope } : {})}
            title={t('backoffice.communicationLogs.notifications.title')}
        />
    )
}
