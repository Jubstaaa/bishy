import type { Column, Table } from '@tanstack/react-table'

import { Button, Dropdown } from '@bishy/ui/kit'
import { Columns03 } from '@untitledui/icons'

import { t } from '../copy'

export function DataTableColumnMenu<T>({ table }: { table: Table<T> }) {
    const columns = table
        .getAllLeafColumns()
        .filter(column => column.getCanHide())
    if (columns.length === 0) return null
    const visible = new Set(
        columns.filter(column => column.getIsVisible()).map(({ id }) => id)
    )
    return (
        <Dropdown.Root>
            <Button color="secondary" iconLeading={Columns03}>
                {t('dashboard.table.columns')}
            </Button>
            <Dropdown.Popover placement="bottom end">
                <Dropdown.Menu
                    aria-label={t('dashboard.table.columns')}
                    onSelectionChange={keys => {
                        const selected =
                            keys === 'all'
                                ? new Set(columns.map(({ id }) => id))
                                : keys
                        for (const column of columns)
                            column.toggleVisibility(selected.has(column.id))
                    }}
                    selectedKeys={visible}
                    selectionMode="multiple">
                    {columns.map(column => (
                        <Dropdown.Item
                            id={column.id}
                            key={column.id}
                            label={columnLabel(column)}
                            selectionIndicator="checkbox"
                        />
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown.Root>
    )
}

function columnLabel<T>(column: Column<T>): string {
    const { header } = column.columnDef
    return typeof header === 'string' ? header : column.id
}
