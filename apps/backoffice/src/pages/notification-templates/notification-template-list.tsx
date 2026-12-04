import type { EmployeeGetNotificationTemplatesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { NOTIFICATION_TYPES, PLATFORM_TYPES, USER_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Row = EmployeeGetNotificationTemplatesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.notificationTemplates.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.notificationTemplates.filters.title'),
            },
        },
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel options={NOTIFICATION_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.notificationTemplates.columns.type'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.notificationTemplates.filters.type'),
                options: NOTIFICATION_TYPES,
            },
        },
    }),
    column.accessor('userType', {
        cell: info => (
            <OptionLabel options={USER_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.notificationTemplates.columns.userType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.notificationTemplates.filters.userType'),
                options: USER_TYPES,
            },
        },
    }),
    column.accessor('platformType', {
        cell: info => (
            <OptionLabel options={PLATFORM_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.notificationTemplates.columns.platformType'),
        meta: {
            filter: {
                kind: 'select',
                label: t(
                    'backoffice.notificationTemplates.filters.platformType'
                ),
                options: PLATFORM_TYPES,
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.notificationTemplates.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.notificationTemplates.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.notificationTemplates.columns.createDate'),
    }),
]

export function NotificationTemplateList() {
    return (
        <ResourceListPage<Row>
            basePath="/notification-templates"
            columns={columns}
            creatable
            resource="notificationTemplates"
            title={t('backoffice.notificationTemplates.title')}
        />
    )
}
