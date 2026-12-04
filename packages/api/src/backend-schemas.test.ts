import { describe, expect, expectTypeOf, it } from 'vitest'

import type {
    CommonAccountGetAccountLimitsResponses,
    CustomerAccountGetAccountLimitsByTokenResponses,
    CustomerCardGetCardsResponses,
} from './generated'

import {
    bankCardSchema,
    bankCardsResponseSchema,
    cardsResponseSchema,
    limitsResponseSchema,
} from './backend-schemas'

describe('backendSchemas', () => {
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

    it('keeps only the last four digits of a bank card', () => {
        const row = {
            darkImageUrl: {},
            id: 'b1000000-0000-4000-8000-000000000001',
            lightImageUrl: {},
            name: 'Maaş kartım',
            number: '4543600000005678',
        }
        const list = bankCardsResponseSchema.parse({
            itemCount: 1,
            items: [row],
        })
        const detail = bankCardSchema.parse({
            ...row,
            createDate: '2026-01-01T00:00:00Z',
            status: 0,
        })
        for (const parsed of [list.items[0], detail]) {
            expect(parsed).not.toHaveProperty('number')
            expect(parsed?.lastFour).toBe('5678')
        }
    })
})
