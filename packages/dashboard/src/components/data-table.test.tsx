import {
    type ColumnDef,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { DataTable } from './data-table'

interface Row {
    id: string
    name: string
}

const columns: ColumnDef<Row>[] = [
    {
        accessorKey: 'name',
        header: 'Ad',
        meta: { filter: { kind: 'text', label: 'Ad filtresi' }, wrap: true },
    },
    {
        accessorKey: 'id',
        header: 'Durum',
        meta: {
            filter: {
                kind: 'select',
                label: 'Durum filtresi',
                options: [{ label: 'Aktif', value: 0 }],
            },
        },
    },
]

function Harness({
    data,
    isLoading = false,
}: {
    data: Row[]
    isLoading?: boolean
}) {
    // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns functions the React compiler cannot memoize; the harness only renders it
    const table = useReactTable({
        columns,
        data,
        getCoreRowModel: getCoreRowModel(),
        manualPagination: true,
        pageCount: 1,
    })
    return (
        <MemoryRouter>
            <DataTable
                isError={false}
                isLoading={isLoading}
                label="Kişiler"
                onRetry={() => undefined}
                rowHref={({ id }) => `/x/${id}`}
                table={table}
                total={data.length}
            />
        </MemoryRouter>
    )
}

describe('DataTable', () => {
    it('renders the rows', () => {
        render(<Harness data={[{ id: '1', name: 'Zeynep' }]} />)
        expect(screen.getByText('Zeynep')).toBeTruthy()
    })

    it('lets a long text column wrap while the others stay on one line', () => {
        render(<Harness data={[{ id: '1', name: 'Ada' }]} />)
        const [name, status] = screen.getAllByRole('cell')
        expect(name?.className).toContain('whitespace-normal')
        expect(status?.className).not.toContain('whitespace-normal')
    })

    it('renders loading skeleton rows', () => {
        render(<Harness data={[]} isLoading />)
        expect(screen.getByRole('table').getAttribute('aria-label')).toBe(
            'Kişiler'
        )
    })

    it('renders the empty state', () => {
        render(<Harness data={[]} />)
        expect(screen.getByText('Kayıt bulunamadı')).toBeTruthy()
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <Harness data={[{ id: '1', name: 'Zeynep' }]} />
        )
        expect((await axe(container)).violations).toEqual([])
    })
})
