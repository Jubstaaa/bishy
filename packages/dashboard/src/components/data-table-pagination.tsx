import type { Table } from '@tanstack/react-table'

import { Button } from '@bishy/ui/components/button'
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
} from '@bishy/ui/components/pagination'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { t } from '../copy'
import { getPageItems } from './get-page-items'
import { PageSizeSelect } from './page-size-select'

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
    const page = pageIndex + 1
    const pages = Math.max(table.getPageCount(), 1)
    const goTo = (next: number) => {
        table.setPageIndex(next - 1)
    }
    return (
        <div className={`flex flex-col gap-3 ${className ?? ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <p className="text-muted-foreground">
                    {t('dashboard.table.summary', {
                        from: String(from),
                        to: String(to),
                        total: String(total),
                    })}
                </p>
                <PageSizeSelect table={table} />
            </div>
            <Pagination
                aria-label={t('dashboard.table.pagination')}
                className="justify-between">
                <Button
                    aria-label={t('dashboard.table.previous')}
                    disabled={page <= 1}
                    onClick={() => {
                        goTo(page - 1)
                    }}
                    size="sm"
                    type="button"
                    variant="outline">
                    <ArrowLeft data-icon="inline-start" />
                    <span className="max-md:hidden">
                        {t('dashboard.table.previous')}
                    </span>
                </Button>
                <PaginationContent className="max-md:hidden">
                    {getPageItems(page, pages).map(item => (
                        <PaginationItem key={item}>
                            {typeof item === 'number' ? (
                                <Button
                                    aria-current={
                                        item === page ? 'page' : undefined
                                    }
                                    aria-label={t('dashboard.table.page', {
                                        page: String(item),
                                    })}
                                    onClick={() => {
                                        goTo(item)
                                    }}
                                    size="icon"
                                    type="button"
                                    variant={
                                        item === page ? 'outline' : 'ghost'
                                    }>
                                    {item}
                                </Button>
                            ) : (
                                <PaginationEllipsis />
                            )}
                        </PaginationItem>
                    ))}
                </PaginationContent>
                <p className="text-sm text-muted-foreground md:hidden">
                    {t('dashboard.table.pageOf', {
                        count: String(pages),
                        page: String(page),
                    })}
                </p>
                <Button
                    aria-label={t('dashboard.table.next')}
                    disabled={page >= pages}
                    onClick={() => {
                        goTo(page + 1)
                    }}
                    size="sm"
                    type="button"
                    variant="outline">
                    <span className="max-md:hidden">
                        {t('dashboard.table.next')}
                    </span>
                    <ArrowRight data-icon="inline-end" />
                </Button>
            </Pagination>
        </div>
    )
}
