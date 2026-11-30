import type { SortDescriptor } from '@heroui/react'

import { Table as HeroTable, Skeleton } from '@heroui/react'
import { flexRender, type Table } from '@tanstack/react-table'

import { DataTableColumnMenu } from './DataTableColumnMenu'
import { DataTableFilters } from './DataTableFilters'
import { DataTablePagination } from './DataTablePagination'
import { StateMessage } from './StateMessage'

export interface DataTableProps<T> {
    isError: boolean
    isLoading: boolean
    label: string
    onRetry: () => void
    rowHref?: (row: T) => string
    table: Table<T>
    total: number
}

export function DataTable<T>({
    isError,
    isLoading,
    label,
    onRetry,
    rowHref,
    table,
    total,
}: DataTableProps<T>) {
    const [sort] = table.getState().sorting
    const sortDescriptor: SortDescriptor | undefined = sort
        ? {
              column: sort.id,
              direction: sort.desc ? 'descending' : 'ascending',
          }
        : undefined
    const headers = table.getHeaderGroups()[0]?.headers ?? []
    const pageSize = table.getState().pagination.pageSize
    return (
        <div aria-busy={isLoading} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <DataTableFilters table={table} />
                <DataTableColumnMenu table={table} />
            </div>
            <HeroTable>
                <HeroTable.ScrollContainer>
                    <HeroTable.Content
                        aria-label={label}
                        className="min-w-[640px]"
                        onSortChange={descriptor => {
                            table.setSorting([
                                {
                                    desc: descriptor.direction === 'descending',
                                    id: String(descriptor.column),
                                },
                            ])
                        }}
                        {...(sortDescriptor ? { sortDescriptor } : {})}>
                        <HeroTable.Header>
                            {headers.map((header, index) => (
                                <HeroTable.Column
                                    allowsSorting={header.column.getCanSort()}
                                    id={header.column.id}
                                    isRowHeader={index === 0}
                                    key={header.id}>
                                    {({ sortDirection }) => (
                                        <HeroTable.SortableColumnHeader
                                            sortDirection={sortDirection}>
                                            {flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                        </HeroTable.SortableColumnHeader>
                                    )}
                                </HeroTable.Column>
                            ))}
                        </HeroTable.Header>
                        <HeroTable.Body
                            renderEmptyState={() => (
                                <StateMessage
                                    isError={isError}
                                    onRetry={onRetry}
                                />
                            )}>
                            {isLoading
                                ? skeletonRows(headers.length, pageSize)
                                : table.getRowModel().rows.map(row => (
                                      <HeroTable.Row
                                          id={row.id}
                                          key={row.id}
                                          {...(rowHref
                                              ? { href: rowHref(row.original) }
                                              : {})}>
                                          {row.getVisibleCells().map(cell => (
                                              <HeroTable.Cell key={cell.id}>
                                                  {flexRender(
                                                      cell.column.columnDef
                                                          .cell,
                                                      cell.getContext()
                                                  )}
                                              </HeroTable.Cell>
                                          ))}
                                      </HeroTable.Row>
                                  ))}
                        </HeroTable.Body>
                    </HeroTable.Content>
                </HeroTable.ScrollContainer>
            </HeroTable>
            <DataTablePagination table={table} total={total} />
        </div>
    )
}

function skeletonRows(columnCount: number, rowCount: number) {
    return Array.from({ length: Math.min(rowCount, 10) }, (_, row) => {
        const id = `skeleton-${String(row)}`
        return (
            <HeroTable.Row id={id} key={id}>
                {Array.from({ length: columnCount }, (_cell, column) => (
                    <HeroTable.Cell key={column}>
                        <Skeleton className="h-4 w-full rounded" />
                    </HeroTable.Cell>
                ))}
            </HeroTable.Row>
        )
    })
}
