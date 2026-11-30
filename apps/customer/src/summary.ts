import { customerAccountGetAccountSummaryOptions } from '@bishy/api'
import { useQuery } from '@tanstack/react-query'

export function useMonthlySummary() {
    return useQuery(
        customerAccountGetAccountSummaryOptions({
            query: { date: startOfMonth() },
        })
    )
}

function startOfMonth(): string {
    const now = new Date()
    return new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
    ).toISOString()
}
