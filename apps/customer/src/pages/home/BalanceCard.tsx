import { formatAmount, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'

export function BalanceCard() {
    const { created, defaultAccount, isError, isPending, refetch } =
        useAccounts()
    if (isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    if (isPending || !defaultAccount)
        return <Skeleton aria-busy="true" className="h-44 w-full rounded-3xl" />
    const others = created.filter(({ id }) => id !== defaultAccount.id)
    return (
        <section
            aria-label={t('customer.home.balance')}
            className="flex flex-col gap-4 rounded-3xl bg-hero p-6 text-white ring-1 ring-foreground/10">
            <div>
                <p className="text-sm">{t('customer.home.balance')}</p>
                <p className="mt-1 text-4xl font-semibold tabular-nums">
                    {formatAmount(
                        defaultAccount.balance,
                        defaultAccount.currency
                    )}
                </p>
                <p className="mt-2 text-sm">
                    {t('customer.home.availableBalance', {
                        amount: formatAmount(
                            defaultAccount.withdrawableBalance,
                            defaultAccount.currency
                        ),
                    })}
                </p>
            </div>
            {others.length > 0 ? (
                <ul
                    aria-label={t('customer.home.accounts')}
                    className="flex flex-wrap gap-2">
                    {others.map(account => (
                        <li
                            className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium tabular-nums"
                            key={account.id}>
                            {account.title}{' '}
                            {formatAmount(account.balance, account.currency)}
                        </li>
                    ))}
                </ul>
            ) : null}
        </section>
    )
}
