import type { CommonGetNotificationRequestsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type NotificationRequest = CommonGetNotificationRequestsViewModel

const column = createColumnHelper<NotificationRequest>()

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.notificationRequests.columns.customer'),
        id: 'customer',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.notificationRequests.filters.customer'),
            },
        },
    }),
    column.accessor('imageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.notificationRequests.columns.image'),
    }),
    column.accessor('requestedProduct', {
        enableSorting: false,
        header: t('backoffice.notificationRequests.columns.requestedProduct'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.notificationRequests.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.notificationRequests.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.notificationRequests.columns.createDate'),
    }),
    ...dateRangeColumns<NotificationRequest>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function NotificationRequestList() {
    return (
        <ResourceListPage<NotificationRequest>
            basePath="/notification-requests"
            columns={columns}
            resource="notificationRequests"
            title={t('backoffice.notificationRequests.title')}
        />
    )
}
