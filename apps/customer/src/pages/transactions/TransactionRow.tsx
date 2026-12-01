import type { CustomerGetTransactionsForCustomerViewModel } from '@bishy/api'
import type { ReactElement } from 'react'

import { formatAmount, formatDateTime } from '@bishy/dashboard'
import {
    BankNote01,
    Circle,
    Gift01,
    Receipt,
    ReverseLeft,
    ShoppingBag01,
    SlashCircle01,
    SwitchHorizontal01,
    TrendDown01,
    TrendUp01,
    Trophy01,
    Wallet01,
} from '@untitledui/icons'
import { Link } from 'react-router'

import { t } from '@/copy'
import { TYPE_KEYS } from '@/pages/transactions/transactionTypes'

type TransactionType = CustomerGetTransactionsForCustomerViewModel['type']

const ICON_SIZE = 20

const ICONS: Record<TransactionType, ReactElement> = {
    0: <Circle size={ICON_SIZE} />,
    1: <SlashCircle01 size={ICON_SIZE} />,
    2: <Wallet01 size={ICON_SIZE} />,
    3: <ShoppingBag01 size={ICON_SIZE} />,
    4: <BankNote01 size={ICON_SIZE} />,
    5: <Gift01 size={ICON_SIZE} />,
    6: <SwitchHorizontal01 size={ICON_SIZE} />,
    7: <ReverseLeft size={ICON_SIZE} />,
    8: <Trophy01 size={ICON_SIZE} />,
    9: <Receipt size={ICON_SIZE} />,
    10: <TrendUp01 size={ICON_SIZE} />,
    11: <TrendDown01 size={ICON_SIZE} />,
}

export function TransactionRow({
    transaction: { amount, currency, date, id, title, type },
}: {
    transaction: CustomerGetTransactionsForCustomerViewModel
}) {
    const isIncoming = amount > 0
    return (
        <Link
            className="flex items-center gap-3 rounded-2xl bg-ui-primary shadow-xs p-3 ring-1 ring-ui-secondary outline-none transition-colors hover:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            to={`/transactions/${id}`}>
            <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-ui-secondary text-ui-primary">
                {ICONS[type]}
            </span>
            <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ui-primary">{title}</p>
                <p className="truncate text-sm text-tertiary">
                    {t(`customer.transactions.types.${TYPE_KEYS[type]}`)} ·{' '}
                    {formatDateTime(date)}
                </p>
            </div>
            <p
                className={`shrink-0 font-semibold tabular-nums ${isIncoming ? 'text-success-primary' : 'text-ui-primary'}`}>
                {isIncoming ? '+' : ''}
                {formatAmount(amount, currency)}
            </p>
        </Link>
    )
}
