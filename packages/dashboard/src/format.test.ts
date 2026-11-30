import { describe, expect, it } from 'vitest'

import { formatAmount } from './format'

const lira = { isSymbolOnRight: false, symbol: '₺' }

describe('formatAmount', () => {
    it('writes the symbol on the side the currency asks for', () => {
        expect(formatAmount(1234.5, lira)).toBe('₺1.234,50')
        expect(
            formatAmount(1234.5, { isSymbolOnRight: true, symbol: 'P' })
        ).toBe('1.234,50 P')
    })

    it('puts the minus sign in front of the symbol', () => {
        expect(formatAmount(-25, lira)).toBe('-₺25,00')
    })
})
