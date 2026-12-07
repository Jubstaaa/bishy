import type { EmployeeGetSplashesViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetSplashesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.splashes.columns.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.splashes.filters.name'),
            },
        },
    }),
    column.accessor('imageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.splashes.columns.image'),
    }),
    column.accessor('startDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.splashes.columns.startDate'),
    }),
    column.accessor('endDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.splashes.columns.endDate'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.splashes.columns.status'),
        meta: { filter: statusFilter(t('backoffice.splashes.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.splashes.columns.createDate'),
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

export function SplashList() {
    return (
        <ResourceListPage<Row>
            basePath="/splashes"
            columns={columns}
            creatable
            resource="splashes"
            title={t('backoffice.splashes.title')}
        />
    )
}
