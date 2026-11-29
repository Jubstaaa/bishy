import { describe, expect, it } from 'vitest'

import spec from '../openapi.json' with { type: 'json' }
import {
    cashbacksResponseSchema,
    faqsResponseSchema,
    limitsResponseSchema,
} from './pendingBackendTyping'

const PENDING_PATHS = [
    '/Customer/Cashbacks',
    '/Customer/CardTypes',
    '/Customer/Faqs',
    '/Common/Accounts/Limits',
] as const

describe('pendingBackendTyping', () => {
    it.each(PENDING_PATHS)(
        'stays only while %s has no typed 200 response; delete the stub once this fails',
        path => {
            const ok = spec.paths[path].get.responses['200'] as {
                content?: unknown
            }
            expect(ok.content).toBeUndefined()
        }
    )

    it('parses a paginated response and coerces decimal strings', () => {
        const parsed = cashbacksResponseSchema.parse({
            hasNextPage: false,
            itemCount: 1,
            items: [
                {
                    currency: { code: 'TRY', symbol: '₺', title: 'Lira' },
                    darkImageUrl: { small: 'a' },
                    description: 'd',
                    discount: '5.5',
                    discountType: 0,
                    id: 'x',
                    lightImageUrl: { small: 'b' },
                    termsOfUse: 't',
                    title: 'T',
                },
            ],
            maxPageCount: 1,
            pageIndex: 1,
        })
        expect(parsed.items[0]?.discount).toBe(5.5)
    })

    it('rejects a payload with the wrong shape', () => {
        expect(faqsResponseSchema.safeParse({ items: [] }).success).toBe(false)
        expect(
            limitsResponseSchema.safeParse({ fees: [], limits: [] }).success
        ).toBe(true)
    })
})
