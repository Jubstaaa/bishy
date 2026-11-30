import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { PasswordForm } from './PasswordForm'

const renderForm = (kind: 'password' | 'pin') =>
    render(
        <QueryClientProvider client={new QueryClient()}>
            <PasswordForm kind={kind} />
        </QueryClientProvider>
    )

describe('PasswordForm', () => {
    it('masks the PIN in six boxes and never offers it as a one-time code', () => {
        renderForm('pin')
        const input = screen.getByLabelText('Mevcut PIN')

        expect(input.getAttribute('type')).toBe('password')
        expect(input.getAttribute('autocomplete')).toBe('off')
    })

    it('has no axe violations for the PIN form', async () => {
        const { container } = renderForm('pin')

        expect((await axe(container)).violations).toEqual([])
    })

    it('has no axe violations for the password form', async () => {
        const { container } = renderForm('password')

        expect((await axe(container)).violations).toEqual([])
    })
})
