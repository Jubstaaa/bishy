import type { EmployeeGetAccountsViewModel } from '@bishy/api'

import {
    formatDateTime,
    formatMoney,
    type ListScope,
    numberRangeColumns,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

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
    ...numberRangeColumns<Account>({
        from: t('backoffice.accounts.filters.balanceMin'),
        ids: { from: 'balanceMin', to: 'balanceMax' },
        to: t('backoffice.accounts.filters.balanceMax'),
    }),
    ...numberRangeColumns<Account>({
        from: t('backoffice.accounts.filters.creditMin'),
        ids: { from: 'creditMin', to: 'creditMax' },
        to: t('backoffice.accounts.filters.creditMax'),
    }),
    ...numberRangeColumns<Account>({
        from: t('backoffice.accounts.filters.debitMin'),
        ids: { from: 'debitMin', to: 'debitMax' },
        to: t('backoffice.accounts.filters.debitMax'),
    }),
]

export function AccountList({ scope }: { scope?: ListScope }) {
    return (
        <ResourceListPage<Account>
            basePath="/accounts"
            columns={columns}
            resource="accounts"
            {...(scope ? { embedded: true, scope } : {})}
            title={t('backoffice.accounts.title')}
        />
    )
}
