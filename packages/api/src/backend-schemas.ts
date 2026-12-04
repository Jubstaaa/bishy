import { z } from 'zod'

import {
    zCustomerGetBankCardByIdForCustomerViewModel,
    zCustomerGetBankCardsViewModel,
    zCustomerGetCardByIdForCustomerViewModel,
} from './generated/zod.gen'

const currency = z.object({
    code: z.string(),
    isSymbolOnRight: z.boolean().default(false),
    symbol: z.string(),
    title: z.string(),
})

const feeSchema = z.object({
    amount: z.coerce.number(),
    currency,
    description: z.string(),
    title: z.string(),
})

const limitSchema = z.object({
    currency,
    daily: z.coerce.number().nullish(),
    description: z.string(),
    monthly: z.coerce.number().nullish(),
    title: z.string(),
})

export const limitsResponseSchema = z.object({
    fees: z.array(feeSchema),
    limits: z.array(limitSchema),
})

const LAST_DIGITS = 4

function lastFourOnly<T extends { number: string }>({
    number,
    ...card
}: T): Omit<T, 'number'> & { lastFour: string } {
    return { ...card, lastFour: number.slice(-LAST_DIGITS) }
}

export const cardSchema = zCustomerGetCardByIdForCustomerViewModel
    .omit({ cvv: true })
    .transform(lastFourOnly)

export const cardsResponseSchema = z.object({
    itemCount: z.number(),
    items: z.array(
        zCustomerGetCardByIdForCustomerViewModel
            .pick({
                id: true,
                imageUrl: true,
                isActive: true,
                isBlocked: true,
                isVirtual: true,
                name: true,
                number: true,
            })
            .transform(lastFourOnly)
    ),
})

export type CustomerCard = z.output<typeof cardSchema>

export const bankCardSchema =
    zCustomerGetBankCardByIdForCustomerViewModel.transform(lastFourOnly)

export const bankCardsResponseSchema = z.object({
    itemCount: z.number(),
    items: z.array(zCustomerGetBankCardsViewModel.transform(lastFourOnly)),
})
