import type { ReactNode } from 'react'

import { MetricCard } from '@bishy/ui/kit'

export function KpiCard({
    hint,
    icon,
    label,
    value,
}: {
    hint?: string
    icon?: ReactNode
    label: string
    value: string
}) {
    return <MetricCard hint={hint} icon={icon} label={label} value={value} />
}
