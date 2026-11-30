import type { EmployeeGetBankBinByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function BankBinShow() {
    return (
        <ShowPage<EmployeeGetBankBinByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/bank-bins"
                    deletable
                    editable
                    id={id}
                    resource="bankBins"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.bankBins.columns.bin'),
                    value: record.bin,
                },
                {
                    label: t('backoffice.bankBins.columns.bank'),
                    value: record.bank.name,
                },
                {
                    label: t('backoffice.bankBins.columns.panLength'),
                    value: record.panLength,
                },
                {
                    label: t('backoffice.bankBins.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t('backoffice.bankBins.columns.createDate'),
                    value: formatDateTime(record.createDate),
                },
            ]}
            title={t('backoffice.bankBins.show.title')}
        />
    )
}
