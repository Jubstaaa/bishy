import type { QueryClient } from '@tanstack/react-query'

export function invalidateOperations(
    queryClient: QueryClient,
    ...ids: string[]
): Promise<unknown> {
    return Promise.all(
        ids.map(_id => queryClient.invalidateQueries({ queryKey: [{ _id }] }))
    )
}
