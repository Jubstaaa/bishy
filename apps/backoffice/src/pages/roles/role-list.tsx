import type { EmployeeGetRolesViewModel } from '@bishy/api'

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

type Role = EmployeeGetRolesViewModel

const column = createColumnHelper<Role>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.roles.columns.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.roles.filters.name'),
            },
        },
    }),
    column.accessor('key', {
        enableSorting: false,
        header: t('backoffice.roles.columns.key'),
    }),
    column.accessor('userType', {
        cell: info => (
            <OptionLabel options={USER_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.roles.columns.userType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.roles.filters.userType'),
                options: USER_TYPES,
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.roles.columns.status'),
        meta: { filter: statusFilter(t('backoffice.roles.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.roles.columns.createDate'),
    }),
]

export function RoleList() {
    return (
        <ResourceListPage<Role>
            basePath="/roles"
            columns={columns}
            creatable
            resource="roles"
            title={t('backoffice.roles.title')}
        />
    )
}
