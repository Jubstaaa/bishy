import { z } from 'zod'

import { t } from '@/copy'

const CENTURY = 2000
export const EXPIRY_DIGITS = 4
const MONTH_DIGITS = 2
export const CVV_DIGITS = 3
const EXPIRY_PATTERN = /^(0[1-9]|1[0-2])\/\d{2}$/

export const digits = (text: string) => text.replaceAll(/\D/g, '')

export function normalizeExpiry(text: string): string {
    const kept = digits(text).slice(0, EXPIRY_DIGITS)
    return kept.length > MONTH_DIGITS
        ? `${kept.slice(0, MONTH_DIGITS)}/${kept.slice(MONTH_DIGITS)}`
        : kept
}

const notExpired = (text: string, now: Date) => {
    const [month = 0, year = 0] = text.split('/').map(Number)
    const expires = new Date(CENTURY + year, month, 1)
    return expires > now
}

export const expirySchema = z
    .string()
    .regex(EXPIRY_PATTERN, t('customer.cardFields.expiryInvalid'))
    .refine(
        text => notExpired(text, new Date()),
        t('customer.cardFields.expiryInvalid')
    )

export const cvvSchema = z
    .string()
    .regex(/^\d{3}$/, t('customer.cardFields.cvvInvalid'))

export function splitExpiry(text: string): { month: string; year: string } {
    const [month = '', year = ''] = text.split('/')
    return { month, year }
}
