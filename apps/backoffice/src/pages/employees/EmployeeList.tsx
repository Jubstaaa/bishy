import type { EmployeeGetEmployeesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Employee = EmployeeGetEmployeesViewModel

const column = createColumnHelper<Employee>()

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.employees.columns.name'),
        id: 'name',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.employees.filters.name'),
            },
        },
    }),
    column.accessor('email', {
        enableSorting: false,
        header: t('backoffice.employees.columns.email'),
    }),
    column.accessor('roleName', {
        enableSorting: false,
        header: t('backoffice.employees.columns.role'),
        id: 'role',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.employees.filters.role'),
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.employees.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.employees.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.employees.columns.createDate'),
    }),
]

export function EmployeeList() {
    return (
        <ResourceListPage<Employee>
            basePath="/employees"
            columns={columns}
            creatable
            resource="employees"
            title={t('backoffice.employees.title')}
        />
    )
}
