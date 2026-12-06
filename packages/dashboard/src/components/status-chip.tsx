import type { EntityStatus } from '@bishy/api'

import { t } from '../copy'
import { StatusBadge, type StatusTone } from './status-badge'

const STATUSES = [
    { label: 'dashboard.status.active', tone: 'success' },
    { label: 'dashboard.status.passive', tone: 'neutral' },
    { label: 'dashboard.status.deleted', tone: 'danger' },
] as const satisfies { label: string; tone: StatusTone }[]

export function StatusChip({ status }: { status: EntityStatus }) {
    const { label, tone } = STATUSES[status]
    return <StatusBadge tone={tone}>{t(label)}</StatusBadge>
}
