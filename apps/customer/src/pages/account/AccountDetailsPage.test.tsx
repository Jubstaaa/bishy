import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('account details', () => {
    const app = useMockedApp()

    it('lists the account details and fees', async () => {
        app.mock.state.signedIn = true
        app.open('/account/details')

        expect(await screen.findByText(/Hesap işletim ücreti/u)).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
