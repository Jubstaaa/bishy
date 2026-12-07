import type { EmployeeGetCallRequestsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { CALL_REQUEST_STATUSES } from '@/enum-options'
import { OptionBadge } from '@/option-badge'

type CallRequest = EmployeeGetCallRequestsViewModel

const column = createColumnHelper<CallRequest>()

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.callRequests.columns.name'),
        id: 'name',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.callRequests.filters.name'),
            },
        },
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.callRequests.columns.phone'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.callRequests.filters.phone'),
            },
        },
    }),
    column.accessor('callRequestStatus', {
        cell: info => (
            <OptionBadge
                options={CALL_REQUEST_STATUSES}
                value={info.getValue()}
            />
        ),
        enableSorting: false,
        header: t('backoffice.callRequests.columns.callRequestStatus'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.callRequests.filters.status'),
                options: CALL_REQUEST_STATUSES,
            },
        },
    }),
    column.accessor('callCount', {
        enableSorting: false,
        header: t('backoffice.callRequests.columns.callCount'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.callRequests.columns.createDate'),
    }),
    column.accessor('updateDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.callRequests.columns.updateDate'),
    }),
    ...dateRangeColumns<CallRequest>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
    ...dateRangeColumns<CallRequest>({
        from: t('dashboard.table.updatedFrom'),
        ids: { from: 'updatedFrom', to: 'updatedTo' },
        to: t('dashboard.table.updatedTo'),
    }),
]

export function CallRequestList() {
    return (
        <ResourceListPage<CallRequest>
            basePath="/call-requests"
            columns={columns}
            resource="callRequests"
            title={t('backoffice.callRequests.title')}
        />
    )
}
