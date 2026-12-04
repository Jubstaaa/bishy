import { describe, expect, it } from 'vitest'

import {
    cvvSchema,
    expirySchema,
    normalizeExpiry,
    splitExpiry,
} from '@/instruments/card-schemas'

describe('card fields', () => {
    it('groups the expiry as MM/YY while typing', () => {
        expect(normalizeExpiry('1')).toBe('1')
        expect(normalizeExpiry('0829')).toBe('08/29')
        expect(normalizeExpiry('08/2999')).toBe('08/29')
    })

    it('accepts a future expiry and rejects past or malformed ones', () => {
        expect(expirySchema.safeParse('12/99').success).toBe(true)
        expect(expirySchema.safeParse('01/20').success).toBe(false)
        expect(expirySchema.safeParse('13/30').success).toBe(false)
        expect(expirySchema.safeParse('1/30').success).toBe(false)
    })

    it('needs a three digit security code', () => {
        expect(cvvSchema.safeParse('123').success).toBe(true)
        expect(cvvSchema.safeParse('12').success).toBe(false)
        expect(cvvSchema.safeParse('12a').success).toBe(false)
    })

    it('splits the expiry into month and year', () => {
        expect(splitExpiry('08/29')).toEqual({ month: '08', year: '29' })
    })
})
