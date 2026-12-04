import type { EmployeeGetContractedBankAccountByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function ContractedBankAccountShow() {
    return (
        <ShowPage<EmployeeGetContractedBankAccountByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/contracted-bank-accounts"
                    deletable
                    editable
                    id={id}
                    resource="contractedBankAccounts"
                />
            )}
            items={record => [
                {
                    label: t(
                        'backoffice.contractedBankAccounts.columns.bankName'
                    ),
                    value: record.bankName,
                },
                {
                    label: t(
                        'backoffice.contractedBankAccounts.columns.accountHolder'
                    ),
                    value: record.accountHolder,
                },
                {
                    label: t('backoffice.contractedBankAccounts.columns.iban'),
                    value: record.iban,
                },
                {
                    label: t(
                        'backoffice.contractedBankAccounts.columns.status'
                    ),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t(
                        'backoffice.contractedBankAccounts.columns.createDate'
                    ),
                    value: formatDateTime(record.createDate),
                },
            ]}
            title={t('backoffice.contractedBankAccounts.show.title')}
        />
    )
}
