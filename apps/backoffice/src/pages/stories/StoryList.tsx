import type { EmployeeGetStoriesViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    MediaThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { PLATFORM_TYPES, STORY_TYPES } from '@/enumOptions'
import { OptionLabel } from '@/OptionLabel'

type Row = EmployeeGetStoriesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('description', {
        enableSorting: false,
        header: t('backoffice.stories.columns.description'),
    }),
    column.accessor('storyCategoryTitle', {
        enableSorting: false,
        header: t('backoffice.stories.columns.category'),
    }),
    column.accessor('imageUrl', {
        cell: info => (
            <MediaThumb
                image={info.getValue()}
                videoUrl={info.row.original.videoUrl}
            />
        ),
        enableSorting: false,
        header: t('backoffice.stories.columns.file'),
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel options={STORY_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.stories.columns.type'),
    }),
    column.accessor('content', {
        enableSorting: false,
        header: t('backoffice.stories.columns.content'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.stories.filters.content'),
            },
        },
    }),
    column.accessor('startDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.stories.columns.startDate'),
    }),
    column.accessor('platformType', {
        cell: info => (
            <OptionLabel options={PLATFORM_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.stories.columns.platformType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.stories.filters.platformType'),
                options: PLATFORM_TYPES,
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.stories.columns.status'),
        meta: { filter: statusFilter(t('backoffice.stories.filters.status')) },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.stories.columns.createDate'),
    }),
    ...dateRangeColumns<Row>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function StoryList() {
    return (
        <ResourceListPage<Row>
            basePath="/stories"
            columns={columns}
            creatable
            resource="stories"
            title={t('backoffice.stories.title')}
        />
    )
}
