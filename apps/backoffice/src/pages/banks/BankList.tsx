import type { EmployeeGetBanksViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetBanksViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.banks.columns.name'),
        meta: {
            filter: { kind: 'text', label: t('backoffice.banks.filters.name') },
        },
    }),
    column.accessor('code', {
        enableSorting: false,
        header: t('backoffice.banks.columns.code'),
        meta: {
            filter: { kind: 'text', label: t('backoffice.banks.filters.code') },
        },
    }),
    column.accessor('lightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.banks.columns.lightImageUrl'),
    }),
    column.accessor('darkImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.banks.columns.darkImageUrl'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.banks.columns.status'),
        meta: { filter: statusFilter(t('backoffice.banks.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.banks.columns.createDate'),
    }),
]

export function BankList() {
    return (
        <ResourceListPage<Row>
            basePath="/banks"
            columns={columns}
            creatable
            resource="banks"
            title={t('backoffice.banks.title')}
        />
    )
}
