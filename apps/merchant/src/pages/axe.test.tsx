import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('accessibility', () => {
    const app = useMockedApp()

    it('has no axe violations on the login page', async () => {
        app.open('/login')
        await screen.findByRole('heading', { name: 'Marka paneline giriş' })
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has no axe violations on the notification list', async () => {
        app.mock.state.signedIn = true
        app.open('/notifications')
        await screen.findByText('Kahve Dünyası kampanyan yayına alındı. (1)')
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has no axe violations on the profile', async () => {
        app.mock.state.signedIn = true
        app.open('/profile')
        await screen.findByText('Pazarlama müdürü')
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has no axe violations on the support page', async () => {
        app.mock.state.signedIn = true
        app.open('/support')
        await screen.findByText('Ayşe Demir')
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has no axe violations on the tax exemption calculator', async () => {
        app.mock.state.signedIn = true
        app.open('/tax-exemption')
        await screen.findByLabelText('Ay sayısı')
        expect((await axe(document.body)).violations).toEqual([])
    })
})
