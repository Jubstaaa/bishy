import type { Locale } from '@bishy/i18n'

import {
    commonAccountGetAccountLimits,
    customerCardTypeGetCardTypes,
    customerCashbackGetCashbacks,
    customerFaqGetFaqsForCustomer,
    limitsResponseSchema,
} from '@bishy/api'

import type { CardType, Cashback, Faq, Limits } from '@/lib/api-types'

const EMPTY_LIMITS: Limits = { fees: [], limits: [] }
const PAGE = { pageIndex: 1, pageSize: 20 } as const
const WEB_PLATFORM = 1

export function loadCardTypes(
    baseUrl: string,
    locale: Locale
): Promise<CardType[]> {
    return section(
        'card types',
        async () => {
            const { data } = await customerCardTypeGetCardTypes({
                ...requestOptions(baseUrl, locale),
                query: PAGE,
            })
            return data.items
        },
        []
    )
}

export function loadCashbacks(
    baseUrl: string,
    locale: Locale
): Promise<Cashback[]> {
    return section(
        'cashbacks',
        async () => {
            const { data } = await customerCashbackGetCashbacks({
                ...requestOptions(baseUrl, locale),
                query: PAGE,
            })
            return data.items
        },
        []
    )
}

export function loadFaqs(baseUrl: string, locale: Locale): Promise<Faq[]> {
    return section(
        'FAQs',
        async () => {
            const { data } = await customerFaqGetFaqsForCustomer({
                ...requestOptions(baseUrl, locale),
                headers: {
                    'Accept-Language': locale,
                    'Platform-Type': WEB_PLATFORM,
                },
            })
            return data
        },
        []
    )
}

export function loadLimits(baseUrl: string, locale: Locale): Promise<Limits> {
    return section(
        'fees and limits',
        async () => {
            const { data } = await commonAccountGetAccountLimits(
                requestOptions(baseUrl, locale)
            )
            return limitsResponseSchema.parse(data)
        },
        EMPTY_LIMITS
    )
}

function requestOptions(
    baseUrl: string,
    locale: Locale
): {
    baseUrl: string
    headers: Record<string, string>
    parseAs: 'json'
    throwOnError: true
} {
    return {
        baseUrl,
        headers: {
            'Accept-Language': locale,
            'Platform-Type': String(WEB_PLATFORM),
        },
        parseAs: 'json',
        throwOnError: true,
    }
}

async function section<Value>(
    name: string,
    load: () => Promise<Value>,
    empty: Value
): Promise<Value> {
    try {
        return await load()
    } catch (error) {
        console.warn(
            `Build warning: ${name} could not be loaded from the API, so the page is built with its empty state:`,
            String(error instanceof Error ? error.message : error).slice(0, 200)
        )
        return empty
    }
}
