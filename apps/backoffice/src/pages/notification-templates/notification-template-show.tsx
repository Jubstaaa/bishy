import type { EmployeeGetNotificationTemplateByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { NOTIFICATION_TYPES, PLATFORM_TYPES, USER_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

export function NotificationTemplateShow() {
    return (
        <ShowPage<EmployeeGetNotificationTemplateByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/notification-templates"
                    deletable
                    editable
                    id={id}
                    resource="notificationTemplates"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.notificationTemplates.columns.type'),
                    value: (
                        <OptionLabel
                            options={NOTIFICATION_TYPES}
                            value={record.type}
                        />
                    ),
                },
                {
                    label: t(
                        'backoffice.notificationTemplates.columns.userType'
                    ),
                    value: (
                        <OptionLabel
                            options={USER_TYPES}
                            value={record.userType}
                        />
                    ),
                },
                {
                    label: t(
                        'backoffice.notificationTemplates.columns.platformType'
                    ),
                    value: (
                        <OptionLabel
                            options={PLATFORM_TYPES}
                            value={record.platformType}
                        />
                    ),
                },
                {
                    label: t('backoffice.notificationTemplates.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t(
                        'backoffice.notificationTemplates.columns.createDate'
                    ),
                    value: formatDateTime(record.createDate),
                },
                ...localizedItems(record.localizations, [
                    {
                        label: t(
                            'backoffice.notificationTemplates.columns.title'
                        ),
                        name: 'title',
                    },
                    {
                        label: t(
                            'backoffice.notificationTemplates.columns.content'
                        ),
                        name: 'content',
                    },
                ]),
            ]}
            title={t('backoffice.notificationTemplates.show.title')}
        />
    )
}
