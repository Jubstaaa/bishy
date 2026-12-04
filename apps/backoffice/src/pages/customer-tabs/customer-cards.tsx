import type { EmployeeGetCardsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
    StatusChip,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { useCustomer } from '@/pages/customers/use-customer'

type Card = EmployeeGetCardsViewModel

const column = createColumnHelper<Card>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.customerTabs.cards.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.customerTabs.cards.name'),
            },
        },
    }),
    column.accessor('number', {
        enableSorting: false,
        header: t('backoffice.customerTabs.cards.number'),
    }),
    column.accessor('isVirtual', {
        cell: info =>
            t(
                info.getValue()
                    ? 'backoffice.common.yes'
                    : 'backoffice.common.no'
            ),
        enableSorting: false,
        header: t('backoffice.customerTabs.cards.isVirtual'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.customers.columns.status'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.customers.columns.createDate'),
    }),
    ...dateRangeColumns<Card>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CustomerCards() {
    const { userId } = useCustomer()
    return (
        <ResourceListPage<Card>
            columns={columns}
            embedded
            resource="customerCards"
            scope={{ field: 'userId', value: userId }}
            title={t('backoffice.customers.tabs.cards')}
        />
    )
}
