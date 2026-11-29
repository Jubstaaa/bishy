import { z } from 'zod'

const image = z.object({
    small: z.string().nullish(),
    thumbnail: z.string().nullish(),
})

const currency = z.object({
    code: z.string(),
    symbol: z.string(),
    title: z.string(),
})

const page = <Item extends z.ZodType>(item: Item) =>
    z.object({
        hasNextPage: z.boolean(),
        itemCount: z.number(),
        items: z.array(item),
        maxPageCount: z.number(),
        pageIndex: z.number(),
    })

export const cashbackSchema = z.object({
    currency,
    darkImageUrl: image,
    description: z.string(),
    discount: z.coerce.number(),
    discountType: z.number(),
    endDate: z.string().nullish(),
    id: z.string(),
    lightImageUrl: image,
    termsOfUse: z.string(),
    title: z.string(),
})

export const cardTypeSchema = z.object({
    description: z.string(),
    id: z.string(),
    imageUrl: image,
    isVirtual: z.boolean(),
    name: z.string(),
})

export const faqSchema = z.object({
    answer: z.string(),
    id: z.string(),
    question: z.string(),
    sequence: z.number(),
})

export const limitSchema = z.object({
    currency,
    daily: z.coerce.number().nullish(),
    description: z.string(),
    monthly: z.coerce.number().nullish(),
    title: z.string(),
})

export const feeSchema = z.object({
    amount: z.coerce.number(),
    currency,
    description: z.string(),
    title: z.string(),
})

export const cashbacksResponseSchema = page(cashbackSchema)
export const cardTypesResponseSchema = page(cardTypeSchema)
export const faqsResponseSchema = z.array(faqSchema)
export const limitsResponseSchema = z.object({
    fees: z.array(feeSchema),
    limits: z.array(limitSchema),
})
