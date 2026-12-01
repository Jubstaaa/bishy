import type { Table } from '@tanstack/react-table'

import { Pagination } from '@bishy/ui/kit'

import { t } from '../copy'
import { paginationLabels } from '../kitLabels'
import { PageSizeSelect } from './PageSizeSelect'

export function DataTablePagination<T>({
    className,
    table,
    total,
}: {
    className?: string
    table: Table<T>
    total: number
}) {
    const { pageIndex, pageSize } = table.getState().pagination
    const from = total === 0 ? 0 : pageIndex * pageSize + 1
    const to = Math.min((pageIndex + 1) * pageSize, total)
    return (
        <div className={`flex flex-col gap-3 ${className ?? ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <p className="text-tertiary">
                    {t('dashboard.table.summary', {
                        from: String(from),
                        to: String(to),
                        total: String(total),
                    })}
                </p>
                <PageSizeSelect table={table} />
            </div>
            <Pagination
                labels={paginationLabels}
                onPageChange={page => {
                    table.setPageIndex(page - 1)
                }}
                page={pageIndex + 1}
                total={Math.max(table.getPageCount(), 1)}
            />
        </div>
    )
}
