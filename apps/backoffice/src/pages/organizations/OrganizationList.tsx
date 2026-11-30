import type { EmployeeGetOrganizationsViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetOrganizationsViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.organizations.columns.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.organizations.filters.name'),
            },
        },
    }),
    column.accessor('definitionKey', {
        enableSorting: false,
        header: t('backoffice.organizations.columns.definitionKey'),
    }),
    column.accessor('imageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.organizations.columns.imageUrl'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.organizations.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.organizations.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.organizations.columns.createDate'),
    }),
]

export function OrganizationList() {
    return (
        <ResourceListPage<Row>
            basePath="/organizations"
            columns={columns}
            creatable
            resource="organizations"
            title={t('backoffice.organizations.title')}
        />
    )
}
