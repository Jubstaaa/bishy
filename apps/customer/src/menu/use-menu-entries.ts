import { useSuspenseQuery } from '@tanstack/react-query'

import type { MenuArea, MenuEntry } from '@/menu/types'

import { useAccounts } from '@/accounts'
import { menuEntries, selectEntries } from '@/menu/registry'
import { profileQuery } from '@/profile-query'

export function useMenuEntries(area: MenuArea): MenuEntry[] {
    const { data: profile } = useSuspenseQuery(profileQuery())
    const { created } = useAccounts()
    return selectEntries(menuEntries, area, {
        currencyTypes: new Set(created.map(({ currency }) => currency.type)),
        profile,
    })
}
