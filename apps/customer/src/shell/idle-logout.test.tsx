import type * as Dashboard from '@bishy/dashboard'

import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { useMockedApp } from '@/testing'

vi.mock('@bishy/dashboard', async importOriginal => ({
    ...(await importOriginal<typeof Dashboard>()),
    IdleLogout: () => <div data-testid="idle-logout" />,
}))

describe('idle logout in the customer app', () => {
    const app = useMockedApp()

    it('runs inside the signed-in area', async () => {
        app.mock.state.signedIn = true
        app.open('/')

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(screen.getByTestId('idle-logout')).toBeTruthy()
    })

    it('does not run on the sign-in page', async () => {
        app.open('/login')

        expect(await screen.findByRole('heading')).toBeTruthy()
        expect(screen.queryByTestId('idle-logout')).toBeNull()
    })
})
