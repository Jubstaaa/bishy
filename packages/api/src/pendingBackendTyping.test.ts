import { describe, expect, expectTypeOf, it } from 'vitest'

import type { CommonAccountGetAccountLimitsResponses } from './generated'

import { limitsResponseSchema } from './pendingBackendTyping'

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
})
