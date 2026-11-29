import type { UseMutationOptions, UseQueryOptions } from '@tanstack/react-query'

import { describe, expect, expectTypeOf, it } from 'vitest'

import type {
    AuthLoginData,
    AuthLoginError,
    AuthLoginResponse,
    CustomerCashbackGetCashbacksError,
    CustomerCashbackGetCashbacksResponse,
} from './generated'
import type { Options } from './generated/sdk.gen'

import {
    authLoginMutation,
    customerCashbackGetCashbacksOptions,
    customerCashbackGetCashbacksQueryKey,
} from './index'

describe('generated TanStack Query helpers', () => {
    it('builds query options usable by useQuery, with a stable key', () => {
        const options = customerCashbackGetCashbacksOptions()
        expect(options.queryKey).toEqual(customerCashbackGetCashbacksQueryKey())
        expectTypeOf(options).toExtend<
            UseQueryOptions<
                CustomerCashbackGetCashbacksResponse,
                CustomerCashbackGetCashbacksError,
                CustomerCashbackGetCashbacksResponse,
                ReturnType<typeof customerCashbackGetCashbacksQueryKey>
            >
        >()
    })

    it('builds mutation options usable by useMutation', () => {
        const options = authLoginMutation()
        expect(typeof options.mutationFn).toBe('function')
        expectTypeOf(options).toExtend<
            UseMutationOptions<
                AuthLoginResponse,
                AuthLoginError,
                Options<AuthLoginData>
            >
        >()
    })
})
