import type { Table } from '@tanstack/react-table'

import { Label, ListBox, Pagination, Select } from '@heroui/react'

import { t } from '../copy'

const PAGE_SIZES = [10, 20, 50, 100]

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
            className="flex flex-wrap items-center justify-between gap-3">
            <Pagination size="sm">
                <Pagination.Summary>
                    {t('dashboard.table.summary', {
                        from: String(from),
                        to: String(to),
                        total: String(total),
                    })}
                </Pagination.Summary>
                <Pagination.Content>
                    <Pagination.Item>
                        <Pagination.Previous
                            isDisabled={!table.getCanPreviousPage()}
                            onPress={() => {
                                table.previousPage()
                            }}>
                            <Pagination.PreviousIcon />
                            <span>{t('dashboard.table.previous')}</span>
                        </Pagination.Previous>
                    </Pagination.Item>
                    <Pagination.Item>
                        <span aria-live="polite" className="px-2 text-sm">
                            {t('dashboard.table.pageOf', {
                                count: String(
                                    Math.max(table.getPageCount(), 1)
                                ),
                                page: String(pageIndex + 1),
                            })}
                        </span>
                    </Pagination.Item>
                    <Pagination.Item>
                        <Pagination.Next
                            isDisabled={!table.getCanNextPage()}
                            onPress={() => {
                                table.nextPage()
                            }}>
                            <span>{t('dashboard.table.next')}</span>
                            <Pagination.NextIcon />
                        </Pagination.Next>
                    </Pagination.Item>
                </Pagination.Content>
            </Pagination>
            <Select
                className="w-40"
                onChange={key => {
                    table.setPageSize(Number(key))
                }}
                value={String(pageSize)}>
                <Label>{t('dashboard.table.rowsPerPage')}</Label>
                <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                    <ListBox>
                        {PAGE_SIZES.map(size => (
                            <ListBox.Item
                                id={String(size)}
                                key={size}
                                textValue={String(size)}>
                                {size}
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                        ))}
                    </ListBox>
                </Select.Popover>
            </Select>
        </nav>
    )
}
