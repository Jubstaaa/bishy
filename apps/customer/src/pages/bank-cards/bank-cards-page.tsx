import { LinkButton, PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'

import { bankCardsQuery } from '@/bank-instruments'
import { maskedNumber } from '@/cards'
import { t } from '@/copy'
import { PageTitle } from '@/shell/page-title'

export function BankCardsPage() {
    const { data, isError, isPending, refetch } = useQuery(bankCardsQuery())
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.bankCards.title')} />
            <PageHeader
                actions={
                    <LinkButton to="/bank-cards/new" variant="default">
                        {t('customer.bankCards.add')}
                    </LinkButton>
                }
                description={t('customer.bankCards.tip')}
                title={t('customer.bankCards.title')}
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
                        hint: t('customer.bankCards.empty.description'),
                        title: t('customer.bankCards.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="flex flex-col gap-3">
                    {data.items.map(card => (
                        <li key={card.id}>
                            <Link
                                className="flex flex-col gap-1 rounded-xl bg-card p-4 shadow-xs ring-1 ring-border outline-none transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                to={`/bank-cards/${card.id}`}>
                                <span className="font-medium text-foreground">
                                    {card.name}
                                </span>
                                <span className="text-sm text-muted-foreground tabular-nums">
                                    {maskedNumber(card.lastFour)}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
