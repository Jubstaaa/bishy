import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('unsaved changes', () => {
    const app = useMockedApp()

    async function leaveEditedForm() {
        app.mock.state.signedIn = true
        app.open('/products/create')
        await userEvent.type(await screen.findByLabelText('Kod'), 'GIFT-100')
        await userEvent.click(
            screen.getAllByRole('link', { name: 'Ürünler' })[0]!
        )
        return screen.findByRole('alertdialog', {
            name: 'Kaydedilmemiş değişiklikler var',
        })
    }

    it('asks in the app before leaving a form with changes', async () => {
        const dialog = await leaveEditedForm()
        expect((await axe(dialog)).violations).toEqual([])
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Vazgeç' })
        )

        expect(screen.queryByRole('alertdialog')).toBeNull()
        expect(screen.getByLabelText<HTMLInputElement>('Kod').value).toBe(
            'GIFT-100'
        )
    })

    it('leaves the form when the user confirms', async () => {
        const dialog = await leaveEditedForm()
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Ayrıl' })
        )

        await expect.poll(() => window.location.pathname).toBe('/products')
        await expect.poll(() => screen.queryByRole('alertdialog')).toBeNull()
    })
})
