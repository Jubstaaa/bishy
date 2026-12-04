import type { EmployeeGetFaqByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { PLATFORM_TYPES, USER_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

export function FaqShow() {
    return (
        <ShowPage<EmployeeGetFaqByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/faqs"
                    deletable
                    editable
                    id={id}
                    resource="faqs"
                />
            )}
            items={faq => [
                {
                    label: t('backoffice.faqs.columns.userType'),
                    value: (
                        <OptionLabel
                            options={USER_TYPES}
                            value={faq.userType}
                        />
                    ),
                },
                {
                    label: t('backoffice.faqs.columns.platformType'),
                    value: (
                        <OptionLabel
                            options={PLATFORM_TYPES}
                            value={faq.platformType}
                        />
                    ),
                },
                {
                    label: t('backoffice.faqs.columns.sequence'),
                    value: faq.sequence,
                },
                {
                    label: t('backoffice.faqs.columns.status'),
                    value: <StatusChip status={faq.status} />,
                },
                {
                    label: t('backoffice.faqs.columns.createDate'),
                    value: formatDateTime(faq.createDate),
                },
                ...localizedItems(faq.localizations, [
                    {
                        label: t('backoffice.faqs.columns.question'),
                        name: 'question',
                    },
                    {
                        label: t('backoffice.faqs.columns.answer'),
                        name: 'answer',
                    },
                ]),
            ]}
            title={t('backoffice.faqs.show.title')}
        />
    )
}
