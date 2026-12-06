import { DiscountType } from '@bishy/api'

import type { Cashback } from '@/lib/api-types'

const AMOUNT = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 })

export function formatAmount(amount: number, symbol: string): string {
    return `${AMOUNT.format(amount)} ${symbol}`
}

export function formatDiscount(
    cashback: Pick<Cashback, 'currency' | 'discount' | 'discountType'>
): string {
    return cashback.discountType === DiscountType.PERCENTAGE
        ? `%${AMOUNT.format(cashback.discount)}`
        : formatAmount(cashback.discount, cashback.currency.symbol)
}
