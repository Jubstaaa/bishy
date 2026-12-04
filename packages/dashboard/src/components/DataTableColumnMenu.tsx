import type { Column, Table } from '@tanstack/react-table'

import { Button } from '@bishy/ui/components/button'
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@bishy/ui/components/dropdown-menu'
import { Columns3 } from 'lucide-react'

import { t } from '../copy'

export function DataTableColumnMenu<T>({ table }: { table: Table<T> }) {
    const columns = table
        .getAllLeafColumns()
        .filter(column => column.getCanHide())
    if (columns.length === 0) return null
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button type="button" variant="outline">
                    <Columns3 data-icon="inline-start" />
                    {t('dashboard.table.columns')}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                aria-label={t('dashboard.table.columns')}>
                {columns.map(column => (
                    <DropdownMenuCheckboxItem
                        checked={column.getIsVisible()}
                        key={column.id}
                        onCheckedChange={checked => {
                            column.toggleVisibility(checked)
                        }}
                        onSelect={event => {
                            event.preventDefault()
                        }}>
                        {columnLabel(column)}
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

function columnLabel<T>(column: Column<T>): string {
    const { header } = column.columnDef
    return typeof header === 'string' ? header : column.id
}
