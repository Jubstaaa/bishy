import {
    EmptyState,
    formatAmount,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'
import { AccountActions } from '@/pages/accounts/account-actions'
import { PageTitle } from '@/shell/page-title'

export function AccountsPage() {
    const { data, isError, isPending, refetch } = useAccounts()
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.accounts.title')} />
            <PageHeader
                description={t('customer.accounts.description')}
                title={t('customer.accounts.title')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton
                    aria-busy="true"
                    className="h-24 w-full rounded-2xl"
                />
            ) : data.length ? (
                <ul className="flex flex-col gap-3">
                    {data.map(account => (
                        <li
                            className="flex flex-col gap-3 rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border sm:flex-row sm:items-center"
                            key={account.id}>
                            <div className="min-w-0 flex-1">
                                <p className="truncate font-medium text-foreground">
                                    {account.title}
                                </p>
                                {account.isCreated ? (
                                    <p className="text-sm text-muted-foreground">
                                        {t('customer.accounts.balance')}:{' '}
                                        {formatAmount(
                                            account.balance,
                                            account.currency
                                        )}
                                    </p>
                                ) : null}
                            </div>
                            <div className="flex gap-2">
                                <AccountActions account={account} />
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState title={t('customer.accounts.empty')} />
            )}
        </div>
    )
}
