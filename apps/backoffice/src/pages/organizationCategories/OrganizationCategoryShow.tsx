import type { EmployeeGetOrganizationCategoryByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function OrganizationCategoryShow() {
    return (
        <ShowPage<EmployeeGetOrganizationCategoryByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/organization-categories"
                    deletable
                    editable
                    id={id}
                    resource="organizationCategories"
                />
            )}
            items={record => [
                {
                    label: t(
                        'backoffice.organizationCategories.columns.lightImageUrl'
                    ),
                    value: <ImageThumb image={record.lightImageUrl} />,
                },
                {
                    label: t(
                        'backoffice.organizationCategories.columns.darkImageUrl'
                    ),
                    value: <ImageThumb image={record.darkImageUrl} />,
                },
                {
                    label: t(
                        'backoffice.organizationCategories.columns.status'
                    ),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t(
                        'backoffice.organizationCategories.columns.createDate'
                    ),
                    value: formatDateTime(record.createDate),
                },
                ...localizedItems(record.localizations, [
                    {
                        label: t(
                            'backoffice.organizationCategories.columns.title'
                        ),
                        name: 'title',
                    },
                ]),
            ]}
            title={t('backoffice.organizationCategories.show.title')}
        />
    )
}
