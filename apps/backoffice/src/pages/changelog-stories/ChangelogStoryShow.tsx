import type { EmployeeGetByIdChangelogStoryViewModel } from '@bishy/api'

import {
    localizedMediaItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { useParams } from 'react-router'

import { t } from '@/copy'

export function ChangelogStoryShow() {
    const { id = '' } = useParams()
    return (
        <ShowPage<EmployeeGetByIdChangelogStoryViewModel>
            actions={() => (
                <RecordActions
                    basePath="/changelog-stories"
                    deletable
                    editable
                    id={id}
                    resource="changelogStories"
                />
            )}
            items={story => [
                {
                    label: t('backoffice.changelogStories.columns.name'),
                    value: story.name,
                },
                {
                    label: t('backoffice.changelogStories.columns.sequence'),
                    value: story.sequence,
                },
                {
                    label: t(
                        'backoffice.changelogStories.columns.iosAppVersion'
                    ),
                    value: story.iosAppVersion,
                },
                {
                    label: t(
                        'backoffice.changelogStories.columns.androidAppVersion'
                    ),
                    value: story.androidAppVersion,
                },
                {
                    label: t(
                        'backoffice.changelogStories.columns.harmonyOsAppVersion'
                    ),
                    value: story.harmonyOsAppVersion,
                },
                {
                    label: t('backoffice.changelogStories.columns.status'),
                    value: <StatusChip status={story.status} />,
                },
                ...localizedMediaItems(
                    story.localizations,
                    t('backoffice.changelogStories.columns.file')
                ),
            ]}
            title={t('backoffice.changelogStories.show.title')}
        />
    )
}
