import type { z } from 'zod'

import {
    getCommonAccountsLimits,
    getCustomerCardTypes,
    getCustomerCashbacks,
    getCustomerFaqs,
} from './generated'
import {
    cardTypesResponseSchema,
    cashbacksResponseSchema,
    faqsResponseSchema,
    limitsResponseSchema,
} from './pendingBackendTyping'

export interface LandingOptions {
    baseUrl: string
    fetch?: typeof fetch
}

const PAGE = { pageIndex: 1, pageSize: 20 } as const
const WEB_PLATFORM = '1'

export type CardType = z.infer<typeof cardTypesResponseSchema>['items'][number]

export type Cashback = z.infer<typeof cashbacksResponseSchema>['items'][number]

export type Faq = z.infer<typeof faqsResponseSchema>[number]

export type Limits = z.infer<typeof limitsResponseSchema>

export async function fetchCardTypes(
    options: LandingOptions
): Promise<CardType[]> {
    const { data } = await getCustomerCardTypes({
        ...requestOptions(options),
        query: PAGE,
    })
    return cardTypesResponseSchema.parse(data).items
}

export async function fetchCashbacks(
    options: LandingOptions
): Promise<Cashback[]> {
    const { data } = await getCustomerCashbacks({
        ...requestOptions(options),
        query: PAGE,
    })
    return cashbacksResponseSchema.parse(data).items
}
export async function fetchFaqs(options: LandingOptions): Promise<Faq[]> {
    const { data } = await getCustomerFaqs(requestOptions(options))
    return faqsResponseSchema.parse(data)
}
export async function fetchLimits(options: LandingOptions): Promise<Limits> {
    const { data } = await getCommonAccountsLimits(requestOptions(options))
    return limitsResponseSchema.parse(data)
}
function requestOptions({ baseUrl, fetch }: LandingOptions) {
    return {
        baseUrl,
        headers: { 'Accept-Language': 'tr', 'Platform-Type': WEB_PLATFORM },
        throwOnError: true,
        ...(fetch ? { fetch } : {}),
    } as const
}
