import type { EmployeeGetTemplateParametersViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { FIELD_TYPES, YES_NO, yesNo } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Row = EmployeeGetTemplateParametersViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('tag', {
        enableSorting: false,
        header: t('backoffice.templateParameters.columns.tag'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.templateParameters.filters.tag'),
            },
        },
    }),
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.templateParameters.columns.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.templateParameters.filters.name'),
            },
        },
    }),
    column.accessor('fieldType', {
        cell: info => (
            <OptionLabel options={FIELD_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.templateParameters.columns.fieldType'),
    }),
    column.accessor('isAutomated', {
        cell: info => yesNo(info.getValue()),
        enableSorting: false,
        header: t('backoffice.templateParameters.columns.isAutomated'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.templateParameters.filters.isAutomated'),
                options: YES_NO,
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.templateParameters.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.templateParameters.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.templateParameters.columns.createDate'),
    }),
]

export function TemplateParameterList() {
    return (
        <ResourceListPage<Row>
            basePath="/template-parameters"
            columns={columns}
            creatable
            resource="templateParameters"
            title={t('backoffice.templateParameters.title')}
        />
    )
}
