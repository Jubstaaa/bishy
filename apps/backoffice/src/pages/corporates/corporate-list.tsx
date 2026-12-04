import type { EmployeeGetCorporatesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetCorporatesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.corporates.columns.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.corporates.filters.name'),
            },
        },
    }),
    column.accessor('displayName', {
        enableSorting: false,
        header: t('backoffice.corporates.columns.displayName'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.corporates.filters.displayName'),
            },
        },
    }),
    column.accessor('accountCode', {
        enableSorting: false,
        header: t('backoffice.corporates.columns.accountCode'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.corporates.filters.accountCode'),
            },
        },
    }),
    column.accessor('email', {
        enableSorting: false,
        header: t('backoffice.corporates.columns.email'),
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.corporates.columns.phone'),
    }),
    column.accessor(row => row.roleName, {
        enableSorting: false,
        header: t('backoffice.corporates.columns.role'),
        id: 'role',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.corporates.filters.role'),
            },
        },
    }),
    column.accessor('imageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.corporates.columns.imageUrl'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.corporates.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.corporates.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.corporates.columns.createDate'),
    }),
]

export function CorporateList() {
    return (
        <ResourceListPage<Row>
            basePath="/corporates"
            columns={columns}
            creatable
            resource="corporates"
            title={t('backoffice.corporates.title')}
        />
    )
}
