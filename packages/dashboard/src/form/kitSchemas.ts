import cardValidator from 'card-validator'
import { isValidIBAN } from 'ibantools'
import { parsePhoneNumberFromString } from 'libphonenumber-js'
import { z } from 'zod'

import { t } from '../copy'
import { formatNumber } from '../format'
import { secretSchemas } from './secretSchemas'

const PHONE_REGION = 'TR'
const IBAN_PREFIX = 'TR'
const CARD_NUMBER_LENGTH = 16
const LAST_DIGITS = 4
const MAX_AMOUNT = 9_999_999
const TCKN_LENGTH = 11
const TCKN_BODY_LENGTH = 9
const DECIMAL_AMOUNT = /^\d+([.,]\d{1,2})?$/

export const digitsOnly = (text: string) => text.replaceAll(/\D/g, '')

export const otpSchema = z
    .string()
    .regex(/^\d{6}$/, t('dashboard.kit.otp.format'))

export const pinSchema = secretSchemas.pin

export const phoneSchema = z
    .string()
    .transform(value => {
        const parsed = parsePhoneNumberFromString(value, PHONE_REGION)
        return parsed?.isValid() && parsed.country === PHONE_REGION
            ? parsed.number
            : ''
    })
    .pipe(z.string().min(1, t('dashboard.kit.phone.invalid')))

export const ibanSchema = z
    .string()
    .transform(value => value.replaceAll(/\s/g, '').toUpperCase())
    .refine(
        value => value.startsWith(IBAN_PREFIX) && isValidIBAN(value),
        t('dashboard.kit.iban.invalid')
    )

export const cardNumberSchema = z
    .string()
    .transform(digitsOnly)
    .refine(
        value =>
            value.length === CARD_NUMBER_LENGTH &&
            cardValidator.number(value).isValid,
        t('dashboard.kit.cardNumber.invalid')
    )

export const tcknSchema = z
    .string()
    .regex(/^[1-9]\d{10}$/, t('dashboard.kit.tckn.invalid'))
    .refine(hasValidTcknChecksum, t('dashboard.kit.tckn.invalid'))

export function agreementsSchema(ids: readonly string[]) {
    return z
        .array(z.string())
        .refine(
            accepted => ids.every(id => accepted.includes(id)),
            t('dashboard.kit.agreements')
        )
}

export function amountSchema({ max }: { max?: number } = {}) {
    return z
        .string()
        .trim()
        .regex(DECIMAL_AMOUNT, t('dashboard.kit.amount.invalid'))
        .superRefine((text, context) => {
            const value = parseAmount(text)
            const limit =
                max === undefined ? MAX_AMOUNT : Math.min(max, MAX_AMOUNT)
            if (value <= 0)
                context.addIssue({
                    code: 'custom',
                    message: t('dashboard.kit.amount.zero'),
                })
            else if (value > limit)
                context.addIssue({
                    code: 'custom',
                    message:
                        max !== undefined && max < MAX_AMOUNT
                            ? t('dashboard.kit.amount.insufficient')
                            : t('dashboard.kit.amount.tooHigh', {
                                  max: formatNumber(MAX_AMOUNT),
                              }),
                })
        })
}

export function maskCardNumber(number: string): string {
    return `•••• ${digitsOnly(number).slice(-LAST_DIGITS)}`
}

export function parseAmount(text: string): number {
    return Number(text.replace(',', '.'))
}

function hasValidTcknChecksum(value: string): boolean {
    if (value.length !== TCKN_LENGTH) return false
    const digits = value.split('').map(Number)
    const sumAt = (parity: number) =>
        digits
            .slice(0, TCKN_BODY_LENGTH)
            .filter((_, position) => position % 2 === parity)
            .reduce((sum, digit) => sum + digit, 0)
    const tenth = (((sumAt(0) * 7 - sumAt(1)) % 10) + 10) % 10
    const eleventh =
        digits
            .slice(0, TCKN_BODY_LENGTH + 1)
            .reduce((sum, digit) => sum + digit, 0) % 10
    return (
        digits[TCKN_BODY_LENGTH] === tenth &&
        digits[TCKN_LENGTH - 1] === eleventh
    )
}
