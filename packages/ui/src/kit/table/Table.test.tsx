import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { Table, TableCard } from './Table'

const rows = [
    { id: 'a', name: 'Ayşe', status: 'Aktif' },
    { id: 'b', name: 'Burak', status: 'Askıda' },
]

const renderTable = (props: Partial<Parameters<typeof Table>[0]> = {}) =>
    render(
        <TableCard.Root>
            <TableCard.Header badge="2 kayıt" title="Müşteriler" />
            <Table aria-label="Müşteriler" {...props}>
                <Table.Header>
                    <Table.Head
                        allowsSorting
                        id="name"
                        isRowHeader
                        label="Ad"
                    />
                    <Table.Head id="status" label="Durum" />
                </Table.Header>
                <Table.Body items={rows}>
                    {row => (
                        <Table.Row id={row.id}>
                            <Table.Cell>{row.name}</Table.Cell>
                            <Table.Cell>{row.status}</Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>
        </TableCard.Root>
    )

describe('Table', () => {
    it('renders a grid with its headers and rows', () => {
        renderTable()

        expect(screen.getByRole('grid', { name: 'Müşteriler' })).toBeTruthy()
        expect(screen.getAllByRole('row')).toHaveLength(3)
        expect(screen.getByRole('columnheader', { name: 'Ad' })).toBeTruthy()
    })

    it('reports sorting', async () => {
        const onSortChange = vi.fn()
        renderTable({ onSortChange })
        await userEvent.click(screen.getByRole('columnheader', { name: 'Ad' }))

        expect(onSortChange).toHaveBeenCalledWith({
            column: 'name',
            direction: 'ascending',
        })
    })

    it('selects rows with labelled checkboxes', async () => {
        renderTable({ selectionMode: 'multiple' })
        await userEvent.click(screen.getAllByRole('checkbox')[1]!)

        expect(screen.getAllByRole('row', { selected: true })).toHaveLength(1)
    })

    it('has no axe violations', async () => {
        const { container } = renderTable()

        expect((await axe(container)).violations).toEqual([])
    })

    it('has no axe violations with row selection', async () => {
        const { container } = renderTable({ selectionMode: 'multiple' })

        expect((await axe(container)).violations).toEqual([])
    })
})
