import type { ReactNode } from 'react'

import type { IconComponent } from '../utils/isReactComponent'

export type NavItemDividerType = Omit<
    NavItemType,
    'divider' | 'icon' | 'label'
> & {
    divider: true

    label?: string
}

export interface NavItemType {
    badge?: ReactNode

    divider?: boolean

    href?: string

    icon?: IconComponent

    items?: {
        badge?: ReactNode
        href: string
        icon?: IconComponent
        label: string
    }[]

    label: string
}
