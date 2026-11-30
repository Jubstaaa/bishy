import {
    cardSchema,
    cardsResponseSchema,
    customerCardCardActivationMutation,
    customerCardCardLostOrStolenReportMutation,
    customerCardCreateCardMutation,
    customerCardGetCardById,
    customerCardGetCardByIdQueryKey,
    customerCardGetCards,
    customerCardGetCardsQueryKey,
    customerCardTypeGetCardTypesOptions,
    customerCardUpdateCardAuthSettingsMutation,
    customerCardUpdateCardStatusMutation,
} from '@bishy/api'
import {
    queryOptions,
    useMutation,
    useQuery,
    useQueryClient,
} from '@tanstack/react-query'

import { invalidateOperations } from '@/instruments/invalidate'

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

export const useCardTypes = () =>
    useQuery(customerCardTypeGetCardTypesOptions())

const CARD_OPERATIONS = ['customerCardGetCards', 'customerCardGetCardById']

export function useActivateCard() {
    return useMutation({ ...customerCardCardActivationMutation(), gcTime: 0 })
}

export function useCardAuthSettings() {
    const onSuccess = useRefreshCards()
    return useMutation({
        ...customerCardUpdateCardAuthSettingsMutation(),
        onSuccess,
    })
}

export function useCardStatus() {
    const onSuccess = useRefreshCards()
    return useMutation({ ...customerCardUpdateCardStatusMutation(), onSuccess })
}

export function useCreateCard() {
    const onSuccess = useRefreshCards()
    return useMutation({ ...customerCardCreateCardMutation(), onSuccess })
}

export function useReportLostOrStolen() {
    const onSuccess = useRefreshCards()
    return useMutation({
        ...customerCardCardLostOrStolenReportMutation(),
        onSuccess,
    })
}

function useRefreshCards() {
    const queryClient = useQueryClient()
    return () => invalidateOperations(queryClient, ...CARD_OPERATIONS)
}
