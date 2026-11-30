import type { Column, Table } from '@tanstack/react-table'

import { Button, DatePicker, Input, Select } from '@bishy/ui/kit'
import { parseDate } from '@internationalized/date'
import { ChevronDown, XClose } from '@untitledui/icons'
import { useId, useState } from 'react'
import { I18nProvider } from 'react-aria-components'

import type { FilterMetaOption } from './tableMeta'

import { t } from '../copy'

const ALL = '__all'
const LOCALE = 'tr-TR'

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
        <I18nProvider locale={LOCALE}>
            <div className="flex w-full flex-col gap-3 sm:w-auto">
                {collapsed ? (
                    <Button
                        aria-controls={panelId}
                        aria-expanded={open}
                        className="self-start"
                        color="secondary"
                        iconTrailing={ChevronDown}
                        onClick={() => {
                            setOpen(current => !current)
                        }}>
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
                        color="tertiary"
                        iconLeading={XClose}
                        isDisabled={table.getState().columnFilters.length === 0}
                        onClick={() => {
                            table.resetColumnFilters()
                            setResetKey(key => key + 1)
                        }}>
                        {t('dashboard.table.clearFilters')}
                    </Button>
                </div>
            </div>
        </I18nProvider>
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
    const current = column.getFilterValue()
    return (
        <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-ui-secondary">
                {label}
            </span>
            <DatePicker
                aria-label={label}
                name={column.id}
                onChange={value => {
                    column.setFilterValue(value?.toString())
                }}
                placeholder={t('dashboard.kit.datePlaceholder')}
                value={typeof current === 'string' ? parseDate(current) : null}
            />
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
            <Input
                inputMode="numeric"
                label={label}
                name={column.id}
                onBlur={commit}
                onChange={setDraft}
                size="sm"
                value={draft}
                wrapperClassName="w-full sm:w-36"
            />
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
    const current = column.getFilterValue()
    const items = [
        { id: ALL, label: t('dashboard.table.all') },
        ...options.map(option => ({
            id: String(option.value),
            label: option.label,
        })),
    ]
    return (
        <Select
            className="w-full sm:w-44"
            items={items}
            label={label}
            name={column.id}
            onChange={key => {
                column.setFilterValue(
                    options.find(option => String(option.value) === key)?.value
                )
            }}
            size="sm"
            value={
                typeof current === 'string' || typeof current === 'number'
                    ? String(current)
                    : ALL
            }>
            {item => <Select.Item {...item} />}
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
    return (
        <form
            onSubmit={event => {
                event.preventDefault()
                column.setFilterValue(draft === '' ? undefined : draft)
            }}>
            <Input
                label={label}
                name={column.id}
                onChange={setDraft}
                size="sm"
                type="search"
                value={draft}
                wrapperClassName="w-full sm:w-56"
            />
        </form>
    )
}
