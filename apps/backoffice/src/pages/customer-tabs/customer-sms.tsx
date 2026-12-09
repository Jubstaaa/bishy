import type { EmployeeGetSmsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { useCustomer } from '@/pages/customers/use-customer'

type Sms = EmployeeGetSmsViewModel

const column = createColumnHelper<Sms>()

const columns = [
    column.accessor('content', {
        enableSorting: false,
        header: t('backoffice.messaging.sms.columns.content'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.messaging.sms.columns.content'),
            },
            wrap: true,
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.messaging.sms.columns.createDate'),
    }),
    ...dateRangeColumns<Sms>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CustomerSms() {
    const { userId } = useCustomer()
    return (
        <ResourceListPage<Sms>
            columns={columns}
            embedded
            resource="customerSms"
            scope={{ field: 'userId', value: userId }}
            title={t('backoffice.customers.tabs.sms')}
        />
    )
}
