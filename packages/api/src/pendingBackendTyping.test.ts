import { describe, expect, expectTypeOf, it } from 'vitest'

import type {
    CommonAccountGetAccountLimitsResponses,
    CustomerAccountGetAccountLimitsByTokenResponses,
    CustomerCardGetCardsResponses,
} from './generated'

import {
    cardsResponseSchema,
    limitsResponseSchema,
} from './pendingBackendTyping'

describe('pendingBackendTyping', () => {
    it('stays only while /Common/Accounts/Limits has no typed 200 response; typecheck fails once it is typed, then delete the stub', () => {
        expectTypeOf<
            CommonAccountGetAccountLimitsResponses[200]
        >().toBeUnknown()
    })

    it('coerces decimal strings and keeps limits and fees apart', () => {
        const parsed = limitsResponseSchema.parse({
            fees: [],
            limits: [
                {
                    currency: { code: 'TRY', symbol: '₺', title: 'Lira' },
                    daily: '1000.5',
                    description: 'd',
                    monthly: null,
                    title: 'T',
                },
            ],
        })
        expect(parsed.limits[0]?.daily).toBe(1000.5)
        expect(parsed.fees).toEqual([])
    })

    it('rejects a payload with the wrong shape', () => {
        expect(limitsResponseSchema.safeParse([]).success).toBe(false)
    })

    it('stays only while /Customer/Accounts/Default/Limits has no typed 200 response', () => {
        expectTypeOf<
            CustomerAccountGetAccountLimitsByTokenResponses[200]
        >().toBeUnknown()
    })

    it('stays only while /Customer/Cards has no typed 200 response', () => {
        expectTypeOf<CustomerCardGetCardsResponses[200]>().toBeUnknown()
    })

    it('keeps the card summary of both shapes the list may return', () => {
        const card = {
            cvv: '123',
            id: 'c1000000-0000-4000-8000-000000000001',
            imageUrl: {},
            isActive: true,
            isBlocked: false,
            isVirtual: true,
            name: 'Bishy Sanal Kart',
            number: '5400000000001234',
        }
        const parsed = cardsResponseSchema.parse({
            itemCount: 1,
            items: [card],
        })
        expect(parsed.items[0]).not.toHaveProperty('cvv')
        expect(parsed.items[0]).not.toHaveProperty('number')
        expect(parsed.items[0]?.lastFour).toBe('1234')
    })
})
