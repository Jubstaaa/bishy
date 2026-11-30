import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('accessibility', () => {
    const app = useMockedApp()

    it('has no axe violations on the login page', async () => {
        app.open('/login')
        await screen.findByRole('heading', { name: 'Yönetim paneline giriş' })
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has no axe violations on the customer list', async () => {
        app.mock.state.signedIn = true
        app.open('/customers')
        await screen.findByText('musteri0@bishy.example')
        expect((await axe(document.body)).violations).toEqual([])
    })
})
