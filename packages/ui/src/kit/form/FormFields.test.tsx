import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { InputField } from './InputField'
import { PinInputField } from './PinInputField'

interface Values {
    name: string
    pin: string
}

const Form = ({ onSubmit }: { onSubmit: (values: Values) => void }) => {
    const { control, handleSubmit } = useForm<Values>({
        defaultValues: { name: '', pin: '' },
    })

    return (
        <form
            onSubmit={event => {
                void handleSubmit(onSubmit)(event)
            }}>
            <InputField control={control} label="Ad" name="name" />
            <PinInputField
                control={control}
                kind="pin"
                label="PIN"
                length={4}
                name="pin"
            />
            <button type="submit">Kaydet</button>
        </form>
    )
}

describe('react-hook-form fields', () => {
    it('writes every field back to the form state', async () => {
        const onSubmit = vi.fn()
        render(<Form onSubmit={onSubmit} />)
        await userEvent.type(
            screen.getByRole('textbox', { name: 'Ad' }),
            'Ayşe'
        )
        await userEvent.type(screen.getByLabelText('PIN'), '4821')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await waitFor(() => {
            expect(onSubmit.mock.calls[0]?.[0]).toMatchObject({
                name: 'Ayşe',
                pin: '4821',
            })
        })
    })

    it('has no axe violations', async () => {
        const { container } = render(<Form onSubmit={vi.fn()} />)

        expect((await axe(container)).violations).toEqual([])
    })
})

const FailingForm = () => {
    const { control } = useForm<{ name: string }>({
        defaultValues: { name: '' },
        errors: { name: { message: 'Ad zorunludur', type: 'required' } },
    })

    return <InputField control={control} label="Ad" name="name" />
}

describe('field errors', () => {
    it('shows the error message of the form state as the hint and marks the field invalid', () => {
        render(<FailingForm />)

        expect(screen.getByText('Ad zorunludur')).toBeTruthy()
        expect(
            screen
                .getByRole('textbox', { name: 'Ad' })
                .getAttribute('aria-invalid')
        ).toBe('true')
    })
})
