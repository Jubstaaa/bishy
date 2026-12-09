import { describe, expect, it } from 'vitest'

import { formatAmount, formatDiscount } from './format'

const currency = {
    code: 'TRY',
    id: 'c',
    isSymbolOnRight: false,
    pattern: '#',
    symbol: '₺',
    title: 'Türk Lirası',
    type: 0 as const,
}

describe('formatAmount', () => {
    it('uses Turkish separators and at most two decimals', () => {
        expect(formatAmount(1234.5678, '₺', 'tr')).toBe('1.234,57 ₺')
        expect(formatAmount(20_000, '₺', 'tr')).toBe('20.000 ₺')
    })
})

describe('formatDiscount', () => {
    it('shows a percentage discount with a leading percent sign', () => {
        expect(
            formatDiscount({ currency, discount: 5, discountType: 0 }, 'tr')
        ).toBe('%5')
    })

    it('shows a fixed discount with the currency symbol', () => {
        expect(
            formatDiscount({ currency, discount: 12.5, discountType: 1 }, 'tr')
        ).toBe('12,5 ₺')
    })

    it('writes the percent sign after the number in English', () => {
        expect(
            formatDiscount({ currency, discount: 5, discountType: 0 }, 'en')
        ).toBe('5%')
    })
})
