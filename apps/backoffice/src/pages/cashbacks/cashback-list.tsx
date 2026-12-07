import type { EmployeeGetCashbacksViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    formatDiscount,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetCashbacksViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.cashbacks.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.cashbacks.filters.title'),
            },
        },
    }),
    column.accessor('lightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.cashbacks.columns.image'),
    }),
    column.display({
        cell: ({ row }) => formatDiscount(row.original),
        header: t('backoffice.cashbacks.columns.discount'),
        id: 'discount',
    }),
    column.accessor('sequence', {
        enableSorting: false,
        header: t('backoffice.cashbacks.columns.sequence'),
    }),
    column.accessor('startDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.cashbacks.columns.startDate'),
    }),
    column.accessor('endDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.cashbacks.columns.endDate'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.cashbacks.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.cashbacks.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.cashbacks.columns.createDate'),
    }),
    ...dateRangeColumns<Row>({
        from: t('dashboard.table.beginFrom'),
        to: t('dashboard.table.beginTo'),
    }),
    ...dateRangeColumns<Row>({
        from: t('dashboard.table.finishFrom'),
        ids: { from: 'finishFrom', to: 'finishTo' },
        to: t('dashboard.table.finishTo'),
    }),
]

export function CashbackList() {
    return (
        <ResourceListPage<Row>
            basePath="/cashbacks"
            columns={columns}
            creatable
            resource="cashbacks"
            title={t('backoffice.cashbacks.title')}
        />
    )
}
