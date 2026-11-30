import type { EmployeeGetCustomersViewModel } from '@bishy/api'

import {
    DataTable,
    formatDateTime,
    PageHeader,
    StatusChip,
    useDataTable,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { statusFilter } from '@/pages/statusFilter'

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
]

export function CustomerList() {
    const tableProps = useDataTable<Customer>({
        columns,
        resource: 'customers',
    })
    return (
        <div className="flex flex-col gap-6">
            <PageHeader title={t('backoffice.customers.title')} />
            <DataTable
                {...tableProps}
                label={t('backoffice.customers.title')}
                rowHref={({ id }) => `/customers/show/${id}`}
            />
        </div>
    )
}
