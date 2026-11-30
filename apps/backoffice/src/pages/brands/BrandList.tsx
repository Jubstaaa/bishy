import type { EmployeeGetBrandsViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetBrandsViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.brands.columns.name'),
        id: 'name',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.brands.filters.name'),
            },
        },
    }),
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.brands.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.brands.filters.title'),
            },
        },
    }),
    column.accessor('email', {
        enableSorting: false,
        header: t('backoffice.brands.columns.email'),
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.brands.columns.phone'),
    }),
    column.accessor(row => row.roleName, {
        enableSorting: false,
        header: t('backoffice.brands.columns.role'),
        id: 'role',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.brands.filters.role'),
            },
        },
    }),
    column.accessor('imageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.brands.columns.imageUrl'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.brands.columns.status'),
        meta: { filter: statusFilter(t('backoffice.brands.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.brands.columns.createDate'),
    }),
]

export function BrandList() {
    return (
        <ResourceListPage<Row>
            basePath="/brands"
            columns={columns}
            creatable
            resource="brands"
            title={t('backoffice.brands.title')}
        />
    )
}
