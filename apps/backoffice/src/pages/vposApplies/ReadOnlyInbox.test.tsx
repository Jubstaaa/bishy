import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('read-only inboxes', () => {
    const app = useMockedApp()

    it('shows a VPOS application with its details and no edit action', async () => {
        app.mock.state.signedIn = true
        app.open('/vpos-applies')
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.click(await screen.findByText('Kahve Dünyası Ltd.'))

        expect(await screen.findByText('1234567890')).toBeTruthy()
        expect(screen.queryByRole('link', { name: 'Düzenle' })).toBeNull()
        expect(screen.queryByRole('button', { name: 'Sil' })).toBeNull()
    })

    it('shows a contact message', async () => {
        app.mock.state.signedIn = true
        app.open('/contacts')
        await userEvent.click(await screen.findByText('Burak Şahin'))

        expect(
            await screen.findByText('Kurumsal hesap açmak istiyoruz.')
        ).toBeTruthy()
    })
})
