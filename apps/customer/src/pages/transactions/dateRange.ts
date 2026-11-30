const DAY_MS = 86_400_000
const MAX_RANGE_DAYS = 90
const MIN_DATE = '2024-01-01'

export interface DateRange {
    endDate?: string
    error?: 'maxRange' | 'startAfterEnd'
    startDate?: string
}

export function resolveDateRange(
    startDate: string | undefined,
    endDate: string | undefined,
    now: Date = new Date()
): DateRange {
    const today = toDay(now.getTime())
    const start = startDate && clamp(startDate, MIN_DATE, today)
    const end = endDate && clamp(endDate, MIN_DATE, today)
    if (start && end) return validRange(start, end)
    if (start)
        return {
            endDate: min(shiftDays(start, MAX_RANGE_DAYS), today),
            startDate: start,
        }
    if (end)
        return {
            endDate: end,
            startDate: max(shiftDays(end, -MAX_RANGE_DAYS), MIN_DATE),
        }
    return {}
}

function clamp(day: string, lowest: string, highest: string) {
    return min(max(day, lowest), highest)
}

function max(first: string, second: string) {
    return first > second ? first : second
}

function min(first: string, second: string) {
    return first < second ? first : second
}

function shiftDays(day: string, days: number) {
    return toDay(Date.parse(`${day}T00:00:00Z`) + days * DAY_MS)
}

function toDay(milliseconds: number) {
    return new Date(milliseconds).toISOString().slice(0, 10)
}

function validRange(startDate: string, endDate: string): DateRange {
    if (startDate > endDate) return { error: 'startAfterEnd' }
    if (shiftDays(startDate, MAX_RANGE_DAYS) < endDate)
        return { error: 'maxRange' }
    return { endDate, startDate }
}
