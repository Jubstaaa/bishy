import { customerAccountGetAccountsOptions } from '@bishy/api'
import { useQuery } from '@tanstack/react-query'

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
