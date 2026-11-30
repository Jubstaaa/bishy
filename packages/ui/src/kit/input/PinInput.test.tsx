import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { PinInput } from './PinInput'

describe('PinInput', () => {
    it('is labelled by its visible label', () => {
        render(<PinInput kind="pin" label="PIN kodu" />)

        expect(screen.getByLabelText('PIN kodu')).toBeTruthy()
    })

    it('masks the PIN and never offers it as a one-time code', () => {
        render(<PinInput kind="pin" label="PIN kodu" value="4821" />)
        const input = screen.getByLabelText('PIN kodu')

        expect(input.getAttribute('type')).toBe('password')
        expect(input.getAttribute('autocomplete')).toBe('off')
        expect(document.body.textContent).not.toContain('4821')
        expect(document.body.textContent).toContain('••••')
    })

    it('shows the SMS code and marks it as a one-time code', () => {
        render(<PinInput kind="sms" label="SMS kodu" value="4821" />)
        const input = screen.getByLabelText('SMS kodu')

        expect(input.getAttribute('autocomplete')).toBe('one-time-code')
        expect(input.getAttribute('type')).toBe('text')
        expect(document.body.textContent).toContain('4821')
    })

    it('reports typed digits and completion', async () => {
        const onChange = vi.fn()
        const onComplete = vi.fn()
        render(
            <PinInput
                kind="sms"
                label="SMS kodu"
                length={4}
                onChange={onChange}
                onComplete={onComplete}
            />
        )
        await userEvent.type(screen.getByLabelText('SMS kodu'), '1234')

        expect(onChange).toHaveBeenLastCalledWith('1234')
        expect(onComplete).toHaveBeenCalledTimes(1)
    })

    it('describes an error through the input', () => {
        render(
            <PinInput hint="PIN hatalı" invalid kind="pin" label="PIN kodu" />
        )
        const input = screen.getByLabelText('PIN kodu')

        expect(input.getAttribute('aria-invalid')).toBe('true')
        expect(
            document.getElementById(
                input.getAttribute('aria-describedby') ?? ''
            )?.textContent
        ).toBe('PIN hatalı')
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <>
                <PinInput kind="pin" label="PIN kodu" />
                <PinInput
                    hint="Kod geçersiz"
                    invalid
                    kind="sms"
                    label="SMS kodu"
                />
                <PinInput disabled kind="sms" label="Kod" />
            </>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
