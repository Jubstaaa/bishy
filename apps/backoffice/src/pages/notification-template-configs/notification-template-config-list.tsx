import type { EmployeeGetNotificationTemplateConfigsViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetNotificationTemplateConfigsViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.notificationTemplateConfigs.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t(
                    'backoffice.notificationTemplateConfigs.filters.title'
                ),
            },
        },
    }),
    column.accessor('sound', {
        enableSorting: false,
        header: t('backoffice.notificationTemplateConfigs.columns.sound'),
    }),
    column.accessor('androidChannelId', {
        enableSorting: false,
        header: t(
            'backoffice.notificationTemplateConfigs.columns.androidChannelId'
        ),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.notificationTemplateConfigs.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.notificationTemplateConfigs.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.notificationTemplateConfigs.columns.createDate'),
    }),
]

export function NotificationTemplateConfigList() {
    return (
        <ResourceListPage<Row>
            basePath="/notification-template-configs"
            columns={columns}
            creatable
            resource="notificationTemplateConfigs"
            title={t('backoffice.notificationTemplateConfigs.title')}
        />
    )
}
