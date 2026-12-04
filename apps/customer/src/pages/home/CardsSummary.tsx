import { StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { ChevronRight, CreditCard01 } from '@untitledui/icons'
import { Link } from 'react-router'

import { maskedNumber, useCards } from '@/cards'
import { t } from '@/copy'
import { CardStatus } from '@/pages/cards/CardVisual'
import { Section } from '@/shell/Section'

export function CardsSummary() {
    const { data, isError, isPending, refetch } = useCards()
    return (
        <Section
            action={{ label: t('customer.home.seeAll'), to: '/cards' }}
            title={t('customer.home.cards')}>
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-16 rounded-2xl" />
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
                <ul className="flex flex-col gap-2">
                    {data.items.map(card => (
                        <li key={card.id}>
                            <Link
                                className="flex items-center gap-3 rounded-2xl bg-ui-primary p-3 ring-1 ring-ui-secondary outline-none transition-colors hover:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                                to={`/cards/${card.id}`}>
                                <span
                                    aria-hidden="true"
                                    className="grid size-10 shrink-0 place-items-center rounded-full bg-ui-secondary">
                                    <CreditCard01 size={20} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate font-medium">
                                        {card.name}
                                    </span>
                                    <span className="block text-sm tabular-nums text-tertiary">
                                        {maskedNumber(card.lastFour)}
                                    </span>
                                </span>
                                <CardStatus card={card} />
                                <ChevronRight
                                    aria-hidden="true"
                                    className="text-tertiary"
                                    size={18}
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </Section>
    )
}
