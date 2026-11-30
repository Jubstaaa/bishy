import type { EmployeeGetUnCompletedCustomersViewModel } from '@bishy/api'

import {
    DataTable,
    dateRangeColumns,
    formatDateTime,
    PageHeader,
    useDataTable,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetUnCompletedCustomersViewModel

const column = createColumnHelper<Row>()

function textColumn(key: 'email' | 'phone') {
    const label = t(`backoffice.uncompleted.columns.${key}`)
    return column.accessor(key, {
        enableSorting: false,
        header: label,
        meta: { filter: { kind: 'text', label } },
    })
}

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.uncompleted.columns.name'),
        id: 'name',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.uncompleted.filters.name'),
            },
        },
    }),
    textColumn('email'),
    textColumn('phone'),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.uncompleted.columns.createDate'),
    }),
    ...dateRangeColumns<Row>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function UncompletedCustomerList() {
    const tableProps = useDataTable<Row>({
        columns,
        resource: 'uncompletedCustomers',
    })
    return (
        <div className="flex flex-col gap-6">
            <PageHeader title={t('backoffice.uncompleted.title')} />
            <DataTable
                {...tableProps}
                label={t('backoffice.uncompleted.title')}
                rowHref={({ userId }) =>
                    `/uncompleted-customers/show/${userId}`
                }
            />
        </div>
    )
}
