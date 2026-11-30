import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { ComboBox } from './Combobox'
import { Select } from './Select'

const cities = [
    { id: 'ankara', label: 'Ankara' },
    { id: 'istanbul', label: 'İstanbul' },
    { id: 'izmir', label: 'İzmir' },
]

describe('Select', () => {
    it('shows the placeholder it is given and selects an option', async () => {
        const onChange = vi.fn()
        render(
            <Select
                items={cities}
                label="Şehir"
                onChange={onChange}
                placeholder="Seçin">
                {item => <Select.Item {...item} />}
            </Select>
        )
        await userEvent.click(screen.getByRole('button', { name: /Şehir/ }))
        await userEvent.click(screen.getByRole('option', { name: 'İzmir' }))

        expect(onChange).toHaveBeenCalledWith('izmir')
    })

    it('has no axe violations when closed', async () => {
        const { container } = render(
            <Select items={cities} label="Şehir" placeholder="Seçin">
                {item => <Select.Item {...item} />}
            </Select>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})

describe('ComboBox', () => {
    it('filters the options while typing', async () => {
        render(
            <ComboBox items={cities} label="Şehir" placeholder="Şehir ara">
                {item => <Select.Item {...item} />}
            </ComboBox>
        )
        await userEvent.type(screen.getByRole('combobox'), 'an')

        expect(screen.getByRole('option', { name: 'Ankara' })).toBeTruthy()
        expect(screen.queryByRole('option', { name: 'İzmir' })).toBeNull()
    })
})
