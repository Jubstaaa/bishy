import type { ColumnDef } from '@tanstack/react-table'

const DATE_FROM_ID = 'from'
const DATE_TO_ID = 'to'

export function dateRangeColumns<T>({
    from,
    to,
}: {
    from: string
    to: string
}): ColumnDef<T>[] {
    return [
        filterOnlyColumn<T>(DATE_FROM_ID, from),
        filterOnlyColumn<T>(DATE_TO_ID, to),
    ]
}

function filterOnlyColumn<T>(id: string, label: string): ColumnDef<T> {
    return {
        accessorFn: () => '',
        enableHiding: false,
        enableSorting: false,
        header: label,
        id,
        meta: { filter: { kind: 'date', label }, filterOnly: true },
    }
}
