import type { QueryClient } from '@tanstack/react-query'

import { useQuery, useQueryClient } from '@tanstack/react-query'

export interface UnauthorizedAttempt {
    date: string
    operatingSystem: string
}

const QUERY_KEY = ['session', 'unauthorizedAttempts'] as const

export function rememberUnauthorizedAttempts(
    queryClient: QueryClient,
    attempts: UnauthorizedAttempt[]
) {
    queryClient.setQueryData(QUERY_KEY, attempts)
}

export function useUnauthorizedAttempts() {
    const queryClient = useQueryClient()
    const { data = [] } = useQuery<UnauthorizedAttempt[]>({
        gcTime: Infinity,
        queryFn: () => [],
        queryKey: QUERY_KEY,
        staleTime: Infinity,
    })
    return {
        attempts: data,
        dismiss: () => {
            queryClient.setQueryData(QUERY_KEY, [])
        },
    }
}
