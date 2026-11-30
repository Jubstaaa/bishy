import type { Table } from '@tanstack/react-table'

import { Label } from '@bishy/ui/components/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@bishy/ui/components/select'
import { useId } from 'react'

import { t } from '../copy'

const PAGE_SIZES = [10, 20, 50, 100]

export function PageSizeSelect<T>({ table }: { table: Table<T> }) {
    const id = useId()
    return (
        <div className="flex items-center gap-2">
            <Label htmlFor={id}>{t('dashboard.table.rowsPerPage')}</Label>
            <Select
                onValueChange={value => {
                    table.setPageSize(Number(value))
                }}
                value={String(table.getState().pagination.pageSize)}>
                <SelectTrigger className="w-20" id={id}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {PAGE_SIZES.map(size => (
                        <SelectItem key={size} value={String(size)}>
                            {size}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
