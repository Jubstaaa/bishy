export interface SavingsInput {
    dailyMealCost?: number | undefined
    employeeCount?: number | undefined
    exemptionPercent?: number | undefined
    monthCount?: number | undefined
    workingDays?: number | undefined
}

const PERCENT = 100

export function calculateAnnualSavings(
    input: SavingsInput
): number | undefined {
    const factors = [
        input.dailyMealCost,
        input.employeeCount,
        input.monthCount,
        input.workingDays,
        input.exemptionPercent,
    ]
    let product = 1
    for (const factor of factors) {
        if (factor === undefined || !Number.isFinite(factor)) return undefined
        product *= factor
    }
    return product / PERCENT
}
