import type { EmployeeGetBankBinsViewModel } from '@bishy/api'

import {
    type FilterMetaOption,
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'
import { createColumnHelper } from '@tanstack/react-table'
import { useMemo } from 'react'

import { t } from '@/copy'

type Row = EmployeeGetBankBinsViewModel

const column = createColumnHelper<Row>()

export function BankBinList() {
    const { options: banks } = useSelect({
        optionLabel: 'name',
        optionValue: 'id',
        pagination: { pageSize: 100 },
        resource: 'banks',
    })
    const columns = useMemo(() => bankBinColumns(banks), [banks])
    return (
        <ResourceListPage<Row>
            basePath="/bank-bins"
            columns={columns}
            creatable
            resource="bankBins"
            title={t('backoffice.bankBins.title')}
        />
    )
}

function bankBinColumns(banks: FilterMetaOption[]) {
    return [
        column.accessor('bin', {
            enableSorting: false,
            header: t('backoffice.bankBins.columns.bin'),
            meta: {
                filter: {
                    kind: 'text',
                    label: t('backoffice.bankBins.filters.bin'),
                },
            },
        }),
        column.accessor('bankName', {
            enableSorting: false,
            header: t('backoffice.bankBins.columns.bankName'),
            id: 'bankId',
            meta: {
                filter: {
                    kind: 'select',
                    label: t('backoffice.bankBins.filters.bank'),
                    options: banks,
                },
            },
        }),
        column.accessor('panLength', {
            enableSorting: false,
            header: t('backoffice.bankBins.columns.panLength'),
            meta: {
                filter: {
                    kind: 'number',
                    label: t('backoffice.bankBins.filters.panLength'),
                },
            },
        }),
        column.accessor('status', {
            cell: info => <StatusChip status={info.getValue()} />,
            enableSorting: false,
            header: t('backoffice.bankBins.columns.status'),
            meta: {
                filter: statusFilter(t('backoffice.bankBins.filters.status')),
            },
        }),
        column.accessor('createDate', {
            cell: info => formatDateTime(info.getValue()),
            header: t('backoffice.bankBins.columns.createDate'),
        }),
    ]
}
