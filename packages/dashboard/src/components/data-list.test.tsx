import {
    type ColumnDef,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DataList } from './data-list'

interface Row {
    id: string
    name: string
}

const columns: ColumnDef<Row>[] = [
    {
        accessorKey: 'name',
        header: 'Ad',
        meta: { filter: { kind: 'text', label: 'Ad filtresi' } },
    },
    {
        id: 'from',
        meta: { filter: { kind: 'date', label: 'Başlangıç' } },
    },
]

function Harness({
    data,
    isError = false,
    isLoading = false,
}: {
    data: Row[]
    isError?: boolean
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
        <DataList
            isError={isError}
            isLoading={isLoading}
            label="Kişiler"
            onRetry={() => undefined}
            renderItem={({ name }) => <span>{name}</span>}
            table={table}
            total={data.length}
        />
    )
}

describe('DataList', () => {
    it('renders one list item per row with the filters above', () => {
        render(<Harness data={[{ id: '1', name: 'Ada' }]} />)

        expect(screen.getByRole('list', { name: 'Kişiler' })).toBeTruthy()
        expect(screen.getByText('Ada')).toBeTruthy()
        expect(screen.getByLabelText('Başlangıç')).toBeTruthy()
    })

    it('shows skeletons while loading', () => {
        render(<Harness data={[]} isLoading />)

        expect(document.querySelector('[aria-busy="true"]')).toBeTruthy()
        expect(screen.queryByRole('list', { name: 'Kişiler' })).toBeNull()
    })

    it('says so when there is nothing or the request failed', () => {
        const { rerender } = render(<Harness data={[]} />)
        expect(screen.getByRole('status')).toBeTruthy()

        rerender(<Harness data={[]} isError />)
        expect(screen.getByRole('alert')).toBeTruthy()
    })
})
