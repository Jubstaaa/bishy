import type { EmployeeGetProductsViewModel } from '@bishy/api'

import {
    formatDateTime,
    formatNumber,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { PRODUCT_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Row = EmployeeGetProductsViewModel

const column = createColumnHelper<Row>()

function textColumn(key: 'code' | 'description' | 'name') {
    return column.accessor(key, {
        enableSorting: false,
        header: t(`backoffice.products.columns.${key}`),
        meta: {
            filter: {
                kind: 'text',
                label: t(`backoffice.products.filters.${key}`),
            },
            wrap: key === 'description',
        },
    })
}

const columns = [
    textColumn('name'),
    textColumn('code'),
    column.accessor('lightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.products.columns.lightImage'),
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel options={PRODUCT_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.products.columns.type'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.products.filters.type'),
                options: PRODUCT_TYPES,
            },
        },
    }),
    column.accessor('amount', {
        cell: info => formatNumber(info.getValue()),
        enableSorting: false,
        header: t('backoffice.products.columns.amount'),
        meta: {
            filter: {
                kind: 'number',
                label: t('backoffice.products.filters.amount'),
            },
        },
    }),
    textColumn('description'),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.products.columns.status'),
        meta: { filter: statusFilter(t('backoffice.products.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.products.columns.createDate'),
    }),
]

export function ProductList() {
    return (
        <ResourceListPage<Row>
            basePath="/products"
            columns={columns}
            creatable
            resource="products"
            title={t('backoffice.products.title')}
        />
    )
}
