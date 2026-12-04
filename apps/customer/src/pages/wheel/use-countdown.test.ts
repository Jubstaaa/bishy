import { describe, expect, it } from 'vitest'

import { formatRemaining } from '@/pages/wheel/use-countdown'

describe('formatRemaining', () => {
    it('pads hours, minutes and seconds', () => {
        expect(formatRemaining(3_725_000)).toBe('01:02:05')
    })

    it('never goes below zero', () => {
        expect(formatRemaining(-5000)).toBe('00:00:00')
    })
})
