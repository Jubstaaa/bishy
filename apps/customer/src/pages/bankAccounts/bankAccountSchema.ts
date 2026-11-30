import { ibanSchema } from '@bishy/dashboard/kit'
import { z } from 'zod'

import { t } from '@/copy'

const NAME_MIN = 2
const NAME_MAX = 50

export const bankAccountSchema = z.object({
    iban: ibanSchema,
    name: z
        .string()
        .trim()
        .min(NAME_MIN, t('customer.bankAccounts.form.nameInvalid'))
        .max(NAME_MAX, t('customer.bankAccounts.form.nameInvalid')),
})

export type BankAccountInput = z.input<typeof bankAccountSchema>
export type BankAccountOutput = z.output<typeof bankAccountSchema>
