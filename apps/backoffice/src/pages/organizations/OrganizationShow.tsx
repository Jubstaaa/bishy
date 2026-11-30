import type { EmployeeGetOrganizationByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function OrganizationShow() {
    return (
        <ShowPage<EmployeeGetOrganizationByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/organizations"
                    deletable
                    editable
                    id={id}
                    resource="organizations"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.organizations.columns.name'),
                    value: record.name,
                },
                {
                    label: t('backoffice.organizations.columns.definitionKey'),
                    value: record.definitionKey ?? '-',
                },
                {
                    label: t('backoffice.organizations.columns.category'),
                    value: record.organizationCategory?.title ?? '-',
                },
                {
                    label: t('backoffice.organizations.columns.imageUrl'),
                    value: <ImageThumb image={record.imageUrl} />,
                },
                {
                    label: t('backoffice.organizations.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t('backoffice.organizations.columns.createDate'),
                    value: formatDateTime(record.createDate),
                },
            ]}
            title={t('backoffice.organizations.show.title')}
        />
    )
}
