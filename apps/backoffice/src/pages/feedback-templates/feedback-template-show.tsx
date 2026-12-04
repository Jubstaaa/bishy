import type { EmployeeGetFeedbackTemplateByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import {
    FEEDBACK_TEMPLATE_TYPES,
    PLATFORM_TYPES,
    USER_TYPES,
} from '@/enum-options'
import { OptionLabel } from '@/option-label'

export function FeedbackTemplateShow() {
    return (
        <ShowPage<EmployeeGetFeedbackTemplateByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/feedback-templates"
                    deletable
                    editable
                    id={id}
                    resource="feedbackTemplates"
                />
            )}
            items={template => [
                {
                    label: t('backoffice.feedbackTemplates.columns.userType'),
                    value: (
                        <OptionLabel
                            options={USER_TYPES}
                            value={template.userType}
                        />
                    ),
                },
                {
                    label: t(
                        'backoffice.feedbackTemplates.columns.platformType'
                    ),
                    value: (
                        <OptionLabel
                            options={PLATFORM_TYPES}
                            value={template.platformType}
                        />
                    ),
                },
                {
                    label: t('backoffice.feedbackTemplates.columns.type'),
                    value: (
                        <OptionLabel
                            options={FEEDBACK_TEMPLATE_TYPES}
                            value={template.type}
                        />
                    ),
                },
                {
                    label: t('backoffice.feedbackTemplates.columns.sequence'),
                    value: template.sequence,
                },
                {
                    label: t('backoffice.feedbackTemplates.columns.status'),
                    value: <StatusChip status={template.status} />,
                },
                {
                    label: t('backoffice.feedbackTemplates.columns.createDate'),
                    value: formatDateTime(template.createDate),
                },
                ...localizedItems(template.localizations, [
                    {
                        label: t('backoffice.feedbackTemplates.columns.title'),
                        name: 'title',
                    },
                    {
                        label: t(
                            'backoffice.feedbackTemplates.columns.message'
                        ),
                        name: 'message',
                    },
                    {
                        label: t(
                            'backoffice.feedbackTemplates.columns.response'
                        ),
                        name: 'response',
                    },
                ]),
            ]}
            title={t('backoffice.feedbackTemplates.show.title')}
        />
    )
}
