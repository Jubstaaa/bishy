import type { EmployeeGetByIdChangelogStoryViewModel } from '@bishy/api'

import { RecordActions, ShowPage, StatusChip } from '@bishy/dashboard'
import { useParams } from 'react-router'

import { t } from '@/copy'

const MISSING = '-'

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
                    label: t(
                        'backoffice.changelogStories.columns.iosAppVersion'
                    ),
                    value: story.iosAppVersion ?? MISSING,
                },
                {
                    label: t(
                        'backoffice.changelogStories.columns.androidAppVersion'
                    ),
                    value: story.androidAppVersion ?? MISSING,
                },
                {
                    label: t(
                        'backoffice.changelogStories.columns.harmonyOsAppVersion'
                    ),
                    value: story.harmonyOsAppVersion ?? MISSING,
                },
                {
                    label: t('backoffice.changelogStories.columns.sequence'),
                    value: story.sequence,
                },
                {
                    label: t('backoffice.changelogStories.columns.status'),
                    value: <StatusChip status={story.status} />,
                },
            ]}
            title={t('backoffice.changelogStories.show.title')}
        />
    )
}
