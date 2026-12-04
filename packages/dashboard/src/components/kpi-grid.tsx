import type { ReactNode } from 'react'

import { Skeleton } from '@bishy/ui/components/skeleton'

import { t } from '../copy'
import { KpiCard } from './kpi-card'

export interface KpiItem {
    hint?: string
    icon?: ReactNode
    label: string
    value: string
}

export function KpiGrid({
    columns = 'grid-cols-2 xl:grid-cols-4',
    isError,
    items,
    placeholders,
}: {
    columns?: string
    isError: boolean
    items: KpiItem[] | undefined
    placeholders: number
}) {
    if (isError) return <p role="alert">{t('dashboard.table.error')}</p>
    return (
        <div className={`grid gap-3 sm:gap-4 ${columns}`}>
            {items
                ? items.map(item => <KpiCard key={item.label} {...item} />)
                : Array.from({ length: placeholders }, (_, index) => (
                      <Skeleton className="h-24 rounded-xl" key={index} />
                  ))}
        </div>
    )
}
