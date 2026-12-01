import type { Table } from '@tanstack/react-table'

import { Select } from '@bishy/ui/kit'

import { t } from '../copy'

const PAGE_SIZES = [10, 20, 50, 100].map(size => ({
    id: String(size),
    label: String(size),
}))

export function PageSizeSelect<T>({ table }: { table: Table<T> }) {
    return (
        <div className="flex items-center gap-2 text-sm text-tertiary">
            <span aria-hidden="true">{t('dashboard.table.rowsPerPage')}</span>
            <Select
                aria-label={t('dashboard.table.rowsPerPage')}
                className="w-20"
                items={PAGE_SIZES}
                onChange={key => {
                    table.setPageSize(Number(key))
                }}
                size="sm"
                value={String(table.getState().pagination.pageSize)}>
                {item => <Select.Item {...item} />}
            </Select>
        </div>
    )
}
