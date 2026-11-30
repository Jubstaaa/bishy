import { cardsResponseSchema, customerCardGetCardsOptions } from '@bishy/api'
import { useQuery } from '@tanstack/react-query'

export function maskedNumber(number: string): string {
    return `•••• ${number.slice(-4)}`
}

export function useCards() {
    return useQuery({
        ...customerCardGetCardsOptions(),
        select: data => cardsResponseSchema.parse(data),
    })
}
