import type { EmployeeGetVposAppliesViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type VposApply = EmployeeGetVposAppliesViewModel

const column = createColumnHelper<VposApply>()

const columns = [
    column.accessor('companyName', {
        enableSorting: false,
        header: t('backoffice.vposApplies.columns.companyName'),
        id: 'company',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.vposApplies.filters.company'),
            },
        },
    }),
    column.accessor('fullName', {
        enableSorting: false,
        header: t('backoffice.vposApplies.columns.fullName'),
        id: 'name',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.vposApplies.filters.name'),
            },
        },
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.vposApplies.columns.phone'),
    }),
    column.accessor('email', {
        enableSorting: false,
        header: t('backoffice.vposApplies.columns.email'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.vposApplies.columns.createDate'),
    }),
    ...dateRangeColumns<VposApply>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function VposApplyList() {
    return (
        <ResourceListPage<VposApply>
            basePath="/vpos-applies"
            columns={columns}
            resource="vposApplies"
            title={t('backoffice.vposApplies.title')}
        />
    )
}
