import type { Locale } from '@bishy/i18n'

import { DiscountType } from '@bishy/api'

import type { Cashback } from '@/lib/api-types'

const INTL_LOCALE: Record<Locale, string> = { en: 'en-US', tr: 'tr-TR' }

export function formatAmount(
    amount: number,
    symbol: string,
    locale: Locale
): string {
    return `${new Intl.NumberFormat(INTL_LOCALE[locale], { maximumFractionDigits: 2 }).format(amount)} ${symbol}`
}

export function formatDiscount(
    cashback: Pick<Cashback, 'currency' | 'discount' | 'discountType'>,
    locale: Locale
): string {
    return cashback.discountType === DiscountType.PERCENTAGE
        ? new Intl.NumberFormat(INTL_LOCALE[locale], {
              maximumFractionDigits: 2,
              style: 'percent',
          }).format(cashback.discount / 100)
        : formatAmount(cashback.discount, cashback.currency.symbol, locale)
}
