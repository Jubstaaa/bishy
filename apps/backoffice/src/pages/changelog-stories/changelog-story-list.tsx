import type { EmployeeGetChangelogStoriesViewModel } from '@bishy/api'

import {
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetChangelogStoriesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.changelogStories.columns.name'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.changelogStories.filters.name'),
            },
        },
    }),
    column.accessor('imageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.changelogStories.columns.file'),
    }),
    column.accessor('iosAppVersion', {
        enableSorting: false,
        header: t('backoffice.changelogStories.columns.iosAppVersion'),
    }),
    column.accessor('androidAppVersion', {
        enableSorting: false,
        header: t('backoffice.changelogStories.columns.androidAppVersion'),
    }),
    column.accessor('harmonyOsAppVersion', {
        enableSorting: false,
        header: t('backoffice.changelogStories.columns.harmonyOsAppVersion'),
    }),
    column.accessor('sequence', {
        enableSorting: false,
        header: t('backoffice.changelogStories.columns.sequence'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.changelogStories.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.changelogStories.filters.status')
            ),
        },
    }),
]

export function ChangelogStoryList() {
    return (
        <ResourceListPage<Row>
            basePath="/changelog-stories"
            columns={columns}
            creatable
            resource="changelogStories"
            title={t('backoffice.changelogStories.title')}
        />
    )
}
