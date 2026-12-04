import { LinkButton, PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'

import { bankAccountsQuery } from '@/bankInstruments'
import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

export function BankAccountsPage() {
    const { data, isError, isPending, refetch } = useQuery(bankAccountsQuery())
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.bankAccounts.title')} />
            <PageHeader
                actions={
                    <LinkButton to="/bank-accounts/new" variant="default">
                        {t('customer.bankAccounts.add')}
                    </LinkButton>
                }
                description={t('customer.bankAccounts.tip')}
                title={t('customer.bankAccounts.title')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-20 w-full rounded-xl" />
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.bankAccounts.empty.description'),
                        title: t('customer.bankAccounts.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="flex flex-col gap-3">
                    {data.items.map(account => (
                        <li key={account.id}>
                            <Link
                                className="flex flex-col gap-1 rounded-xl bg-ui-primary p-4 shadow-xs ring-1 ring-ui-secondary outline-none transition-colors hover:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                                to={`/bank-accounts/${account.id}`}>
                                <span className="font-medium text-ui-primary">
                                    {account.name}
                                </span>
                                <span className="text-sm text-tertiary">
                                    {account.bankName}
                                </span>
                                <span className="text-sm tabular-nums">
                                    {account.iban}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
