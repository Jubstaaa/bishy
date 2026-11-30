import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider } from 'react-aria-components'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { DatePickerField } from './DatePickerField'
import { InputField } from './InputField'
import { PinInputField } from './PinInputField'
import { SelectField } from './SelectField'
import { TextAreaField } from './TextAreaField'
import { ToggleField } from './ToggleField'

interface Values {
    address: string
    birthDate: string
    city: string
    name: string
    notify: boolean
    pin: string
}

const cities = [
    { id: 'ankara', label: 'Ankara' },
    { id: 'izmir', label: 'İzmir' },
]

const Form = ({ onSubmit }: { onSubmit: (values: Values) => void }) => {
    const { control, handleSubmit } = useForm<Values>({
        defaultValues: {
            address: '',
            birthDate: '',
            city: '',
            name: '',
            notify: false,
            pin: '',
        },
    })

    return (
        <I18nProvider locale="tr-TR">
            <form
                onSubmit={event => {
                    void handleSubmit(onSubmit)(event)
                }}>
                <InputField control={control} label="Ad" name="name" />
                <TextAreaField control={control} label="Adres" name="address" />
                <SelectField
                    control={control}
                    items={cities}
                    label="Şehir"
                    name="city"
                    placeholder="Seçin"
                />
                <DatePickerField
                    aria-label="Doğum tarihi"
                    control={control}
                    name="birthDate"
                    placeholder="Tarih seçin"
                />
                <ToggleField
                    control={control}
                    label="Bildirimler"
                    name="notify"
                />
                <PinInputField
                    control={control}
                    kind="pin"
                    label="PIN"
                    length={4}
                    name="pin"
                />
                <button type="submit">Kaydet</button>
            </form>
        </I18nProvider>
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
        await userEvent.type(
            screen.getByRole('textbox', { name: 'Adres' }),
            'Çankaya'
        )
        await userEvent.click(screen.getByRole('button', { name: /Şehir/ }))
        await userEvent.click(screen.getByRole('option', { name: 'İzmir' }))
        await userEvent.click(
            screen.getByRole('switch', { name: 'Bildirimler' })
        )
        await userEvent.type(screen.getByLabelText('PIN'), '4821')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await waitFor(() => {
            expect(onSubmit.mock.calls[0]?.[0]).toMatchObject({
                address: 'Çankaya',
                city: 'izmir',
                name: 'Ayşe',
                notify: true,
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
