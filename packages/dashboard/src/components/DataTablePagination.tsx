import type { Table } from '@tanstack/react-table'

import { Button } from '@bishy/ui/components/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { t } from '../copy'
import { PageSizeSelect } from './PageSizeSelect'

export function DataTablePagination<T>({
    table,
    total,
}: {
    table: Table<T>
    total: number
}) {
    const { pageIndex, pageSize } = table.getState().pagination
    const from = total === 0 ? 0 : pageIndex * pageSize + 1
    const to = Math.min((pageIndex + 1) * pageSize, total)
    return (
        <nav
            aria-label={t('dashboard.table.pagination')}
            className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-muted-foreground">
                {t('dashboard.table.summary', {
                    from: String(from),
                    to: String(to),
                    total: String(total),
                })}
            </p>
            <div className="flex flex-wrap items-center gap-4">
                <PageSizeSelect table={table} />
                <div className="flex items-center gap-2">
                    <Button
                        disabled={!table.getCanPreviousPage()}
                        onClick={() => {
                            table.previousPage()
                        }}
                        variant="outline">
                        <ChevronLeft />
                        {t('dashboard.table.previous')}
                    </Button>
                    <span aria-live="polite" className="px-1 tabular-nums">
                        {t('dashboard.table.pageOf', {
                            count: String(Math.max(table.getPageCount(), 1)),
                            page: String(pageIndex + 1),
                        })}
                    </span>
                    <Button
                        disabled={!table.getCanNextPage()}
                        onClick={() => {
                            table.nextPage()
                        }}
                        variant="outline">
                        {t('dashboard.table.next')}
                        <ChevronRight />
                    </Button>
                </div>
            </div>
        </nav>
    )
}
