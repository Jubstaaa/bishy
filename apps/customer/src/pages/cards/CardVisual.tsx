import type { CustomerGetCardByIdForCustomerViewModel } from '@bishy/api'

import { Chip } from '@heroui/react'

import { maskedNumber } from '@/cards'
import { t } from '@/copy'

type Card = Pick<
    CustomerGetCardByIdForCustomerViewModel,
    'isActive' | 'isBlocked' | 'isVirtual' | 'name' | 'number'
>

export function CardStatus({
    card,
}: {
    card: Pick<Card, 'isActive' | 'isBlocked'>
}) {
    const state = card.isBlocked
        ? 'blocked'
        : card.isActive
          ? 'active'
          : 'inactive'
    return (
        <Chip
            color={
                state === 'active'
                    ? 'success'
                    : state === 'blocked'
                      ? 'danger'
                      : 'default'
            }
            size="sm"
            variant="soft">
            {t(`customer.cards.status.${state}`)}
        </Chip>
    )
}

export function CardVisual({ card }: { card: Card }) {
    return (
        <div
            className={`flex aspect-[1.586] w-full max-w-sm flex-col justify-between rounded-3xl p-5 text-white shadow-surface ${card.isVirtual ? 'bg-hero' : 'bg-card-physical'}`}>
            <div className="flex items-start justify-between gap-2">
                <p className="font-semibold">{card.name}</p>
                <CardStatus card={card} />
            </div>
            <p className="text-xl font-medium tracking-widest tabular-nums">
                {maskedNumber(card.number)}
            </p>
        </div>
    )
}
