import type { Table } from '@tanstack/react-table'

import { t } from '../copy'
import { OptionSelect } from '../form/option-select'

const PAGE_SIZES = [10, 20, 50, 100].map(size => ({
    label: String(size),
    value: String(size),
}))

export function PageSizeSelect<T>({ table }: { table: Table<T> }) {
    return (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden="true">{t('dashboard.table.rowsPerPage')}</span>
            <OptionSelect
                aria-label={t('dashboard.table.rowsPerPage')}
                className="w-20"
                onValueChange={key => {
                    table.setPageSize(Number(key))
                }}
                options={PAGE_SIZES}
                size="sm"
                value={String(table.getState().pagination.pageSize)}
            />
        </div>
    )
}
