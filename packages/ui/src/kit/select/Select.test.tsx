import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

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
