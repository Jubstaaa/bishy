import type { EmployeeGetBankByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function BankShow() {
    return (
        <ShowPage<EmployeeGetBankByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/banks"
                    deletable
                    editable
                    id={id}
                    resource="banks"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.banks.columns.lightImageUrl'),
                    value: <ImageThumb image={record.lightImageUrl} />,
                },
                {
                    label: t('backoffice.banks.columns.darkImageUrl'),
                    value: <ImageThumb image={record.darkImageUrl} />,
                },
                {
                    label: t('backoffice.banks.columns.name'),
                    value: record.name,
                },
                {
                    label: t('backoffice.banks.columns.code'),
                    value: record.code,
                },
                {
                    label: t('backoffice.banks.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t('backoffice.banks.columns.createDate'),
                    value: formatDateTime(record.createDate),
                },
            ]}
            title={t('backoffice.banks.show.title')}
        />
    )
}
