import { PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { Link } from 'react-router'

import { useCards } from '@/cards'
import { t } from '@/copy'
import { CardVisual } from '@/pages/cards/CardVisual'
import { PageTitle } from '@/shell/PageTitle'

export function CardsPage() {
    const { data, isError, isPending, refetch } = useCards()
    return (
        <div className="flex flex-col gap-6">
            <PageTitle title={t('customer.cards.title')} />
            <PageHeader title={t('customer.cards.title')} />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <div aria-busy="true" className="flex flex-col gap-4">
                    <Skeleton className="aspect-[1.586] w-full max-w-sm rounded-3xl" />
                </div>
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.cards.empty.description'),
                        title: t('customer.cards.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {data.items.map(card => (
                        <li key={card.id}>
                            <Link
                                aria-label={card.name}
                                className="block rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                to={`/cards/${card.id}`}>
                                <CardVisual card={card} />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
