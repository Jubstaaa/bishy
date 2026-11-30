import type { Column } from '@tanstack/react-table'
import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'

export function SortButton<T>({
    children,
    column,
}: {
    children: ReactNode
    column: Column<T>
}) {
    const sorted = column.getIsSorted()
    const Icon =
        sorted === 'asc'
            ? ArrowUp
            : sorted === 'desc'
              ? ArrowDown
              : ChevronsUpDown
    return (
        <Button
            className="-ml-2.5 text-sm"
            onClick={() => {
                column.toggleSorting(sorted === 'asc', false)
            }}
            size="sm"
            variant="ghost">
            {children}
            <Icon aria-hidden="true" />
        </Button>
    )
}
