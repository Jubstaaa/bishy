import { Skeleton } from '@bishy/ui/components/skeleton'
import { TableBody, TableCell, TableRow } from '@bishy/ui/components/table'
import { flexRender, type Row, type Table } from '@tanstack/react-table'
import { Link, useNavigate } from 'react-router'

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
    table: Table<T>
}) {
    if (isLoading)
        return (
            <TableBody>
                {Array.from({ length: skeletonRows }, (_, row) => (
                    <TableRow key={row}>
                        {Array.from(
                            { length: columnCount },
                            (_cell, column) => (
                                <TableCell key={column}>
                                    <Skeleton className="h-4 w-full" />
                                </TableCell>
                            )
                        )}
                    </TableRow>
                ))}
            </TableBody>
        )
    return (
        <TableBody>
            {table.getRowModel().rows.map(row => (
                <DataTableRow
                    href={rowHref?.(row.original)}
                    key={row.id}
                    row={row}
                />
            ))}
        </TableBody>
    )
}

function DataTableRow<T>({
    href,
    row,
}: {
    href: string | undefined
    row: Row<T>
}) {
    const navigate = useNavigate()
    return (
        <TableRow
            className={href ? 'cursor-pointer' : undefined}
            onClick={
                href
                    ? () => {
                          void navigate(href)
                      }
                    : undefined
            }>
            {row.getVisibleCells().map((cell, index) => {
                const content = flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                )
                return (
                    <TableCell key={cell.id}>
                        {href && index === 0 ? (
                            <Link
                                className="font-medium text-primary underline-offset-4 hover:underline"
                                to={href}>
                                {content}
                            </Link>
                        ) : (
                            content
                        )}
                    </TableCell>
                )
            })}
        </TableRow>
    )
}
