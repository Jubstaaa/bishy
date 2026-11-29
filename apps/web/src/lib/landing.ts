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

export const REVALIDATE_SECONDS = 3600

const EMPTY_LIMITS: Limits = { fees: [], limits: [] }

export function isrFetch(
    input: Parameters<typeof fetch>[0],
    init?: Parameters<typeof fetch>[1]
): Promise<Response> {
    return fetch(input, { ...init, next: { revalidate: REVALIDATE_SECONDS } })
}

export function loadCardTypes(baseUrl: string): Promise<CardType[]> {
    return section(() => fetchCardTypes(options(baseUrl)), [])
}

export function loadCashbacks(baseUrl: string): Promise<Cashback[]> {
    return section(() => fetchCashbacks(options(baseUrl)), [])
}

export function loadFaqs(baseUrl: string): Promise<Faq[]> {
    return section(() => fetchFaqs(options(baseUrl)), [])
}

export function loadLimits(baseUrl: string): Promise<Limits> {
    return section(() => fetchLimits(options(baseUrl)), EMPTY_LIMITS)
}

function isBuilding(): boolean {
    return process.env.NEXT_PHASE === 'phase-production-build'
}

function options(baseUrl: string): { baseUrl: string; fetch: typeof isrFetch } {
    return { baseUrl, fetch: isrFetch }
}

async function section<Value>(
    load: () => Promise<Value>,
    empty: Value
): Promise<Value> {
    try {
        return await load()
    } catch (error) {
        if (isBuilding()) {
            console.error(
                'Landing data unavailable at build time:',
                String(error instanceof Error ? error.message : error).slice(
                    0,
                    200
                )
            )
            return empty
        }
        throw error
    }
}
