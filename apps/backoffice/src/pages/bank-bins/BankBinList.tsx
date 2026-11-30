import type { EmployeeGetBankBinsViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetBankBinsViewModel

const column = createColumnHelper<Row>()

const columns = [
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
    }),
    column.accessor('panLength', {
        enableSorting: false,
        header: t('backoffice.bankBins.columns.panLength'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.bankBins.columns.status'),
        meta: { filter: statusFilter(t('backoffice.bankBins.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.bankBins.columns.createDate'),
    }),
]

export function BankBinList() {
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
