import { Chip } from '@heroui/react'

import { t } from '../copy'

const STATUSES = [
    { color: 'success', label: 'dashboard.status.active' },
    { color: 'default', label: 'dashboard.status.passive' },
    { color: 'danger', label: 'dashboard.status.deleted' },
] as const

export function StatusChip({ status }: { status: 0 | 1 | 2 }) {
    const { color, label } = STATUSES[status]
    return (
        <Chip color={color} size="sm" variant="soft">
            {t(label)}
        </Chip>
    )
}
