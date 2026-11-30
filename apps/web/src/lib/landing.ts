import {
    type CardType,
    type Cashback,
    type Faq,
    fetchCardTypes,
    fetchCashbacks,
    fetchFaqs,
    fetchLimits,
    type Limits,
} from '@bishy/api'

import { fetchStoreReviews, type StoreReview } from '@/lib/storeReviews'

const EMPTY_LIMITS: Limits = { fees: [], limits: [] }

export function loadCardTypes(baseUrl: string): Promise<CardType[]> {
    return section('card types', () => fetchCardTypes({ baseUrl }), [])
}

export function loadCashbacks(baseUrl: string): Promise<Cashback[]> {
    return section('cashbacks', () => fetchCashbacks({ baseUrl }), [])
}

export function loadFaqs(baseUrl: string): Promise<Faq[]> {
    return section('FAQs', () => fetchFaqs({ baseUrl }), [])
}

export function loadLimits(baseUrl: string): Promise<Limits> {
    return section(
        'fees and limits',
        () => fetchLimits({ baseUrl }),
        EMPTY_LIMITS
    )
}

export function loadReviews(): Promise<StoreReview[]> {
    return section('store reviews', fetchStoreReviews, [])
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
