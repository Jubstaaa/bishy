import type { EmployeeGetFaqsViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { PLATFORM_TYPES, USER_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Faq = EmployeeGetFaqsViewModel

const column = createColumnHelper<Faq>()

const columns = [
    column.accessor('question', {
        enableSorting: false,
        header: t('backoffice.faqs.columns.question'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.faqs.filters.question'),
            },
        },
    }),
    column.accessor('userType', {
        cell: info => (
            <OptionLabel options={USER_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.faqs.columns.userType'),
    }),
    column.accessor('platformType', {
        cell: info => (
            <OptionLabel options={PLATFORM_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.faqs.columns.platformType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.faqs.filters.platformType'),
                options: PLATFORM_TYPES,
            },
        },
    }),
    column.accessor('sequence', {
        enableSorting: false,
        header: t('backoffice.faqs.columns.sequence'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.faqs.columns.status'),
        meta: { filter: statusFilter(t('backoffice.faqs.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.faqs.columns.createDate'),
    }),
]

export function FaqList() {
    return (
        <ResourceListPage<Faq>
            basePath="/faqs"
            columns={columns}
            creatable
            resource="faqs"
            title={t('backoffice.faqs.title')}
        />
    )
}
