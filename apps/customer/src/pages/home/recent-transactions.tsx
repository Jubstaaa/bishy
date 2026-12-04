import { StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'
import { TransactionRow } from '@/pages/transactions/transaction-row'
import { Section } from '@/shell/section'

const SKELETON_ROWS = 3

export function RecentTransactions() {
    const { defaultAccount, isError, isPending, refetch } = useAccounts()
    return (
        <Section
            action={{ label: t('customer.home.seeAll'), to: '/transactions' }}
            title={t('customer.home.recent')}>
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <div aria-busy="true" className="flex flex-col gap-2">
                    {Array.from({ length: SKELETON_ROWS }, (_, index) => (
                        <Skeleton className="h-16 rounded-2xl" key={index} />
                    ))}
                </div>
            ) : !defaultAccount ||
              defaultAccount.lastTransactions.length === 0 ? (
                <StateMessage isError={false} onRetry={() => undefined} />
            ) : (
                <ul className="flex flex-col gap-2">
                    {defaultAccount.lastTransactions.map(transaction => (
                        <li key={transaction.id}>
                            <TransactionRow transaction={transaction} />
                        </li>
                    ))}
                </ul>
            )}
        </Section>
    )
}
