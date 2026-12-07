import type { EmployeeGetNotificationsForEmployeeViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    filterOnlyColumn,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { YES_NO } from '@/enum-options'
import { useCustomer } from '@/pages/customers/use-customer'

type Notification = EmployeeGetNotificationsForEmployeeViewModel

const column = createColumnHelper<Notification>()

function textColumn(key: 'content' | 'title') {
    const label = t(`backoffice.messaging.notification.columns.${key}`)
    return column.accessor(key, {
        enableSorting: false,
        header: label,
        meta: { filter: { kind: 'text', label } },
    })
}

const columns = [
    textColumn('title'),
    textColumn('content'),
    filterOnlyColumn<Notification>('isRead', {
        kind: 'select',
        label: t('backoffice.communicationLogs.filters.isRead'),
        options: YES_NO,
    }),
    column.accessor('date', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.messaging.notification.columns.createDate'),
    }),
    ...dateRangeColumns<Notification>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CustomerNotifications() {
    const { userId } = useCustomer()
    return (
        <ResourceListPage<Notification>
            columns={columns}
            embedded
            resource="customerNotifications"
            scope={{ field: 'userId', value: userId }}
            title={t('backoffice.customers.tabs.notifications')}
        />
    )
}
