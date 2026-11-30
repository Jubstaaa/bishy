import {
    TableHead,
    TableHeader,
    TableRow,
    Table as UiTable,
} from '@bishy/ui/components/table'
import { flexRender, type Header, type Table } from '@tanstack/react-table'

import { DataTableBody } from './DataTableBody'
import { DataTableColumnMenu } from './DataTableColumnMenu'
import { DataTableFilters } from './DataTableFilters'
import { DataTablePagination } from './DataTablePagination'
import { SortButton } from './SortButton'
import { StateMessage } from './StateMessage'

export interface DataTableProps<T> {
    error?: unknown
    filtersCollapsed?: boolean
    isError: boolean
    isLoading: boolean
    label: string
    onRetry: () => void
    onRowSelect?: (row: T) => void
    rowHref?: (row: T) => string
    table: Table<T>
    total: number
}

const MAX_SKELETON_ROWS = 10

export function DataTable<T>({
    error,
    filtersCollapsed = false,
    isError,
    isLoading,
    label,
    onRetry,
    onRowSelect,
    rowHref,
    table,
    total,
}: DataTableProps<T>) {
    const headers = table.getHeaderGroups()[0]?.headers ?? []
    const hasRows = table.getRowModel().rows.length > 0
    const skeletonRows = Math.min(
        table.getState().pagination.pageSize,
        MAX_SKELETON_ROWS
    )
    return (
        <div aria-busy={isLoading} className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
                <DataTableFilters collapsed={filtersCollapsed} table={table} />
                <DataTableColumnMenu table={table} />
            </div>
            <div className="rounded-xl bg-card ring-1 ring-foreground/10">
                <UiTable aria-label={label} className="min-w-[640px]">
                    <TableHeader>
                        <TableRow>
                            {headers.map(header => (
                                <TableHead
                                    aria-sort={ariaSort(header)}
                                    key={header.id}>
                                    {header.column.getCanSort() ? (
                                        <SortButton column={header.column}>
                                            {renderHeader(header)}
                                        </SortButton>
                                    ) : (
                                        renderHeader(header)
                                    )}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <DataTableBody
                        columnCount={headers.length}
                        isLoading={isLoading}
                        onRowSelect={onRowSelect}
                        rowHref={rowHref}
                        skeletonRows={skeletonRows}
                        table={table}
                    />
                </UiTable>
                {!isLoading && !hasRows ? (
                    <StateMessage
                        error={error}
                        isError={isError}
                        onRetry={onRetry}
                    />
                ) : null}
            </div>
            <DataTablePagination table={table} total={total} />
        </div>
    )
}

function ariaSort<T>(header: Header<T, unknown>) {
    const sorted = header.column.getIsSorted()
    if (!sorted) return 'none'
    return sorted === 'asc' ? 'ascending' : 'descending'
}

function renderHeader<T>(header: Header<T, unknown>) {
    return flexRender(header.column.columnDef.header, header.getContext())
}
