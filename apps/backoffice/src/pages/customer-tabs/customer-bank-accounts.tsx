import type { EmployeeGetBankAccountsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { useCustomer } from '@/pages/customers/use-customer'

type BankAccount = EmployeeGetBankAccountsViewModel

const column = createColumnHelper<BankAccount>()

function textColumn(key: 'bankName' | 'iban') {
    const label = t(`backoffice.customerTabs.bankAccounts.${key}`)
    return column.accessor(key, {
        enableSorting: false,
        header: label,
        meta: { filter: { kind: 'text', label } },
    })
}

const columns = [
    textColumn('bankName'),
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.customerTabs.bankAccounts.name'),
    }),
    textColumn('iban'),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.customerTabs.bankAccounts.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.customerTabs.bankAccounts.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.customers.columns.createDate'),
    }),
    ...dateRangeColumns<BankAccount>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CustomerBankAccounts() {
    const { id } = useCustomer()
    return (
        <ResourceListPage<BankAccount>
            columns={columns}
            embedded
            resource="customerBankAccounts"
            scope={{ field: 'customerId', value: id }}
            title={t('backoffice.customers.tabs.bankAccounts')}
        />
    )
}
