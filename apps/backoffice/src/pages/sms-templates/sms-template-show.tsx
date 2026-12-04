import type { EmployeeGetSmsTemplateByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { USER_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

export function SmsTemplateShow() {
    return (
        <ShowPage<EmployeeGetSmsTemplateByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/sms-templates"
                    deletable
                    editable
                    id={id}
                    resource="smsTemplates"
                />
            )}
            items={template => [
                {
                    label: t('backoffice.smsTemplates.columns.userType'),
                    value: (
                        <OptionLabel
                            options={USER_TYPES}
                            value={template.userType}
                        />
                    ),
                },
                {
                    label: t('backoffice.smsTemplates.columns.status'),
                    value: <StatusChip status={template.status} />,
                },
                {
                    label: t('backoffice.smsTemplates.columns.createDate'),
                    value: formatDateTime(template.createDate),
                },
                ...localizedItems(template.localizations, [
                    {
                        label: t('backoffice.smsTemplates.columns.content'),
                        name: 'content',
                    },
                ]),
            ]}
            title={t('backoffice.smsTemplates.show.title')}
        />
    )
}
