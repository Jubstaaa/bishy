import { describe, expect, it } from 'vitest'

import spec from '../openapi.json' with { type: 'json' }
import { limitsResponseSchema } from './pendingBackendTyping'

describe('pendingBackendTyping', () => {
    it('stays only while /Common/Accounts/Limits has no typed 200 response; delete the stub once this fails', () => {
        const ok = spec.paths['/Common/Accounts/Limits'].get.responses[
            '200'
        ] as {
            content?: unknown
        }
        expect(ok.content).toBeUndefined()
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
