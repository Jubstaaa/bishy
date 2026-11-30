import type { EmployeeGetCustomersViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Customer = EmployeeGetCustomersViewModel

const column = createColumnHelper<Customer>()

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.customers.columns.name'),
        id: 'name',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.customers.filters.name'),
            },
        },
    }),
    column.accessor('email', {
        enableSorting: false,
        header: t('backoffice.customers.columns.email'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.customers.filters.email'),
            },
        },
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.customers.columns.phone'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.customers.filters.phone'),
            },
        },
    }),
    column.accessor('accountCode', {
        enableSorting: false,
        header: t('backoffice.customers.columns.accountCode'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.customers.filters.accountCode'),
            },
        },
    }),
    column.accessor('identityNumber', {
        enableSorting: false,
        header: t('backoffice.customers.columns.identityNumber'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.customers.filters.identityNumber'),
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.customers.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.customers.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.customers.columns.createDate'),
    }),
    ...dateRangeColumns<Customer>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CustomerList() {
    return (
        <ResourceListPage<Customer>
            basePath="/customers"
            columns={columns}
            resource="customers"
            title={t('backoffice.customers.title')}
        />
    )
}
