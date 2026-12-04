import type { CustomerGetTransactionsForCustomerViewModel } from '@bishy/api'
import type { ReactElement } from 'react'

import { formatAmount, formatDateTime } from '@bishy/dashboard'
import {
    ArrowLeftRight,
    Ban,
    Banknote,
    Circle,
    Gift,
    Receipt,
    ShoppingBag,
    TrendingDown,
    TrendingUp,
    Trophy,
    Undo2,
    Wallet,
} from 'lucide-react'
import { Link } from 'react-router'

import { t } from '@/copy'
import { TYPE_KEYS } from '@/pages/transactions/transaction-types'

type TransactionType = CustomerGetTransactionsForCustomerViewModel['type']

const ICON_SIZE = 20

const ICONS: Record<TransactionType, ReactElement> = {
    0: <Circle size={ICON_SIZE} />,
    1: <Ban size={ICON_SIZE} />,
    2: <Wallet size={ICON_SIZE} />,
    3: <ShoppingBag size={ICON_SIZE} />,
    4: <Banknote size={ICON_SIZE} />,
    5: <Gift size={ICON_SIZE} />,
    6: <ArrowLeftRight size={ICON_SIZE} />,
    7: <Undo2 size={ICON_SIZE} />,
    8: <Trophy size={ICON_SIZE} />,
    9: <Receipt size={ICON_SIZE} />,
    10: <TrendingUp size={ICON_SIZE} />,
    11: <TrendingDown size={ICON_SIZE} />,
}

export function TransactionRow({
    transaction: { amount, currency, date, id, title, type },
}: {
    transaction: CustomerGetTransactionsForCustomerViewModel
}) {
    const isIncoming = amount > 0
    return (
        <Link
            className="flex items-center gap-3 rounded-2xl bg-card shadow-xs p-3 ring-1 ring-border outline-none transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            to={`/transactions/${id}`}>
            <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-foreground">
                {ICONS[type]}
            </span>
            <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{title}</p>
                <p className="truncate text-sm text-muted-foreground">
                    {t(`customer.transactions.types.${TYPE_KEYS[type]}`)} ·{' '}
                    {formatDateTime(date)}
                </p>
            </div>
            <p
                className={`shrink-0 font-semibold tabular-nums ${isIncoming ? 'text-emerald-600' : 'text-foreground'}`}>
                {isIncoming ? '+' : ''}
                {formatAmount(amount, currency)}
            </p>
        </Link>
    )
}
