import { z } from 'zod'

const currency = z.object({
    code: z.string(),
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
