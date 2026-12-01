import { Table, TableCard } from '@bishy/ui/kit'
import {
    flexRender,
    type Header,
    type Table as TanstackTable,
} from '@tanstack/react-table'
import { RouterProvider, type SortDescriptor } from 'react-aria-components'
import { useNavigate } from 'react-router'

import { DataTableBody } from './DataTableBody'
import { DataTableColumnMenu } from './DataTableColumnMenu'
import { DataTableFilters } from './DataTableFilters'
import { DataTablePagination } from './DataTablePagination'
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
    const navigate = useNavigate()
    const headers = table.getHeaderGroups()[0]?.headers ?? []
    const hasRows = table.getRowModel().rows.length > 0
    const skeletonRows = Math.min(
        table.getState().pagination.pageSize,
        MAX_SKELETON_ROWS
    )
    const sorting = table.getState().sorting[0]
    const sortDescriptor: SortDescriptor | undefined = sorting
        ? {
              column: sorting.id,
              direction: sorting.desc ? 'descending' : 'ascending',
          }
        : undefined
    return (
        <div aria-busy={isLoading} className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
                <DataTableFilters collapsed={filtersCollapsed} table={table} />
                <DataTableColumnMenu table={table} />
            </div>
            <TableCard.Root>
                <RouterProvider
                    navigate={to => {
                        void navigate(to)
                    }}>
                    <Table
                        aria-label={label}
                        onSortChange={descriptor => {
                            table
                                .getColumn(String(descriptor.column))
                                ?.toggleSorting(
                                    descriptor.direction === 'descending',
                                    false
                                )
                        }}
                        size="sm"
                        sortDescriptor={sortDescriptor}>
                        <Table.Header>
                            {headers.map((header, index) => (
                                <Table.Head
                                    allowsSorting={header.column.getCanSort()}
                                    id={header.id}
                                    isRowHeader={index === 0}
                                    key={header.id}
                                    label={headerLabel(header)}>
                                    {headerLabel(header) === undefined
                                        ? renderHeader(header)
                                        : null}
                                </Table.Head>
                            ))}
                        </Table.Header>
                        <DataTableBody
                            columnCount={headers.length}
                            isLoading={isLoading}
                            onRowSelect={onRowSelect}
                            rowHref={rowHref}
                            skeletonRows={skeletonRows}
                            table={table}
                        />
                    </Table>
                </RouterProvider>
                {!isLoading && !hasRows ? (
                    <StateMessage
                        error={error}
                        isError={isError}
                        onRetry={onRetry}
                    />
                ) : null}
                <DataTablePagination
                    className="px-4 pb-4"
                    table={table}
                    total={total}
                />
            </TableCard.Root>
        </div>
    )
}

function headerLabel<T>(header: Header<T, unknown>): string | undefined {
    const { header: definition } = header.column.columnDef
    return typeof definition === 'string' ? definition : undefined
}

function renderHeader<T>(header: Header<T, unknown>) {
    return flexRender(header.column.columnDef.header, header.getContext())
}
