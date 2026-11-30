import type { Column, Table } from '@tanstack/react-table'

import {
    Button,
    Input,
    Label,
    ListBox,
    SearchField,
    Select,
    TextField,
} from '@heroui/react'
import { X } from 'lucide-react'
import { useState } from 'react'

import type { FilterOption } from './tableMeta'

import { t } from '../copy'

const ALL = '__all'

export function DataTableFilters<T>({ table }: { table: Table<T> }) {
    const [resetKey, setResetKey] = useState(0)
    const columns = table
        .getAllLeafColumns()
        .filter(column => column.columnDef.meta?.filter)
    if (columns.length === 0) return null
    return (
        <div
            aria-label={t('dashboard.table.filters')}
            className="flex flex-wrap items-end gap-3"
            role="group">
            {columns.map(column => (
                <ColumnFilter
                    column={column}
                    key={`${column.id}-${String(resetKey)}`}
                />
            ))}
            <Button
                isDisabled={table.getState().columnFilters.length === 0}
                onPress={() => {
                    table.resetColumnFilters()
                    setResetKey(key => key + 1)
                }}
                variant="ghost">
                <X size={16} />
                {t('dashboard.table.clearFilters')}
            </Button>
        </div>
    )
}

function ColumnFilter<T>({ column }: { column: Column<T> }) {
    const meta = column.columnDef.meta?.filter
    if (meta?.kind === 'select')
        return (
            <SelectFilter
                column={column}
                label={meta.label}
                options={meta.options}
            />
        )
    if (meta?.kind === 'text')
        return <TextFilter column={column} label={meta.label} />
    if (meta?.kind === 'date')
        return <DateFilter column={column} label={meta.label} />
    return null
}

function DateFilter<T>({
    column,
    label,
}: {
    column: Column<T>
    label: string
}) {
    const current = column.getFilterValue()
    return (
        <TextField
            name={column.id}
            onChange={value => {
                column.setFilterValue(value === '' ? undefined : value)
            }}
            type="date"
            value={typeof current === 'string' ? current : ''}>
            <Label>{label}</Label>
            <Input className="w-44" />
        </TextField>
    )
}

function SelectFilter<T>({
    column,
    label,
    options,
}: {
    column: Column<T>
    label: string
    options: FilterOption[]
}) {
    const current = column.getFilterValue()
    return (
        <Select
            className="w-44"
            name={column.id}
            onChange={key => {
                const picked = options.find(
                    option => String(option.value) === String(key)
                )
                column.setFilterValue(picked?.value)
            }}
            value={
                typeof current === 'string' || typeof current === 'number'
                    ? String(current)
                    : ALL
            }>
            <Label>{label}</Label>
            <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
                <ListBox>
                    <ListBox.Item id={ALL} textValue={t('dashboard.table.all')}>
                        {t('dashboard.table.all')}
                        <ListBox.ItemIndicator />
                    </ListBox.Item>
                    {options.map(option => (
                        <ListBox.Item
                            id={String(option.value)}
                            key={option.value}
                            textValue={option.label}>
                            {option.label}
                            <ListBox.ItemIndicator />
                        </ListBox.Item>
                    ))}
                </ListBox>
            </Select.Popover>
        </Select>
    )
}

function TextFilter<T>({
    column,
    label,
}: {
    column: Column<T>
    label: string
}) {
    const current = column.getFilterValue()
    const [draft, setDraft] = useState<string>(
        typeof current === 'string' ? current : ''
    )
    const commit = (value: string) => {
        column.setFilterValue(value === '' ? undefined : value)
    }
    return (
        <SearchField
            name={column.id}
            onChange={setDraft}
            onClear={() => {
                commit('')
            }}
            onSubmit={commit}
            value={draft}>
            <Label>{label}</Label>
            <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input className="w-56" />
                <SearchField.ClearButton />
            </SearchField.Group>
        </SearchField>
    )
}
