import type { EmployeeGetStoryCategoryByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function StoryCategoryShow() {
    return (
        <ShowPage<EmployeeGetStoryCategoryByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/story-categories"
                    deletable
                    editable
                    id={id}
                    resource="storyCategories"
                />
            )}
            items={category => [
                {
                    label: t('backoffice.storyCategories.columns.sequence'),
                    value: category.sequence,
                },
                {
                    label: t('backoffice.storyCategories.columns.status'),
                    value: <StatusChip status={category.status} />,
                },
                {
                    label: t('backoffice.storyCategories.columns.createDate'),
                    value: formatDateTime(category.createDate),
                },
                ...localizedItems(category.localizations, [
                    {
                        label: t('backoffice.storyCategories.columns.title'),
                        name: 'title',
                    },
                ]),
            ]}
            title={t('backoffice.storyCategories.show.title')}
        />
    )
}
