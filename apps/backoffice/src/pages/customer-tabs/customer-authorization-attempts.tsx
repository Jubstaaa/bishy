import type { EmployeeGetCustomerAuthorizationAttemptsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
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
        cell: info =>
            t(
                info.getValue()
                    ? 'backoffice.common.yes'
                    : 'backoffice.common.no'
            ),
        enableSorting: false,
        header: successLabel,
        meta: {
            filter: {
                kind: 'select',
                label: successLabel,
                options: [
                    { label: t('backoffice.common.yes'), value: 'true' },
                    { label: t('backoffice.common.no'), value: 'false' },
                ],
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
