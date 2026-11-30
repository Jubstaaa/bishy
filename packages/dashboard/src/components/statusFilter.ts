import type { FilterMeta, FilterOption } from './tableMeta'

import { t } from '../copy'

export const STATUS_OPTIONS: FilterOption[] = [
    { label: t('dashboard.status.active'), value: 0 },
    { label: t('dashboard.status.passive'), value: 1 },
    { label: t('dashboard.status.deleted'), value: 2 },
]

export function statusFilter(label: string): FilterMeta {
    return { kind: 'select', label, options: STATUS_OPTIONS }
}
