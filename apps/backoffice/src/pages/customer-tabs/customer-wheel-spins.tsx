import type { EmployeeGetUserFortuneWheelsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    formatNumber,
    numberRangeColumns,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { FORTUNE_WHEEL_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'
import { useCustomer } from '@/pages/customers/use-customer'

type Spin = EmployeeGetUserFortuneWheelsViewModel

const column = createColumnHelper<Spin>()

const columns = [
    column.accessor('type', {
        cell: info => (
            <OptionLabel
                options={FORTUNE_WHEEL_TYPES}
                value={info.getValue()}
            />
        ),
        enableSorting: false,
        header: t('backoffice.customerTabs.wheel.type'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.customerTabs.wheel.type'),
                options: FORTUNE_WHEEL_TYPES,
            },
        },
    }),
    column.accessor('amount', {
        cell: info => formatNumber(info.getValue()),
        enableSorting: false,
        header: t('backoffice.customerTabs.wheel.amount'),
    }),
    column.accessor('expireDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.customerTabs.wheel.expireDate'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.customerTabs.wheel.createDate'),
    }),
    ...dateRangeColumns<Spin>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
    ...numberRangeColumns<Spin>({
        from: t('dashboard.table.amountMin'),
        ids: { from: 'amountMin', to: 'amountMax' },
        to: t('dashboard.table.amountMax'),
    }),
]

export function CustomerWheelSpins() {
    const { userId } = useCustomer()
    return (
        <ResourceListPage<Spin>
            columns={columns}
            embedded
            resource="customerWheelSpins"
            scope={{ field: 'userId', value: userId }}
            title={t('backoffice.customers.tabs.wheel')}
        />
    )
}
