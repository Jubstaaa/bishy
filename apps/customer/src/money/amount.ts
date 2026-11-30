import { zCustomerUpdateFiatTransferAmountModel } from '@bishy/api/schemas'
import { z } from 'zod'

import { t } from '@/copy'

const DECIMAL_AMOUNT = /^\d+([.,]\d{1,2})?$/
const MAX_NOTE_LENGTH = 100

const positiveAmount =
    zCustomerUpdateFiatTransferAmountModel.shape.amount.positive()

export function parseAmount(text: string): number {
    return Number(text.replace(',', '.'))
}

export const amountFormSchema = z.object({
    amount: z
        .string()
        .trim()
        .regex(DECIMAL_AMOUNT, t('customer.money.amount.invalid'))
        .refine(
            text => positiveAmount.safeParse(parseAmount(text)).success,
            t('customer.money.amount.invalid')
        ),
    description: z
        .string()
        .trim()
        .max(MAX_NOTE_LENGTH, t('customer.money.amount.tooLong')),
})

export type AmountFormValues = z.infer<typeof amountFormSchema>

export interface AmountSubmission {
    amount: number
    description: string
}
