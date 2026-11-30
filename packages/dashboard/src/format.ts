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
