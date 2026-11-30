import type { Column, Table } from '@tanstack/react-table'
import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import { Input } from '@bishy/ui/components/input'
import { Label } from '@bishy/ui/components/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@bishy/ui/components/select'
import { ChevronDown, Search, X } from 'lucide-react'
import { useId, useState } from 'react'

import type { FilterMetaOption } from './tableMeta'

import { t } from '../copy'

const ALL = '__all'

export function DataTableFilters<T>({
    collapsed = false,
    table,
}: {
    collapsed?: boolean
    table: Table<T>
}) {
    const [resetKey, setResetKey] = useState(0)
    const [open, setOpen] = useState(!collapsed)
    const panelId = useId()
    const columns = table
        .getAllLeafColumns()
        .filter(column => column.columnDef.meta?.filter)
    if (columns.length === 0) return null
    return (
        <div className="flex w-full flex-col gap-3 sm:w-auto">
            {collapsed ? (
                <Button
                    aria-controls={panelId}
                    aria-expanded={open}
                    className="self-start"
                    onClick={() => {
                        setOpen(current => !current)
                    }}
                    variant="outline">
                    <ChevronDown className={open ? 'rotate-180' : undefined} />
                    {t('dashboard.table.filters')}
                </Button>
            ) : null}
            <div
                aria-label={t('dashboard.table.filters')}
                className="grid w-full grid-cols-2 items-end gap-3 sm:flex sm:w-auto sm:flex-wrap"
                hidden={!open}
                id={panelId}
                role="group">
                {columns.map(column => (
                    <ColumnFilter
                        column={column}
                        key={`${column.id}-${String(resetKey)}`}
                    />
                ))}
                <Button
                    disabled={table.getState().columnFilters.length === 0}
                    onClick={() => {
                        table.resetColumnFilters()
                        setResetKey(key => key + 1)
                    }}
                    variant="ghost">
                    <X />
                    {t('dashboard.table.clearFilters')}
                </Button>
            </div>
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
    if (meta?.kind === 'number')
        return <NumberFilter column={column} label={meta.label} />
    return null
}

function DateFilter<T>({
    column,
    label,
}: {
    column: Column<T>
    label: string
}) {
    const id = useId()
    const current = column.getFilterValue()
    return (
        <FilterField id={id} label={label}>
            <Input
                className="w-full sm:w-44"
                id={id}
                name={column.id}
                onChange={event => {
                    column.setFilterValue(event.target.value || undefined)
                }}
                type="date"
                value={typeof current === 'string' ? current : ''}
            />
        </FilterField>
    )
}

function FilterField({
    children,
    id,
    label,
}: {
    children: ReactNode
    id: string
    label: string
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <Label htmlFor={id}>{label}</Label>
            {children}
        </div>
    )
}

function NumberFilter<T>({
    column,
    label,
}: {
    column: Column<T>
    label: string
}) {
    const id = useId()
    const current = column.getFilterValue()
    const [draft, setDraft] = useState<string>(
        typeof current === 'number' ? String(current) : ''
    )
    const commit = () => {
        const value = draft === '' ? undefined : Number(draft)
        column.setFilterValue(Number.isNaN(value) ? undefined : value)
    }
    return (
        <form
            onSubmit={event => {
                event.preventDefault()
                commit()
            }}>
            <FilterField id={id} label={label}>
                <Input
                    className="w-full sm:w-36"
                    id={id}
                    name={column.id}
                    onBlur={commit}
                    onChange={event => {
                        setDraft(event.target.value)
                    }}
                    type="number"
                    value={draft}
                />
            </FilterField>
        </form>
    )
}

function SelectFilter<T>({
    column,
    label,
    options,
}: {
    column: Column<T>
    label: string
    options: FilterMetaOption[]
}) {
    const id = useId()
    const current = column.getFilterValue()
    return (
        <FilterField id={id} label={label}>
            <Select
                name={column.id}
                onValueChange={value => {
                    column.setFilterValue(
                        options.find(option => String(option.value) === value)
                            ?.value
                    )
                }}
                value={
                    typeof current === 'string' || typeof current === 'number'
                        ? String(current)
                        : ALL
                }>
                <SelectTrigger className="w-full sm:w-44" id={id}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value={ALL}>
                        {t('dashboard.table.all')}
                    </SelectItem>
                    {options.map(option => (
                        <SelectItem
                            key={String(option.value)}
                            value={String(option.value)}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </FilterField>
    )
}

function TextFilter<T>({
    column,
    label,
}: {
    column: Column<T>
    label: string
}) {
    const id = useId()
    const current = column.getFilterValue()
    const [draft, setDraft] = useState<string>(
        typeof current === 'string' ? current : ''
    )
    return (
        <form
            onSubmit={event => {
                event.preventDefault()
                column.setFilterValue(draft === '' ? undefined : draft)
            }}>
            <FilterField id={id} label={label}>
                <div className="relative">
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        className="w-full pl-8 sm:w-56"
                        id={id}
                        name={column.id}
                        onChange={event => {
                            setDraft(event.target.value)
                        }}
                        type="search"
                        value={draft}
                    />
                </div>
            </FilterField>
        </form>
    )
}
