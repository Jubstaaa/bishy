import type { EmployeeGetCurrenciesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { CURRENCY_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Row = EmployeeGetCurrenciesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.currencies.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.currencies.filters.title'),
            },
        },
    }),
    column.accessor('code', {
        enableSorting: false,
        header: t('backoffice.currencies.columns.code'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.currencies.filters.code'),
            },
        },
    }),
    column.accessor('symbol', {
        enableSorting: false,
        header: t('backoffice.currencies.columns.symbol'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.currencies.filters.symbol'),
            },
        },
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel options={CURRENCY_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.currencies.columns.type'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.currencies.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.currencies.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.currencies.columns.createDate'),
    }),
]

export function CurrencyList() {
    return (
        <ResourceListPage<Row>
            basePath="/currencies"
            columns={columns}
            creatable
            resource="currencies"
            title={t('backoffice.currencies.title')}
        />
    )
}
