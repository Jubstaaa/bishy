import type { EmployeeGetCustomerEventReportsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    filterOnlyColumn,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { TRANSACTION_TYPES } from '@/enum-options'
import { resources } from '@/resources'

import { eventDetails, eventPersonName } from './customer-event-fields'

type Event = EmployeeGetCustomerEventReportsViewModel

const column = createColumnHelper<Event>()

const EVENT_TYPES = [
    t('backoffice.customerEventTypes.none'),
    t('backoffice.customerEventTypes.transaction'),
    t('backoffice.customerEventTypes.transferRequest'),
    t('backoffice.customerEventTypes.newReference'),
    t('backoffice.customerEventTypes.bishyWheel'),
    t('backoffice.customerEventTypes.buyingProduct'),
]

const columns = [
    column.accessor(row => eventPersonName(row.entityData), {
        enableSorting: false,
        header: t('backoffice.customerEventReports.columns.name'),
        id: 'name',
    }),
    column.accessor('accountCode', {
        enableSorting: false,
        header: t('backoffice.customerEventReports.columns.accountCode'),
    }),
    column.accessor('type', {
        cell: info => EVENT_TYPES[info.getValue()],
        enableSorting: false,
        header: t('backoffice.customerEventReports.columns.type'),
    }),
    column.accessor('date', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.customerEventReports.columns.date'),
    }),
    filterOnlyColumn<Event>('typeFilter', {
        kind: 'select',
        label: t('backoffice.customerEventReports.filters.type'),
        options: EVENT_TYPES.map((label, value) => ({ label, value })),
    }),
    filterOnlyColumn<Event>('transactionType', {
        kind: 'select',
        label: t('backoffice.customerEventReports.filters.transactionType'),
        options: TRANSACTION_TYPES,
    }),
    ...dateRangeColumns<Event>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CustomerEventReportList() {
    return (
        <ResourceListPage<Event>
            columns={columns}
            filtersCollapsed
            list={resources.customerEventReports.list}
            resource="customerEventReports"
            rowDialog={event => ({
                items: eventDetails(event),
                title: t('backoffice.customerEventReports.show'),
            })}
            title={t('backoffice.customerEventReports.title')}
        />
    )
}
