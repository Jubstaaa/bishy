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
                                className="flex flex-col gap-1 rounded-xl p-4 ring-1 ring-foreground/10 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                to={`/bank-accounts/${account.id}`}>
                                <span className="font-medium">
                                    {account.name}
                                </span>
                                <span className="text-sm text-muted-foreground">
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
