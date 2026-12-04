import type { EmployeeGetAccountByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    formatMoney,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { AccountTransactions } from '@/pages/accounts/account-transactions'

export function AccountShow() {
    return (
        <ShowPage<EmployeeGetAccountByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/accounts"
                    id={id}
                    resource="accounts"
                />
            )}
            items={account => [
                {
                    label: t('backoffice.accounts.columns.iban'),
                    value: account.iban,
                },
                {
                    label: t('backoffice.accounts.columns.balance'),
                    value: formatMoney(account.balance),
                },
                {
                    label: t('backoffice.accounts.columns.creditBalance'),
                    value: formatMoney(account.creditBalance),
                },
                {
                    label: t('backoffice.accounts.columns.debitBalance'),
                    value: formatMoney(account.debitBalance),
                },
                {
                    label: t('backoffice.accounts.columns.isDefault'),
                    value: t(
                        account.isDefault
                            ? 'backoffice.common.yes'
                            : 'backoffice.common.no'
                    ),
                },
                {
                    label: t('backoffice.accounts.columns.status'),
                    value: <StatusChip status={account.status} />,
                },
                {
                    label: t('backoffice.accounts.columns.createDate'),
                    value: formatDateTime(account.createDate),
                },
            ]}
            title={t('backoffice.accounts.show.title')}>
            {({ id }) => <AccountTransactions accountId={id} />}
        </ShowPage>
    )
}
