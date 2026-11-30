import {
    type CurrencyType,
    customerAccountGetAccountsOptions,
} from '@bishy/api'
import { useQuery } from '@tanstack/react-query'

export const CURRENCY_TYPE = {
    fiat: 0,
    point: 1,
    preciousMetal: 2,
} as const satisfies Record<string, CurrencyType>

const ACCOUNTS_STALE_MS = 30_000

export function useAccounts() {
    const query = useQuery({
        ...customerAccountGetAccountsOptions(),
        staleTime: ACCOUNTS_STALE_MS,
    })
    const created = (query.data ?? []).filter(({ isCreated }) => isCreated)
    return {
        ...query,
        created,
        defaultAccount: created.find(({ isDefault }) => isDefault),
    }
}
