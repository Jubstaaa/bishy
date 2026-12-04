import {
    type ColumnDef,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DataTableFilters } from './data-table-filters'
import { numberRangeColumns } from './filter-only-columns'

const columns: ColumnDef<{ id: string }>[] = numberRangeColumns({
    from: 'En az bakiye',
    ids: { from: 'min', to: 'max' },
    to: 'En çok bakiye',
})

function Harness({ collapsed }: { collapsed: boolean }) {
    // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns functions the React compiler cannot memoize; the harness only renders it
    const table = useReactTable({
        columns,
        data: [],
        getCoreRowModel: getCoreRowModel(),
        manualFiltering: true,
    })
    return (
        <>
            <DataTableFilters collapsed={collapsed} table={table} />
            <output>{JSON.stringify(table.getState().columnFilters)}</output>
        </>
    )
}

describe('DataTableFilters', () => {
    it('applies a number range as numbers when the field is left', () => {
        render(<Harness collapsed={false} />)

        const min = screen.getByLabelText('En az bakiye')
        fireEvent.change(min, { target: { value: '25.5' } })
        fireEvent.blur(min)

        expect(screen.getByRole('status').textContent).toBe(
            '[{"id":"min","value":25.5}]'
        )
    })

    it('opens a collapsed panel on demand and keeps what was typed', () => {
        render(<Harness collapsed />)
        const toggle = screen.getByRole('button', { name: 'Filtreler' })

        expect(toggle.getAttribute('aria-expanded')).toBe('false')
        expect(screen.queryByRole('group', { name: 'Filtreler' })).toBeNull()

        fireEvent.click(toggle)
        fireEvent.change(screen.getByLabelText('En çok bakiye'), {
            target: { value: '9' },
        })
        fireEvent.click(toggle)
        fireEvent.click(toggle)

        expect(
            screen.getByLabelText<HTMLInputElement>('En çok bakiye').value
        ).toBe('9')
    })
})
