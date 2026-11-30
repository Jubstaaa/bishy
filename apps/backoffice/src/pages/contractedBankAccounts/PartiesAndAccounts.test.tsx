import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('contracted accounts, brands and corporates', () => {
    const app = useMockedApp()

    it('lists the contracted bank accounts', async () => {
        app.mock.state.signedIn = true
        app.open('/contracted-bank-accounts')
        expect(
            await screen.findByText('TR330006100519786457841326')
        ).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('lists the brand users and shows the role on the detail page', async () => {
        app.mock.state.signedIn = true
        app.open('/brands')
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.click(await screen.findByText('Merve Kaya'))

        expect(await screen.findByText('Pazarlama müdürü')).toBeTruthy()
        expect(screen.getByText('Marka')).toBeTruthy()
    })

    it('lists the corporate accounts', async () => {
        app.mock.state.signedIn = true
        app.open('/corporates')
        expect(await screen.findByText('Yıldız Market A.Ş.')).toBeTruthy()
        expect(screen.getByText('2000000001')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
