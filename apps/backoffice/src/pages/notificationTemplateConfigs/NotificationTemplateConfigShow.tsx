import type { EmployeeGetNotificationTemplateConfigByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function NotificationTemplateConfigShow() {
    return (
        <ShowPage<EmployeeGetNotificationTemplateConfigByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/notification-template-configs"
                    deletable
                    editable
                    id={id}
                    resource="notificationTemplateConfigs"
                />
            )}
            items={record => [
                {
                    label: t(
                        'backoffice.notificationTemplateConfigs.columns.sound'
                    ),
                    value: record.sound,
                },
                {
                    label: t(
                        'backoffice.notificationTemplateConfigs.columns.androidChannelId'
                    ),
                    value: record.androidChannelId,
                },
                {
                    label: t(
                        'backoffice.notificationTemplateConfigs.columns.status'
                    ),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t(
                        'backoffice.notificationTemplateConfigs.columns.createDate'
                    ),
                    value: formatDateTime(record.createDate),
                },
                ...localizedItems(record.localizations, [
                    {
                        label: t(
                            'backoffice.notificationTemplateConfigs.columns.title'
                        ),
                        name: 'title',
                    },
                ]),
            ]}
            title={t('backoffice.notificationTemplateConfigs.show.title')}
        />
    )
}
