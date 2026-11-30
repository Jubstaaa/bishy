import type { CustomerGetCardByIdForCustomerViewModel } from '@bishy/api'

import { StatusBadge } from '@bishy/dashboard'

import { maskedNumber } from '@/cards'
import { t } from '@/copy'

type Card = Pick<
    CustomerGetCardByIdForCustomerViewModel,
    'isActive' | 'isBlocked' | 'isVirtual' | 'name' | 'number'
>

const TONES = {
    active: 'success',
    blocked: 'danger',
    inactive: 'neutral',
} as const

export function CardStatus({
    card,
    onDark = false,
}: {
    card: Pick<Card, 'isActive' | 'isBlocked'>
    onDark?: boolean
}) {
    const state = card.isBlocked
        ? 'blocked'
        : card.isActive
          ? 'active'
          : 'inactive'
    const label = t(`customer.cards.status.${state}`)
    if (onDark)
        return (
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium">
                {label}
            </span>
        )
    return <StatusBadge tone={TONES[state]}>{label}</StatusBadge>
}

export function CardVisual({ card }: { card: Card }) {
    return (
        <div
            className={`flex aspect-[1.586] w-full max-w-sm flex-col justify-between rounded-3xl p-5 text-white ring-1 ring-foreground/10 ${card.isVirtual ? 'bg-hero' : 'bg-card-physical'}`}>
            <div className="flex items-start justify-between gap-2">
                <p className="font-semibold">{card.name}</p>
                <CardStatus card={card} onDark />
            </div>
            <p className="text-xl font-medium tracking-widest tabular-nums">
                {maskedNumber(card.number)}
            </p>
        </div>
    )
}
