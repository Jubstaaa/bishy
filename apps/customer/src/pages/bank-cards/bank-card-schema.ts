import { cardNumberSchema } from '@bishy/dashboard/kit'
import { z } from 'zod'

import { t } from '@/copy'
import { cvvSchema, expirySchema } from '@/instruments/card-schemas'

const NAME_MIN = 2
const NAME_MAX = 50

const nameSchema = z
    .string()
    .trim()
    .min(NAME_MIN, t('customer.bankCards.form.nameInvalid'))
    .max(NAME_MAX, t('customer.bankCards.form.nameInvalid'))

export const bankCardCreateSchema = z.object({
    cvv: cvvSchema,
    expiry: expirySchema,
    name: nameSchema,
    number: cardNumberSchema,
})

export const bankCardRenameSchema = z.object({ name: nameSchema })

export type BankCardCreateInput = z.input<typeof bankCardCreateSchema>
export type BankCardCreateOutput = z.output<typeof bankCardCreateSchema>
export type BankCardRenameInput = z.input<typeof bankCardRenameSchema>
