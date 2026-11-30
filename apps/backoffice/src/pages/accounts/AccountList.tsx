import type { EmployeeGetAccountsViewModel } from '@bishy/api'

import {
    DataTable,
    formatDateTime,
    formatMoney,
    PageHeader,
    StatusChip,
    useDataTable,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { statusFilter } from '@/pages/statusFilter'

type Account = EmployeeGetAccountsViewModel

const column = createColumnHelper<Account>()

const columns = [
    column.accessor('iban', {
        enableSorting: false,
        header: t('backoffice.accounts.columns.iban'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.accounts.filters.iban'),
            },
        },
    }),
    column.accessor('currency.code', {
        enableSorting: false,
        header: t('backoffice.accounts.columns.currency'),
        id: 'currency',
    }),
    column.accessor('balance', {
        cell: info =>
            formatMoney(info.getValue(), info.row.original.currency.code),
        enableSorting: false,
        header: t('backoffice.accounts.columns.balance'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.accounts.columns.status'),
        meta: { filter: statusFilter(t('backoffice.accounts.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.accounts.columns.createDate'),
    }),
]

export function AccountList() {
    const tableProps = useDataTable<Account>({
        columns,
        resource: 'accounts',
    })
    return (
        <div className="flex flex-col gap-6">
            <PageHeader title={t('backoffice.accounts.title')} />
            <DataTable
                {...tableProps}
                label={t('backoffice.accounts.title')}
                rowHref={({ id }) => `/accounts/show/${id}`}
            />
        </div>
    )
}
