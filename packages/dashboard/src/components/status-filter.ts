import { EntityStatus } from '@bishy/api'

import type { FilterMeta } from './table-meta'

import { t } from '../copy'
import { enumOptions } from './enum-options'

export const STATUS_OPTIONS = enumOptions(EntityStatus, {
    ACTIVE: t('dashboard.status.active'),
    DELETED: t('dashboard.status.deleted'),
    PASSIVE: t('dashboard.status.passive'),
})

export function statusFilter(label: string): FilterMeta {
    return { kind: 'select', label, options: STATUS_OPTIONS }
}
