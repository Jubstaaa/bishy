import {
    cardSchema,
    cardsResponseSchema,
    customerCardGetCardById,
    customerCardGetCardByIdQueryKey,
    customerCardGetCards,
    customerCardGetCardsQueryKey,
} from '@bishy/api'
import { queryOptions, useQuery } from '@tanstack/react-query'

export function maskedNumber(lastFour: string): string {
    return `•••• ${lastFour}`
}

const cardsQuery = () =>
    queryOptions({
        queryFn: async ({ signal }) => {
            const { data } = await customerCardGetCards({
                signal,
                throwOnError: true,
            })
            return cardsResponseSchema.parse(data)
        },
        queryKey: customerCardGetCardsQueryKey(),
    })

export const cardQuery = (id: string) =>
    queryOptions({
        queryFn: async ({ signal }) => {
            const { data } = await customerCardGetCardById({
                path: { id },
                signal,
                throwOnError: true,
            })
            return cardSchema.parse(data)
        },
        queryKey: customerCardGetCardByIdQueryKey({ path: { id } }),
    })

export function useCards() {
    return useQuery(cardsQuery())
}
