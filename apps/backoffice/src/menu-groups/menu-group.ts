import type { ResourceProps } from '@refinedev/core'
import type { ReactNode } from 'react'

export function menuGroup(
    name: string,
    meta: { icon: ReactNode; label: string },
    items: ResourceProps[]
): ResourceProps[] {
    return [
        { meta, name },
        ...items.map(item => ({
            ...item,
            meta: { ...item.meta, parent: name },
        })),
    ]
}
