import type { MenuArea, MenuContext, MenuEntry } from '@/menu/types'

import { accountEntries } from '@/menu/account'
import { coreEntries } from '@/menu/core'
import { friendEntries } from '@/menu/friends'
import { instrumentEntries } from '@/menu/instruments'
import { moneyEntries } from '@/menu/money'
import { rewardEntries } from '@/menu/rewards'
import { supportEntries } from '@/menu/support'

export const menuEntries: MenuEntry[] = [
    ...moneyEntries,
    ...instrumentEntries,
    ...friendEntries,
    ...rewardEntries,
    ...accountEntries,
    ...supportEntries,
    ...coreEntries,
]

export function selectEntries(
    entries: readonly MenuEntry[],
    area: MenuArea,
    context: MenuContext
): MenuEntry[] {
    return entries.filter(
        entry => entry.areas.includes(area) && (entry.when?.(context) ?? true)
    )
}
