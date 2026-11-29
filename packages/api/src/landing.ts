import type { z } from 'zod'

import {
    commonAccountGetAccountLimits,
    customerCardTypeGetCardTypes,
    customerCashbackGetCashbacks,
    customerFaqGetFaqsForCustomer,
    type CustomerGetCardTypesForCustomerViewModel,
    type CustomerGetCashbacksForCustomerViewModel,
    type CustomerGetFaqsForCustomerViewModel,
} from './generated'
import { limitsResponseSchema } from './pendingBackendTyping'

export type CardType = CustomerGetCardTypesForCustomerViewModel
export type Cashback = CustomerGetCashbacksForCustomerViewModel
export type Faq = CustomerGetFaqsForCustomerViewModel
export interface LandingOptions {
    baseUrl: string
    fetch?: typeof fetch
}

export type Limits = z.infer<typeof limitsResponseSchema>

const PAGE = { pageIndex: 1, pageSize: 20 } as const
const WEB_PLATFORM = 1

export async function fetchCardTypes(
    options: LandingOptions
): Promise<CardType[]> {
    const { data } = await customerCardTypeGetCardTypes({
        ...requestOptions(options),
        query: PAGE,
    })
    return data.items
}

export async function fetchCashbacks(
    options: LandingOptions
): Promise<Cashback[]> {
    const { data } = await customerCashbackGetCashbacks({
        ...requestOptions(options),
        query: PAGE,
    })
    return data.items
}

export async function fetchFaqs(options: LandingOptions): Promise<Faq[]> {
    const { data } = await customerFaqGetFaqsForCustomer({
        ...requestOptions(options),
        headers: { 'Accept-Language': 'tr', 'Platform-Type': WEB_PLATFORM },
    })
    return data
}

export async function fetchLimits(options: LandingOptions): Promise<Limits> {
    const { data } = await commonAccountGetAccountLimits(
        requestOptions(options)
    )
    return limitsResponseSchema.parse(data)
}

function requestOptions({ baseUrl, fetch }: LandingOptions): {
    baseUrl: string
    fetch?: typeof fetch
    headers: Record<string, string>
    parseAs: 'json'
    throwOnError: true
} {
    return {
        baseUrl,
        headers: {
            'Accept-Language': 'tr',
            'Platform-Type': String(WEB_PLATFORM),
        },
        parseAs: 'json',
        throwOnError: true,
        ...(fetch ? { fetch } : {}),
    }
}
