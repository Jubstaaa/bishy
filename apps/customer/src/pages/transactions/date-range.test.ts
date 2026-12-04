import { describe, expect, it } from 'vitest'

import { resolveDateRange } from '@/pages/transactions/date-range'

const NOW = new Date('2026-11-30T12:00:00Z')

describe('resolveDateRange', () => {
    it('keeps a valid range', () => {
        expect(resolveDateRange('2026-10-01', '2026-11-01', NOW)).toEqual({
            endDate: '2026-11-01',
            startDate: '2026-10-01',
        })
    })

    it('rejects a start after the end', () => {
        expect(resolveDateRange('2026-11-02', '2026-11-01', NOW)).toEqual({
            error: 'startAfterEnd',
        })
    })

    it('rejects a range longer than 90 days', () => {
        expect(resolveDateRange('2026-01-01', '2026-11-01', NOW)).toEqual({
            error: 'maxRange',
        })
    })

    it('fills the end 90 days after the start, capped at today', () => {
        expect(resolveDateRange('2026-01-01', undefined, NOW).endDate).toBe(
            '2026-04-01'
        )
        expect(resolveDateRange('2026-11-01', undefined, NOW).endDate).toBe(
            '2026-11-30'
        )
    })

    it('fills the start 90 days before the end, floored at 2024-01-01', () => {
        expect(resolveDateRange(undefined, '2026-11-01', NOW).startDate).toBe(
            '2026-08-03'
        )
        expect(resolveDateRange(undefined, '2024-02-01', NOW).startDate).toBe(
            '2024-01-01'
        )
    })

    it('clamps dates before 2024 and after today', () => {
        expect(resolveDateRange('2023-05-01', '2030-01-01', NOW)).toEqual({
            error: 'maxRange',
        })
    })

    it('returns nothing without dates', () => {
        expect(resolveDateRange(undefined, undefined, NOW)).toEqual({})
    })
})
