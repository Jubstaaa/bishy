import type { CustomerTransferCreateFiatTransferData } from '@bishy/api'

import { isValidIBAN } from 'ibantools'
import { parsePhoneNumberFromString } from 'libphonenumber-js'
import { z } from 'zod'

import { t } from '@/copy'
import { isAccountCode } from '@/friends/app-links'

export const RECIPIENT_METHODS = [
    'phone',
    'email',
    'accountCode',
    'iban',
] as const

export type RecipientMethod = (typeof RECIPIENT_METHODS)[number]

export const recipientValidators: Record<
    RecipientMethod,
    (value: string) => boolean
> = {
    accountCode: isAccountCode,
    email: value => z.email().safeParse(value).success,
    iban: value => isValidIBAN(value.replaceAll(' ', '').toUpperCase()),
    phone: value => parsePhoneNumberFromString(value, 'TR')?.isValid() ?? false,
}

export const recipientSchema = z
    .object({
        holder: z.string().trim(),
        method: z.enum(RECIPIENT_METHODS),
        value: z.string().trim(),
    })
    .superRefine((recipient, context) => {
        if (!recipientValidators[recipient.method](recipient.value))
            context.addIssue({
                code: 'custom',
                message: t(
                    `customer.money.recipient.invalid.${recipient.method}`
                ),
                path: ['value'],
            })
        if (recipient.method === 'iban' && recipient.holder === '')
            context.addIssue({
                code: 'custom',
                message: t('customer.money.recipient.holderRequired'),
                path: ['holder'],
            })
    })

export type RecipientQuery = Omit<
    NonNullable<CustomerTransferCreateFiatTransferData['query']>,
    'AccountId'
>

export type RecipientValues = z.infer<typeof recipientSchema>

export const toPhoneNumber = (value: string) =>
    parsePhoneNumberFromString(value, 'TR')?.number ?? value

export function toRecipientQuery({
    holder,
    method,
    value,
}: RecipientValues): RecipientQuery {
    switch (method) {
        case 'accountCode':
            return { AccountCode: value }
        case 'email':
            return { Email: value }
        case 'iban':
            return {
                Iban: value.replaceAll(' ', '').toUpperCase(),
                IbanHolder: holder,
            }
        case 'phone':
            return { PhoneNumber: toPhoneNumber(value) }
    }
}
