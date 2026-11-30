import { Skeleton } from '@heroui/react'

import { t } from '../copy'
import { KpiCard } from './KpiCard'

export interface KpiItem {
    label: string
    value: string
}

export function KpiGrid({
    isError,
    items,
    placeholders,
}: {
    isError: boolean
    items: KpiItem[] | undefined
    placeholders: number
}) {
    if (isError) return <p role="alert">{t('dashboard.table.error')}</p>
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {items
                ? items.map(({ label, value }) => (
                      <KpiCard key={label} label={label} value={value} />
                  ))
                : Array.from({ length: placeholders }, (_, index) => (
                      <Skeleton className="h-24 rounded-xl" key={index} />
                  ))}
        </div>
    )
}
