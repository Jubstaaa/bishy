import type { Column, Table } from '@tanstack/react-table'

import { Button, Dropdown, Label } from '@heroui/react'
import { Columns3 } from 'lucide-react'

import { t } from '../copy'

export function DataTableColumnMenu<T>({ table }: { table: Table<T> }) {
    const columns = table
        .getAllLeafColumns()
        .filter(column => column.getCanHide())
    if (columns.length === 0) return null
    const visible = columns.filter(column => column.getIsVisible())
    return (
        <Dropdown>
            <Button variant="secondary">
                <Columns3 size={16} />
                {t('dashboard.table.columns')}
            </Button>
            <Dropdown.Popover>
                <Dropdown.Menu
                    onSelectionChange={keys => {
                        const selected = new Set(
                            keys === 'all' ? columns.map(c => c.id) : [...keys]
                        )
                        for (const column of columns)
                            column.toggleVisibility(selected.has(column.id))
                    }}
                    selectedKeys={visible.map(column => column.id)}
                    selectionMode="multiple">
                    {columns.map(column => (
                        <Dropdown.Item
                            id={column.id}
                            key={column.id}
                            textValue={columnLabel(column)}>
                            <Dropdown.ItemIndicator />
                            <Label>{columnLabel(column)}</Label>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    )
}

function columnLabel<T>(column: Column<T>): string {
    const { header } = column.columnDef
    return typeof header === 'string' ? header : column.id
}
