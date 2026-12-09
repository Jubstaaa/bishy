import type { EmployeeGetFeedbackTemplatesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { FEEDBACK_TEMPLATE_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type FeedbackTemplate = EmployeeGetFeedbackTemplatesViewModel

const column = createColumnHelper<FeedbackTemplate>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.feedbackTemplates.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.feedbackTemplates.filters.title'),
            },
        },
    }),
    column.accessor('message', {
        enableSorting: false,
        header: t('backoffice.feedbackTemplates.columns.message'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.feedbackTemplates.filters.message'),
            },
            wrap: true,
        },
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel
                options={FEEDBACK_TEMPLATE_TYPES}
                value={info.getValue()}
            />
        ),
        enableSorting: false,
        header: t('backoffice.feedbackTemplates.columns.type'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.feedbackTemplates.filters.type'),
                options: FEEDBACK_TEMPLATE_TYPES,
            },
        },
    }),
    column.accessor('sequence', {
        enableSorting: false,
        header: t('backoffice.feedbackTemplates.columns.sequence'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.feedbackTemplates.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.feedbackTemplates.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.feedbackTemplates.columns.createDate'),
    }),
]

export function FeedbackTemplateList() {
    return (
        <ResourceListPage<FeedbackTemplate>
            basePath="/feedback-templates"
            columns={columns}
            creatable
            resource="feedbackTemplates"
            title={t('backoffice.feedbackTemplates.title')}
        />
    )
}
