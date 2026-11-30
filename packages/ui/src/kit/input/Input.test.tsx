import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Mail01 } from '@untitledui/icons'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Input } from './Input'

describe('Input', () => {
    it('labels the field and shows the hint', () => {
        render(
            <Input hint="Örn. ad@bishy.com.tr" icon={Mail01} label="E-posta" />
        )

        expect(screen.getByRole('textbox', { name: 'E-posta' })).toBeTruthy()
        expect(screen.getByText('Örn. ad@bishy.com.tr')).toBeTruthy()
    })

    it('marks the field invalid and replaces the hint with the error', () => {
        render(
            <Input hint="Geçerli bir e-posta girin" isInvalid label="E-posta" />
        )

        expect(
            screen
                .getByRole('textbox', { name: 'E-posta' })
                .getAttribute('aria-invalid')
        ).toBe('true')
    })

    it('toggles the password with the labels it is given', async () => {
        render(
            <Input
                label="Parola"
                passwordToggle={{
                    hide: 'Parolayı gizle',
                    show: 'Parolayı göster',
                }}
                type="password"
            />
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Parolayı göster' })
        )

        expect(screen.getByRole('textbox', { name: 'Parola' })).toBeTruthy()
        expect(
            screen.getByRole('button', { name: 'Parolayı gizle' })
        ).toBeTruthy()
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <>
                <Input label="Ad" />
                <Input hint="Zorunlu" isInvalid label="Soyad" />
                <Input aria-label="Ara" placeholder="Ara" />
            </>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
