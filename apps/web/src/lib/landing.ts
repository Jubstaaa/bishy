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

export interface LandingData {
    cardTypes: CardType[]
    cashbacks: Cashback[]
    faqs: Faq[]
    limits: Limits
}

export const REVALIDATE_SECONDS = 3600

const EMPTY_LIMITS: Limits = { fees: [], limits: [] }

export function isrFetch(
    input: Parameters<typeof fetch>[0],
    init?: Parameters<typeof fetch>[1]
): Promise<Response> {
    return fetch(input, { ...init, next: { revalidate: REVALIDATE_SECONDS } })
}

export async function loadLanding(baseUrl: string): Promise<LandingData> {
    const options = { baseUrl, fetch: isrFetch }
    const [cashbacks, cardTypes, faqs, limits] = await Promise.all([
        section(() => fetchCashbacks(options), []),
        section(() => fetchCardTypes(options), []),
        section(() => fetchFaqs(options), []),
        section(() => fetchLimits(options), EMPTY_LIMITS),
    ])
    return { cardTypes, cashbacks, faqs, limits }
}

function isBuilding(): boolean {
    return process.env.NEXT_PHASE === 'phase-production-build'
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
