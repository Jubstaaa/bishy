import type { EmployeeGetOrganizationCategoriesViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetOrganizationCategoriesViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('backoffice.organizationCategories.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.organizationCategories.filters.title'),
            },
        },
    }),
    column.accessor('lightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.organizationCategories.columns.lightImageUrl'),
    }),
    column.accessor('darkImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.organizationCategories.columns.darkImageUrl'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.organizationCategories.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.organizationCategories.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.organizationCategories.columns.createDate'),
    }),
]

export function OrganizationCategoryList() {
    return (
        <ResourceListPage<Row>
            basePath="/organization-categories"
            columns={columns}
            creatable
            resource="organizationCategories"
            title={t('backoffice.organizationCategories.title')}
        />
    )
}
