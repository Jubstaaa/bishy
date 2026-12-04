import type { EmployeeGetTransactionByIdViewModel } from '@bishy/api'

import {
    BackButton,
    formatDateTime,
    formatMoney,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { TRANSACTION_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

export function TransactionShow() {
    return (
        <ShowPage<EmployeeGetTransactionByIdViewModel>
            actions={() => <BackButton />}
            items={record => [
                {
                    label: t('backoffice.transactions.columns.type'),
                    value: (
                        <OptionLabel
                            options={TRANSACTION_TYPES}
                            value={record.type}
                        />
                    ),
                },
                {
                    label: t('backoffice.transactions.columns.amount'),
                    value: formatMoney(record.amount, record.currency.code),
                },
                {
                    label: t('backoffice.transactions.columns.fee'),
                    value: formatMoney(record.fee, record.currency.code),
                },
                {
                    label: t('backoffice.transactions.columns.sender'),
                    value: record.senderName,
                },
                {
                    label: t('backoffice.transactions.columns.senderBalance'),
                    value: formatMoney(
                        record.senderBalance,
                        record.currency.code
                    ),
                },
                {
                    label: t('backoffice.transactions.columns.receiver'),
                    value: record.receiverName,
                },
                {
                    label: t('backoffice.transactions.columns.receiverBalance'),
                    value: formatMoney(
                        record.receiverBalance,
                        record.currency.code
                    ),
                },
                {
                    label: t('backoffice.transactions.columns.description'),
                    value: record.description,
                },
                {
                    label: t('backoffice.transactions.columns.date'),
                    value: formatDateTime(record.date),
                },
                {
                    label: t('backoffice.transactions.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
            ]}
            title={t('backoffice.transactions.show.title')}
        />
    )
}
