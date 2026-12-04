import {
    Table,
    TableHead,
    TableHeader,
    TableRow,
} from '@bishy/ui/components/table'
import {
    flexRender,
    type Header,
    type Table as TanstackTable,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'

import { DataTableBody } from './data-table-body'
import { DataTableColumnMenu } from './data-table-column-menu'
import { DataTableFilters } from './data-table-filters'
import { DataTablePagination } from './data-table-pagination'
import { StateMessage } from './state-message'

export interface DataTableProps<T> {
    error?: unknown
    filtersCollapsed?: boolean
    isError: boolean
    isLoading: boolean
    label: string
    onRetry: () => void
    onRowSelect?: (row: T) => void
    rowHref?: (row: T) => string
    table: TanstackTable<T>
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
            <div className="overflow-hidden rounded-xl border bg-card">
                <Table aria-label={label}>
                    <TableHeader className="bg-muted/50">
                        <TableRow>
                            {headers.map(header => (
                                <ColumnHead header={header} key={header.id} />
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
                </Table>
                {!isLoading && !hasRows ? (
                    <StateMessage
                        error={error}
                        isError={isError}
                        onRetry={onRetry}
                    />
                ) : null}
                <DataTablePagination
                    className="border-t p-4"
                    table={table}
                    total={total}
                />
            </div>
        </div>
    )
}

const SORT_ICONS = {
    asc: ArrowUp,
    desc: ArrowDown,
    none: ChevronsUpDown,
} as const

function ColumnHead<T>({ header }: { header: Header<T, unknown> }) {
    const content = flexRender(
        header.column.columnDef.header,
        header.getContext()
    )
    if (!header.column.getCanSort())
        return <TableHead className="text-xs">{content}</TableHead>
    const direction = header.column.getIsSorted() || 'none'
    const Icon = SORT_ICONS[direction]
    return (
        <TableHead
            aria-sort={
                direction === 'none'
                    ? 'none'
                    : direction === 'asc'
                      ? 'ascending'
                      : 'descending'
            }
            className="text-xs">
            <button
                className="-mx-1 inline-flex items-center gap-1 rounded px-1 outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                onClick={() => {
                    header.column.toggleSorting(direction === 'asc', false)
                }}
                type="button">
                {content}
                <Icon aria-hidden className="size-3.5" />
            </button>
        </TableHead>
    )
}
