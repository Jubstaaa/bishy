import {
    bankCardSchema,
    bankCardsResponseSchema,
    customerBankAccountGetBankAccountByIdOptions,
    customerBankAccountGetBankAccountsOptions,
    customerBankCardGetBankCardById,
    customerBankCardGetBankCardByIdQueryKey,
    customerBankCardGetBankCards,
    customerBankCardGetBankCardsQueryKey,
} from '@bishy/api'
import { queryOptions } from '@tanstack/react-query'

export const bankAccountsQuery = () =>
    customerBankAccountGetBankAccountsOptions()

export const bankAccountQuery = (id: string) =>
    customerBankAccountGetBankAccountByIdOptions({ path: { id } })

export const bankCardsQuery = () =>
    queryOptions({
        queryFn: async ({ signal }) => {
            const { data } = await customerBankCardGetBankCards({
                signal,
                throwOnError: true,
            })
            return bankCardsResponseSchema.parse(data)
        },
        queryKey: customerBankCardGetBankCardsQueryKey(),
    })

export const bankCardQuery = (id: string) =>
    queryOptions({
        queryFn: async ({ signal }) => {
            const { data } = await customerBankCardGetBankCardById({
                path: { id },
                signal,
                throwOnError: true,
            })
            return bankCardSchema.parse(data)
        },
        queryKey: customerBankCardGetBankCardByIdQueryKey({ path: { id } }),
    })
