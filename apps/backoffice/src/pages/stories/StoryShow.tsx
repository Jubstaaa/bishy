import type { EmployeeGetStoryByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    localizedMediaItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { PLATFORM_TYPES, STORY_TYPES, USER_TYPES } from '@/enumOptions'
import { OptionLabel } from '@/OptionLabel'

export function StoryShow() {
    return (
        <ShowPage<EmployeeGetStoryByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/stories"
                    deletable
                    editable
                    id={id}
                    resource="stories"
                />
            )}
            items={story => [
                {
                    label: t('backoffice.stories.columns.category'),
                    value: story.storyCategory.title,
                },
                {
                    label: t('backoffice.stories.columns.type'),
                    value: (
                        <OptionLabel options={STORY_TYPES} value={story.type} />
                    ),
                },
                {
                    label: t('backoffice.stories.columns.content'),
                    value: story.content,
                },
                {
                    label: t('backoffice.stories.columns.startDate'),
                    value: formatDateTime(story.startDate),
                },
                {
                    label: t('backoffice.stories.columns.endDate'),
                    value: formatDateTime(story.endDate),
                },
                {
                    label: t('backoffice.stories.columns.sequence'),
                    value: story.sequence,
                },
                {
                    label: t('backoffice.stories.columns.userType'),
                    value: (
                        <OptionLabel
                            options={USER_TYPES}
                            value={story.userType}
                        />
                    ),
                },
                {
                    label: t('backoffice.stories.columns.platformType'),
                    value: (
                        <OptionLabel
                            options={PLATFORM_TYPES}
                            value={story.platformType}
                        />
                    ),
                },
                {
                    label: t('backoffice.stories.columns.status'),
                    value: <StatusChip status={story.status} />,
                },
                {
                    label: t('backoffice.stories.columns.createDate'),
                    value: formatDateTime(story.createDate),
                },
                ...localizedItems(story.localizations, [
                    {
                        label: t('backoffice.stories.columns.description'),
                        name: 'description',
                    },
                ]),
                ...localizedMediaItems(
                    story.localizations,
                    t('backoffice.stories.columns.file')
                ),
            ]}
            title={t('backoffice.stories.show.title')}
        />
    )
}
