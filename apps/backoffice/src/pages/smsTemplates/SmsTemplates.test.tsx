import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('sms templates', () => {
    const app = useMockedApp()

    it('lists templates and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/sms-templates')
        expect(
            await screen.findByText('Bishy doğrulama kodun: {code}')
        ).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates a template that shows up in the list', async () => {
        app.mock.state.signedIn = true
        app.open('/sms-templates/create')
        await userEvent.type(
            await screen.findByLabelText('İçerik'),
            'Yeni şablon'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Yeni şablon')).toBeTruthy()
        expect(app.mock.state.smsTemplates).toHaveLength(3)
    })

    it('deletes a template after the confirmation', async () => {
        app.mock.state.signedIn = true
        app.open('/sms-templates')
        await userEvent.click(
            await screen.findByText('Hesabına para yatırıldı: {amount}')
        )
        await userEvent.click(
            await screen.findByRole('button', { name: 'Sil' })
        )
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Sil' })
        )

        expect(
            await screen.findByText('Bishy doğrulama kodun: {code}')
        ).toBeTruthy()
        expect(app.mock.state.smsTemplates).toHaveLength(1)
    })
})
