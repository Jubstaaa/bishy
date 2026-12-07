import type { EmployeeGetReferenceCodesViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    formatMoney,
    type ListScope,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type ReferenceCode = EmployeeGetReferenceCodesViewModel

const column = createColumnHelper<ReferenceCode>()

const columns = [
    column.accessor('code', {
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.code'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.referenceCodes.filters.code'),
            },
        },
    }),
    column.accessor('referrerAmount', {
        cell: info => formatMoney(info.getValue()),
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.referrerAmount'),
    }),
    column.accessor('referredAmount', {
        cell: info => formatMoney(info.getValue()),
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.referredAmount'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.referenceCodes.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.referenceCodes.columns.createDate'),
    }),
    ...dateRangeColumns<ReferenceCode>({
        from: t('dashboard.table.beginFrom'),
        ids: { from: 'beginFrom', to: 'beginTo' },
        to: t('dashboard.table.beginTo'),
    }),
    ...dateRangeColumns<ReferenceCode>({
        from: t('dashboard.table.finishFrom'),
        ids: { from: 'finishFrom', to: 'finishTo' },
        to: t('dashboard.table.finishTo'),
    }),
]

export function ReferenceCodeList({ scope }: { scope?: ListScope }) {
    return (
        <ResourceListPage<ReferenceCode>
            basePath="/reference-codes"
            columns={columns}
            creatable
            resource="referenceCodes"
            {...(scope ? { embedded: true, scope } : {})}
            title={t('backoffice.referenceCodes.title')}
        />
    )
}
