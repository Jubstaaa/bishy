import type { EmployeeGetBrandByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function BrandShow() {
    return (
        <ShowPage<EmployeeGetBrandByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/brands"
                    deletable
                    editable
                    id={id}
                    resource="brands"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.brands.columns.imageUrl'),
                    value: <ImageThumb image={record.imageUrl} />,
                },
                {
                    label: t('backoffice.brands.columns.name'),
                    value: `${record.name} ${record.surname}`,
                },
                {
                    label: t('backoffice.brands.columns.title'),
                    value: record.title,
                },
                {
                    label: t('backoffice.brands.columns.email'),
                    value: record.email,
                },
                {
                    label: t('backoffice.brands.columns.role'),
                    value: record.role.name,
                },
                {
                    label: t('backoffice.brands.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t('backoffice.brands.columns.createDate'),
                    value: formatDateTime(record.createDate),
                },
            ]}
            title={t('backoffice.brands.show.title')}
        />
    )
}
