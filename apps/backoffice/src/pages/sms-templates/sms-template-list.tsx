import type { EmployeeGetSmsTemplatesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { USER_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type SmsTemplate = EmployeeGetSmsTemplatesViewModel

const column = createColumnHelper<SmsTemplate>()

const columns = [
    column.accessor('content', {
        enableSorting: false,
        header: t('backoffice.smsTemplates.columns.content'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.smsTemplates.filters.content'),
            },
            wrap: true,
        },
    }),
    column.accessor('userType', {
        cell: info => (
            <OptionLabel options={USER_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.smsTemplates.columns.userType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.smsTemplates.filters.userType'),
                options: USER_TYPES,
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.smsTemplates.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.smsTemplates.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.smsTemplates.columns.createDate'),
    }),
]

export function SmsTemplateList() {
    return (
        <ResourceListPage<SmsTemplate>
            basePath="/sms-templates"
            columns={columns}
            creatable
            resource="smsTemplates"
            title={t('backoffice.smsTemplates.title')}
        />
    )
}
