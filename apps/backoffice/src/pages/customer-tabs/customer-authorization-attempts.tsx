import type { EmployeeGetCustomerAuthorizationAttemptsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { YES_NO, yesNo } from '@/enum-options'
import { useCustomer } from '@/pages/customers/use-customer'

type Attempt = EmployeeGetCustomerAuthorizationAttemptsViewModel

const column = createColumnHelper<Attempt>()

function textColumn(
    key: 'appInformation' | 'deviceName' | 'ipAddress' | 'operatingSystem'
) {
    const label = t(`backoffice.customerTabs.authorizationAttempts.${key}`)
    return column.accessor(key, {
        enableSorting: false,
        header: label,
        meta: { filter: { kind: 'text', label } },
    })
}

const successLabel = t(
    'backoffice.customerTabs.authorizationAttempts.isSuccess'
)

const columns = [
    textColumn('deviceName'),
    textColumn('operatingSystem'),
    textColumn('appInformation'),
    textColumn('ipAddress'),
    column.accessor('isSuccess', {
        cell: info => yesNo(info.getValue()),
        enableSorting: false,
        header: successLabel,
        meta: {
            filter: {
                kind: 'select',
                label: successLabel,
                options: YES_NO,
            },
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.customerTabs.authorizationAttempts.createDate'),
    }),
    ...dateRangeColumns<Attempt>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CustomerAuthorizationAttempts() {
    const { userId } = useCustomer()
    return (
        <ResourceListPage<Attempt>
            columns={columns}
            embedded
            resource="customerAuthorizationAttempts"
            scope={{ field: 'userId', value: userId }}
            title={t('backoffice.customers.tabs.authorizationAttempts')}
        />
    )
}
