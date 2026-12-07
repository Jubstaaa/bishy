import type { EmployeeGetFeedbacksViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    type ListScope,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { FEEDBACK_STATUSES } from '@/enum-options'
import { OptionBadge } from '@/option-badge'

type Feedback = EmployeeGetFeedbacksViewModel

const column = createColumnHelper<Feedback>()

const columns = [
    column.accessor(row => `${row.customerName} ${row.customerSurname}`, {
        enableSorting: false,
        header: t('backoffice.feedbacks.columns.customer'),
        id: 'customer',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.feedbacks.filters.customer'),
            },
        },
    }),
    column.accessor('customerAccountCode', {
        enableSorting: false,
        header: t('backoffice.feedbacks.columns.accountCode'),
        id: 'accountCode',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.feedbacks.filters.accountCode'),
            },
        },
    }),
    column.accessor('feedbackStatus', {
        cell: info => (
            <OptionBadge options={FEEDBACK_STATUSES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.feedbacks.columns.feedbackStatus'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.feedbacks.filters.status'),
                options: FEEDBACK_STATUSES,
            },
        },
    }),
    column.accessor('date', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.feedbacks.columns.date'),
    }),
    column.accessor('updateDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.feedbacks.columns.updateDate'),
    }),
    ...dateRangeColumns<Feedback>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
    ...dateRangeColumns<Feedback>({
        from: t('dashboard.table.updatedFrom'),
        ids: { from: 'updatedFrom', to: 'updatedTo' },
        to: t('dashboard.table.updatedTo'),
    }),
]

export function FeedbackList({ scope }: { scope?: ListScope }) {
    return (
        <ResourceListPage<Feedback>
            basePath="/feedbacks"
            columns={columns}
            resource="feedbacks"
            {...(scope ? { embedded: true, scope } : {})}
            title={t('backoffice.feedbacks.title')}
        />
    )
}
