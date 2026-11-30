import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

import { DateTimeFormField } from './DateTimeFormField'

function Harness({
    onSubmit,
    start,
}: {
    onSubmit: (values: unknown) => void
    start: string
}) {
    const { control, handleSubmit } = useForm({
        defaultValues: { startDate: start },
    })
    return (
        <form
            onSubmit={event => {
                void handleSubmit(onSubmit)(event)
            }}>
            <DateTimeFormField
                control={control}
                label="Başlangıç"
                name="startDate"
            />
            <button type="submit">Kaydet</button>
        </form>
    )
}

async function submitted(start: string, pick?: () => Promise<void>) {
    const values: unknown[] = []
    render(
        <Harness
            onSubmit={next => {
                values.push(next)
            }}
            start={start}
        />
    )
    if (pick) await pick()
    await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
    await waitFor(() => {
        expect(values).toHaveLength(1)
    })
    return values[0]
}

describe('DateTimeFormField', () => {
    it('writes the picked Istanbul time as a UTC instant', async () => {
        const values = await submitted('2026-11-10T21:00:00.000Z', async () => {
            await userEvent.click(screen.getByLabelText('Başlangıç'))
            const grid = await screen.findByRole('grid')
            await userEvent.click(
                within(grid)
                    .getAllByRole('button')
                    .find(button => button.textContent === '15')!
            )
        })

        expect(values).toEqual({ startDate: '2026-11-14T21:00:00.000Z' })
    })

    it('normalises an offset value from the API to UTC', async () => {
        const values = await submitted('2026-06-01T03:00:00+03:00')

        expect(values).toEqual({ startDate: '2026-06-01T00:00:00.000Z' })
        expect(screen.getByLabelText('Başlangıç: Saat')).toHaveProperty(
            'value',
            '03:00'
        )
    })
})
