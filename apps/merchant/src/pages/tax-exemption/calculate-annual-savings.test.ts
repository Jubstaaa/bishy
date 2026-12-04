import { describe, expect, it } from 'vitest'

import { calculateAnnualSavings } from './calculate-annual-savings'

const input = {
    dailyMealCost: 150,
    employeeCount: 10,
    exemptionPercent: 20,
    monthCount: 12,
    workingDays: 22,
}

describe('calculateAnnualSavings', () => {
    it('multiplies the five values and divides by 100 like the old panel', () => {
        expect(calculateAnnualSavings(input)).toBe(79_200)
    })

    it('accepts decimals', () => {
        expect(
            calculateAnnualSavings({
                dailyMealCost: 99.5,
                employeeCount: 2,
                exemptionPercent: 10,
                monthCount: 1,
                workingDays: 20,
            })
        ).toBeCloseTo(398)
    })

    it('is zero when a factor is zero', () => {
        expect(calculateAnnualSavings({ ...input, employeeCount: 0 })).toBe(0)
    })

    it('has no result while a field is missing or not a number', () => {
        expect(
            calculateAnnualSavings({ ...input, monthCount: undefined })
        ).toBeUndefined()
        expect(
            calculateAnnualSavings({ ...input, workingDays: Number.NaN })
        ).toBeUndefined()
    })
})
