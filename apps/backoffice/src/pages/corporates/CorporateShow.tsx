import type { EmployeeGetCorporateByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function CorporateShow() {
    return (
        <ShowPage<EmployeeGetCorporateByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/corporates"
                    deletable
                    editable
                    id={id}
                    resource="corporates"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.corporates.columns.imageUrl'),
                    value: <ImageThumb image={record.imageUrl} />,
                },
                {
                    label: t('backoffice.corporates.columns.name'),
                    value: record.name,
                },
                {
                    label: t('backoffice.corporates.columns.displayName'),
                    value: record.displayName,
                },
                {
                    label: t('backoffice.corporates.columns.accountCode'),
                    value: record.accountCode,
                },
                {
                    label: t('backoffice.corporates.columns.email'),
                    value: record.email,
                },
                {
                    label: t('backoffice.corporates.columns.role'),
                    value: record.role.name,
                },
                {
                    label: t('backoffice.corporates.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t('backoffice.corporates.columns.createDate'),
                    value: formatDateTime(record.createDate),
                },
            ]}
            title={t('backoffice.corporates.show.title')}
        />
    )
}
