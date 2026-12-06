import { DiscountType } from '@bishy/api'
const LOCALE = 'tr-TR'
const MISSING = '-'

const dateTime = new Intl.DateTimeFormat(LOCALE, {
    dateStyle: 'medium',
    timeStyle: 'short',
})
const number = new Intl.NumberFormat(LOCALE)

export function formatDateTime(value: null | string | undefined): string {
    return value ? dateTime.format(new Date(value)) : MISSING
}

export function formatMoney(value: number, currency = 'TRY'): string {
    return new Intl.NumberFormat(LOCALE, {
        currency,
        style: 'currency',
    }).format(value)
}

export function formatNumber(value: number): string {
    return number.format(value)
}

const amount = new Intl.NumberFormat(LOCALE, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
})

export interface CurrencyDisplay {
    isSymbolOnRight: boolean
    symbol: string
}

export interface Discount {
    currency: CurrencyDisplay
    discount: number
    discountType: DiscountType
}

export function formatAmount(
    value: number,
    { isSymbolOnRight, symbol }: CurrencyDisplay
): string {
    const digits = amount.format(Math.abs(value))
    const sign = value < 0 ? '-' : ''
    return isSymbolOnRight
        ? `${sign}${digits} ${symbol}`
        : `${sign}${symbol}${digits}`
}

export function formatDiscount({
    currency,
    discount,
    discountType,
}: Discount): string {
    return discountType === DiscountType.PERCENTAGE
        ? `%${formatNumber(discount)}`
        : formatAmount(discount, currency)
}
