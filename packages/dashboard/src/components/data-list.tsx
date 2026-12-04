import type { Table } from '@tanstack/react-table'
import type { ReactNode } from 'react'

import { Skeleton } from '@bishy/ui/components/skeleton'

import { DataTableFilters } from './data-table-filters'
import { DataTablePagination } from './data-table-pagination'
import { type EmptyCopy, StateMessage } from './state-message'

const SKELETON_ROWS = 6

export interface DataListProps<T> {
    empty?: EmptyCopy
    error?: unknown
    isError: boolean
    isLoading: boolean
    label: string
    onRetry: () => void
    renderItem: (item: T) => ReactNode
    table: Table<T>
    total: number
}

export function DataList<T>({
    empty,
    error,
    isError,
    isLoading,
    label,
    onRetry,
    renderItem,
    table,
    total,
}: DataListProps<T>) {
    const rows = table.getRowModel().rows
    return (
        <div aria-busy={isLoading} className="flex flex-col gap-4">
            <DataTableFilters table={table} />
            {isLoading ? (
                <div className="flex flex-col gap-2">
                    {Array.from({ length: SKELETON_ROWS }, (_, index) => (
                        <Skeleton className="h-16 rounded-2xl" key={index} />
                    ))}
                </div>
            ) : rows.length === 0 ? (
                <StateMessage
                    {...(empty ? { empty } : {})}
                    error={error}
                    isError={isError}
                    onRetry={onRetry}
                />
            ) : (
                <ul aria-label={label} className="flex flex-col gap-2">
                    {rows.map(row => (
                        <li key={row.id}>{renderItem(row.original)}</li>
                    ))}
                </ul>
            )}
            <DataTablePagination table={table} total={total} />
        </div>
    )
}
