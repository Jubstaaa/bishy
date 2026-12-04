import {
    type Mutation,
    MutationCache,
    QueryClient,
} from '@tanstack/react-query'

import { apiErrorMessage } from '../form/api-error-message'
import { notify } from '../notify'
import { classifyError } from './classify-error'

const MAX_RETRIES = 2

declare module '@tanstack/react-query' {
    interface Register {
        mutationMeta: {
            moneyFlow?: boolean
            silent?: boolean
        }
    }
}

export function createQueryClient(): QueryClient {
    return new QueryClient({
        defaultOptions: {
            queries: { refetchOnWindowFocus: false, retry: shouldRetry },
        },
        mutationCache: new MutationCache({ onError: toastMutationError }),
    })
}

function shouldRetry(failureCount: number, error: unknown): boolean {
    const { kind } = classifyError(error)
    const transient =
        kind === 'network' || kind === 'server' || kind === 'timeout'
    return transient && failureCount < MAX_RETRIES
}

function toastMutationError(
    error: unknown,
    _variables: unknown,
    _onMutateResult: unknown,
    mutation: Mutation<unknown, unknown>
): void {
    if (mutation.meta?.silent || mutation.options.onError) return
    if (classifyError(error).kind === 'unauthorized') return
    notify({
        message: apiErrorMessage(error, {
            moneyFlow: mutation.meta?.moneyFlow === true,
        }),
        type: 'error',
    })
}
