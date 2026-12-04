import type { ColumnDef } from '@tanstack/react-table'

import type { FilterMeta } from './table-meta'

interface RangeIds {
    from: string
    to: string
}

interface RangeLabels {
    from: string
    to: string
}

const DEFAULT_IDS: RangeIds = { from: 'from', to: 'to' }

export function dateRangeColumns<T>({
    ids = DEFAULT_IDS,
    ...labels
}: RangeLabels & { ids?: RangeIds }): ColumnDef<T>[] {
    return rangeColumns<T>('date', ids, labels)
}

export function filterOnlyColumn<T>(
    id: string,
    filter: FilterMeta
): ColumnDef<T> {
    return {
        accessorFn: () => '',
        enableHiding: false,
        enableSorting: false,
        header: filter.label,
        id,
        meta: { filter, filterOnly: true },
    }
}

export function numberRangeColumns<T>({
    ids,
    ...labels
}: RangeLabels & { ids: RangeIds }): ColumnDef<T>[] {
    return rangeColumns<T>('number', ids, labels)
}

function rangeColumns<T>(
    kind: 'date' | 'number',
    ids: RangeIds,
    labels: RangeLabels
): ColumnDef<T>[] {
    return [
        filterOnlyColumn<T>(ids.from, { kind, label: labels.from }),
        filterOnlyColumn<T>(ids.to, { kind, label: labels.to }),
    ]
}
