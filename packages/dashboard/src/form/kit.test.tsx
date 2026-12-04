import { ApiError } from '@bishy/auth'
import { zodResolver } from '@hookform/resolvers/zod'
import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { z } from 'zod'

import { AgreementCheckboxes } from './agreement-checkboxes'
import { CardNumberField, PinField } from './kit-fields'
import { agreementsSchema, cardNumberSchema, pinSchema } from './kit-schemas'
import { OtpStep } from './otp-step'

const AGREEMENTS = [
    { id: 'kvkk', label: 'KVKK metni' },
    { id: 'wallet', label: 'Cüzdan sözleşmesi' },
]

function Harness({ onSubmit }: { onSubmit: (values: unknown) => void }) {
    const { control, handleSubmit } = useForm({
        defaultValues: { accepted: [] as string[], card: '', pin: '' },
        resolver: zodResolver(
            z.object({
                accepted: agreementsSchema(AGREEMENTS.map(({ id }) => id)),
                card: cardNumberSchema,
                pin: pinSchema,
            })
        ),
    })
    return (
        <form
            onSubmit={event => {
                void handleSubmit(onSubmit)(event)
            }}>
            <PinField control={control} label="PIN" name="pin" />
            <CardNumberField control={control} label="Kart" name="card" />
            <AgreementCheckboxes
                agreements={AGREEMENTS}
                control={control}
                name="accepted"
            />
            <button type="submit">Gönder</button>
        </form>
    )
}

describe('form kit fields', () => {
    it('filters, groups and validates the input', async () => {
        const onSubmit = vi.fn()
        render(<Harness onSubmit={onSubmit} />)
        await userEvent.type(screen.getByLabelText('PIN'), '12ab3456789')
        await userEvent.type(screen.getByLabelText('Kart'), '4111111111111111')
        expect(screen.getByLabelText<HTMLInputElement>('PIN').value).toBe(
            '123456'
        )
        expect(screen.getByLabelText<HTMLInputElement>('Kart').value).toBe(
            '4111 1111 1111 1111'
        )

        await userEvent.click(screen.getByRole('button', { name: 'Gönder' }))
        expect(
            await screen.findByText(/bütün anlaşmaları kabul etmelisin/)
        ).toBeTruthy()
        expect(onSubmit).not.toHaveBeenCalled()

        for (const { label } of AGREEMENTS)
            await userEvent.click(screen.getByRole('checkbox', { name: label }))
        await userEvent.click(screen.getByRole('button', { name: 'Gönder' }))
        await waitFor(() => {
            expect(onSubmit).toHaveBeenCalled()
        })
    })
})

describe('OtpStep', () => {
    beforeEach(() => {
        vi.useFakeTimers({ shouldAdvanceTime: true })
    })
    afterEach(() => {
        vi.useRealTimers()
    })

    it('verifies the code, shows the server message and resends after one minute', async () => {
        const onVerify = vi.fn().mockRejectedValue(
            new ApiError(400, 'Kod hatalı', {
                body: { error: 'Kod hatalı' },
            })
        )
        const onResend = vi.fn().mockResolvedValue(undefined)
        render(<OtpStep onResend={onResend} onVerify={onVerify} />)
        const resend = screen.getByRole<HTMLButtonElement>('button', {
            name: /Tekrar gönder/,
        })
        expect(resend.disabled).toBe(true)

        await userEvent.type(screen.getByLabelText('Doğrulama kodu'), '123456')
        await userEvent.click(screen.getByRole('button', { name: 'Doğrula' }))
        expect(await screen.findByText('Kod hatalı')).toBeTruthy()
        expect(onVerify).toHaveBeenCalledWith('123456')

        await act(async () => {
            await vi.advanceTimersByTimeAsync(60_000)
        })
        const enabled = screen.getByRole<HTMLButtonElement>('button', {
            name: 'Tekrar gönder',
        })
        expect(enabled.disabled).toBe(false)
        await userEvent.click(enabled)
        expect(onResend).toHaveBeenCalledTimes(1)
        expect(
            screen.getByRole<HTMLButtonElement>('button', {
                name: /Tekrar gönder/,
            }).disabled
        ).toBe(true)
    })
})
