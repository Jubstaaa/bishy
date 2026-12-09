import type { ReactNode } from 'react'

import { Skeleton } from '@bishy/ui/components/skeleton'
import { TableBody, TableCell, TableRow } from '@bishy/ui/components/table'
import {
    type Cell,
    flexRender,
    type Table as TanstackTable,
} from '@tanstack/react-table'
import { Link } from 'react-router'

const ROW_TARGET =
    'outline-none after:absolute after:inset-0 focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50 focus-visible:after:ring-inset'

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
    const interactive = Boolean(rowHref ?? onRowSelect)
    return (
        <TableBody>
            {table.getRowModel().rows.map(row => (
                <TableRow
                    className={
                        interactive ? 'relative cursor-pointer' : undefined
                    }
                    key={row.id}>
                    {row.getVisibleCells().map((cell, index) => (
                        <TableCell
                            className={cellClass(
                                index > 0 && interactive,
                                cell.column.columnDef.meta?.wrap === true
                            )}
                            key={cell.id}>
                            {index === 0 ? (
                                <RowTarget
                                    href={rowHref?.(row.original)}
                                    onSelect={
                                        onRowSelect
                                            ? () => {
                                                  onRowSelect(row.original)
                                              }
                                            : undefined
                                    }>
                                    {cellContent(cell, true)}
                                </RowTarget>
                            ) : (
                                cellContent(cell, false)
                            )}
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </TableBody>
    )
}

function RowTarget({
    children,
    href,
    onSelect,
}: {
    children: ReactNode
    href: string | undefined
    onSelect: (() => void) | undefined
}) {
    if (href)
        return (
            <Link className={ROW_TARGET} to={href}>
                {children}
            </Link>
        )
    if (onSelect)
        return (
            <button
                className={`text-left ${ROW_TARGET}`}
                onClick={onSelect}
                type="button">
                {children}
            </button>
        )
    return children
}

const EMPTY_CELL = '-'

function cellClass(raised: boolean, wrap: boolean): string | undefined {
    const classes = [
        raised
            ? '[&_a]:relative [&_a]:z-10 [&_button]:relative [&_button]:z-10'
            : '',
        wrap ? 'min-w-72 whitespace-normal' : '',
    ].filter(Boolean)
    return classes.length > 0 ? classes.join(' ') : undefined
}

function cellContent<T>(cell: Cell<T, unknown>, isRowHeader: boolean) {
    const value = cell.getValue()
    const isEmpty = value === '' || value === null || value === undefined
    if (isRowHeader && isEmpty && cell.column.accessorFn !== undefined)
        return EMPTY_CELL
    return flexRender(cell.column.columnDef.cell, cell.getContext())
}
