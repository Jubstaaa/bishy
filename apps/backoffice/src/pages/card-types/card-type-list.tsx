import type { EmployeeGetCardTypesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { YES_NO, yesNo } from '@/enum-options'

type Row = EmployeeGetCardTypesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.cardTypes.columns.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.cardTypes.filters.name'),
            },
        },
    }),
    column.accessor('productCode', {
        enableSorting: false,
        header: t('backoffice.cardTypes.columns.productCode'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.cardTypes.filters.productCode'),
            },
        },
    }),
    column.accessor('isVirtual', {
        cell: info => yesNo(info.getValue()),
        enableSorting: false,
        header: t('backoffice.cardTypes.columns.isVirtual'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.cardTypes.filters.isVirtual'),
                options: YES_NO,
            },
        },
    }),
    column.accessor('imageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.cardTypes.columns.imageUrl'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.cardTypes.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.cardTypes.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.cardTypes.columns.createDate'),
    }),
]

export function CardTypeList() {
    return (
        <ResourceListPage<Row>
            basePath="/card-types"
            columns={columns}
            creatable
            resource="cardTypes"
            title={t('backoffice.cardTypes.title')}
        />
    )
}
