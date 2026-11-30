import { Skeleton, Table } from '@bishy/ui/kit'
import { flexRender, type Table as TanstackTable } from '@tanstack/react-table'

export function DataTableBody<T>({
    columnCount,
    isLoading,
    rowHref,
    skeletonRows,
    table,
}: {
    columnCount: number
    isLoading: boolean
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
                    className={rowHref ? 'cursor-pointer' : undefined}
                    href={rowHref?.(row.original)}
                    id={row.id}
                    key={row.id}>
                    {row.getVisibleCells().map(cell => (
                        <Table.Cell
                            className="whitespace-nowrap text-ui-primary"
                            key={cell.id}>
                            {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext()
                            )}
                        </Table.Cell>
                    ))}
                </Table.Row>
            ))}
        </Table.Body>
    )
}
