import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

import { DateTimeFormField } from './DateTimeFormField'

function Harness({
    onChange,
    start,
}: {
    onChange: (value: unknown) => void
    start?: string
}) {
    const { control, watch } = useForm({
        defaultValues: { startDate: start },
    })
    onChange(watch('startDate'))
    return (
        <DateTimeFormField
            control={control}
            label="Başlangıç"
            name="startDate"
        />
    )
}

describe('DateTimeFormField', () => {
    it('writes the picked Istanbul time as a UTC instant', async () => {
        let value: unknown
        render(
            <Harness
                onChange={next => {
                    value = next
                }}
                start="2026-11-10T21:00:00.000Z"
            />
        )

        await userEvent.click(screen.getByLabelText('Başlangıç'))
        const grid = await screen.findByRole('grid')
        await userEvent.click(
            within(grid)
                .getAllByRole('button')
                .find(button => button.textContent === '15')!
        )

        await waitFor(() => {
            expect(value).toBe('2026-11-14T21:00:00.000Z')
        })
    })

    it('normalises an offset value from the API to UTC', async () => {
        let value: unknown
        render(
            <Harness
                onChange={next => {
                    value = next
                }}
                start="2026-06-01T03:00:00+03:00"
            />
        )

        await waitFor(() => {
            expect(value).toBe('2026-06-01T00:00:00.000Z')
        })
        expect(screen.getByLabelText('Başlangıç: Saat')).toHaveProperty(
            'value',
            '03:00'
        )
    })
})
