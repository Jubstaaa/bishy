import type { EmployeeGetTransactionsViewModel } from '@bishy/api'

import {
    DataTable,
    dateRangeColumns,
    formatDateTime,
    formatMoney,
    useDataTable,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { TRANSACTION_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Transaction = EmployeeGetTransactionsViewModel

const column = createColumnHelper<Transaction>()

const columns = [
    column.accessor('date', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.transactions.columns.date'),
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel options={TRANSACTION_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.transactions.columns.type'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.transactions.filters.type'),
                options: TRANSACTION_TYPES,
            },
        },
    }),
    column.accessor('description', {
        enableSorting: false,
        header: t('backoffice.transactions.columns.description'),
        id: 'search',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.transactions.filters.search'),
            },
            wrap: true,
        },
    }),
    column.accessor(row => `${row.senderName} → ${row.receiverName}`, {
        enableSorting: false,
        header: t('backoffice.transactions.columns.parties'),
        id: 'parties',
    }),
    column.accessor('amount', {
        cell: info =>
            formatMoney(info.getValue(), info.row.original.currency.code),
        enableSorting: false,
        header: t('backoffice.transactions.columns.amount'),
    }),
    ...dateRangeColumns<Transaction>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function AccountTransactions({ accountId }: { accountId: string }) {
    const tableProps = useDataTable<Transaction>({
        columns,
        permanentFilters: [{ field: 'accountId', value: accountId }],
        resource: 'transactions',
    })
    return (
        <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">
                {t('backoffice.transactions.title')}
            </h2>
            <DataTable
                {...tableProps}
                label={t('backoffice.transactions.title')}
                rowHref={({ id }) => `/transactions/show/${id}`}
            />
        </section>
    )
}
