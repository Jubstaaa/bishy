import type { EmployeeGetStoryCategoriesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetStoryCategoriesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.storyCategories.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.storyCategories.filters.title'),
            },
        },
    }),
    column.accessor('lightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.storyCategories.columns.lightImage'),
    }),
    column.accessor('darkImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.storyCategories.columns.darkImage'),
    }),
    column.accessor('sequence', {
        enableSorting: false,
        header: t('backoffice.storyCategories.columns.sequence'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.storyCategories.filters.sequence'),
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.storyCategories.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.storyCategories.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.storyCategories.columns.createDate'),
    }),
]

export function StoryCategoryList() {
    return (
        <ResourceListPage<Row>
            basePath="/story-categories"
            columns={columns}
            creatable
            resource="storyCategories"
            title={t('backoffice.storyCategories.title')}
        />
    )
}
