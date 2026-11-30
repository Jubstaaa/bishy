import type {
    CustomerGetCardTypesForCustomerViewModel,
    CustomerGetCashbacksForCustomerViewModel,
    CustomerGetFaqsForCustomerViewModel,
    limitsResponseSchema,
} from '@bishy/api'
import type { z } from 'zod'

export type CardType = CustomerGetCardTypesForCustomerViewModel
export type Cashback = CustomerGetCashbacksForCustomerViewModel
export type Faq = CustomerGetFaqsForCustomerViewModel
export type Limits = z.infer<typeof limitsResponseSchema>
