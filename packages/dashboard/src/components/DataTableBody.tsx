import { Skeleton } from '@bishy/ui/components/skeleton'
import { Table } from '@bishy/ui/kit'
import {
    type Cell,
    flexRender,
    type Table as TanstackTable,
} from '@tanstack/react-table'

export function DataTableBody<T>({
    columnCount,
    isLoading,
    onRowSelect,
    rowHref,
    skeletonRows,
    table,
}: {
    columnCount: number
    isLoading: boolean
    onRowSelect?: ((row: T) => void) | undefined
    rowHref?: ((row: T) => string) | undefined
    skeletonRows: number
    table: TanstackTable<T>
}) {
    if (isLoading)
        return (
            <Table.Body key="loading">
                {Array.from({ length: skeletonRows }, (_, row) => (
                    <Table.Row id={`skeleton-${String(row)}`} key={row}>
                        {Array.from(
                            { length: columnCount },
                            (_cell, column) => (
                                <Table.Cell key={column}>
                                    <Skeleton className="h-4 w-full" />
                                </Table.Cell>
                            )
                        )}
                    </Table.Row>
                ))}
            </Table.Body>
        )
    return (
        <Table.Body key="rows">
            {table.getRowModel().rows.map(row => (
                <Table.Row
                    className={
                        rowHref || onRowSelect ? 'cursor-pointer' : undefined
                    }
                    href={rowHref?.(row.original)}
                    id={row.id}
                    key={row.id}
                    onAction={
                        onRowSelect && !rowHref
                            ? () => {
                                  onRowSelect(row.original)
                              }
                            : undefined
                    }>
                    {row.getVisibleCells().map((cell, index) => (
                        <Table.Cell
                            className="whitespace-nowrap text-ui-primary"
                            key={cell.id}>
                            {cellContent(cell, index === 0)}
                        </Table.Cell>
                    ))}
                </Table.Row>
            ))}
        </Table.Body>
    )
}

const EMPTY_CELL = '-'

function cellContent<T>(cell: Cell<T, unknown>, isRowHeader: boolean) {
    const value = cell.getValue()
    const isEmpty = value === '' || value === null || value === undefined
    if (isRowHeader && isEmpty && cell.column.accessorFn !== undefined)
        return EMPTY_CELL
    return flexRender(cell.column.columnDef.cell, cell.getContext())
}
