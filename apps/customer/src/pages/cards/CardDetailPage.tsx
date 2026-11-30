import { customerCardGetCardByIdOptions } from '@bishy/api'
import { DescriptionList, PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { maskedNumber } from '@/cards'
import { t } from '@/copy'
import { CardStatus, CardVisual } from '@/pages/cards/CardVisual'
import { PageTitle } from '@/shell/PageTitle'

export function CardDetailPage() {
    const { id = '' } = useParams()
    const {
        data: card,
        isError,
        isPending,
        refetch,
    } = useQuery(customerCardGetCardByIdOptions({ path: { id } }))
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={card?.name ?? t('customer.cards.title')} />
            <Link
                className="flex w-fit items-center gap-2 rounded text-sm font-medium text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
                to="/cards">
                <ArrowLeft aria-hidden="true" size={16} />
                {t('customer.cards.title')}
            </Link>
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
                    className="aspect-[1.586] w-full max-w-sm rounded-3xl"
                />
            ) : (
                <>
                    <PageHeader title={card.name} />
                    <CardVisual card={card} />
                    <DescriptionList
                        items={[
                            {
                                label: t('customer.cards.details.holder'),
                                value: card.holder,
                            },
                            {
                                label: t('customer.cards.details.number'),
                                value: maskedNumber(card.number),
                            },
                            {
                                label: t('customer.cards.details.validThru'),
                                value: `${card.month}/${card.year}`,
                            },
                            {
                                label: t('customer.cards.details.type'),
                                value: t(
                                    card.isVirtual
                                        ? 'customer.cards.type.virtual'
                                        : 'customer.cards.type.physical'
                                ),
                            },
                            {
                                label: t('customer.cards.details.status'),
                                value: <CardStatus card={card} />,
                            },
                            {
                                label: t('customer.cards.details.online'),
                                value: t(
                                    card.useOnlinePayment
                                        ? 'customer.cards.enabled'
                                        : 'customer.cards.disabled'
                                ),
                            },
                            {
                                label: t('customer.cards.details.contactless'),
                                value: t(
                                    card.useContactlessPayment
                                        ? 'customer.cards.enabled'
                                        : 'customer.cards.disabled'
                                ),
                            },
                        ]}
                    />
                    <p className="text-sm text-muted-foreground">
                        {t('customer.cards.secretNote')}
                    </p>
                </>
            )}
        </div>
    )
}
