import type {
    CurrencyType,
    CustomerGetCustomerUserByTokenViewModel,
} from '@bishy/api'
import type { LucideIcon } from 'lucide-react'

export type MenuArea = 'home' | 'menu' | 'transfers'

export interface MenuContext {
    currencyTypes: ReadonlySet<CurrencyType>
    profile: CustomerGetCustomerUserByTokenViewModel
}

export interface MenuEntry {
    areas: readonly MenuArea[]
    description?: string
    icon: LucideIcon
    id: string
    label: string
    to: string
    when?: (context: MenuContext) => boolean
}
