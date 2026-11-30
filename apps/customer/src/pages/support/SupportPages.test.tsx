import { ANSWERED_FEEDBACK_ID } from '@bishy/mocks'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('support', () => {
    const app = useMockedApp()

    function open(path: string) {
        app.mock.state.signedIn = true
        app.open(path)
    }

    it('lists the contact channels and the active feedback count', async () => {
        open('/support')

        await screen.findByRole('heading', { name: 'Destek merkezi' })
        expect(
            screen
                .getByRole('link', { name: /444 27 49/u })
                .getAttribute('href')
        ).toBe('tel:+904442749')
        expect(
            screen
                .getByRole('link', { name: /destek@bishy.com.tr/u })
                .getAttribute('href')
        ).toBe('mailto:destek@bishy.com.tr')
        await screen.findByText('1 aktif geri bildirimin var')
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates a call request after a confirmation and reports an active one', async () => {
        open('/support')
        const trigger = await screen.findByRole('button', {
            name: 'Aranma talebi oluştur',
        })

        await userEvent.click(trigger)
        await userEvent.click(
            within(await screen.findByRole('alertdialog')).getByRole('button', {
                name: 'Aranma talebi oluştur',
            })
        )
        await screen.findByText('Aranma talebi başarıyla alındı')
        expect(app.mock.state.callRequested).toBe(true)

        await userEvent.click(trigger)
        await userEvent.click(
            within(await screen.findByRole('alertdialog')).getByRole('button', {
                name: 'Aranma talebi oluştur',
            })
        )
        await screen.findByText('Aktif bir aranma talebin var.')
    })

    it('sends a feedback with the chosen template and shows it in the history', async () => {
        open('/support/feedback/new')
        await screen.findByRole('heading', { name: 'Geri bildirim oluştur' })

        await userEvent.click(
            await screen.findByRole('button', { name: 'Gönder' })
        )
        await screen.findByText('Geri bildirim konusu seçilmelidir!')

        await userEvent.click(
            screen.getByRole('radio', { name: /Transfer sorunu/u })
        )
        await userEvent.click(screen.getByRole('button', { name: 'Gönder' }))

        await screen.findByRole('heading', {
            name: 'Geçmiş geri bildirimlerim',
        })
        await waitFor(() => {
            expect(app.mock.state.customerFeedbacks).toHaveLength(3)
        })
        expect((await screen.findAllByText('Transfer sorunu')).length).toBe(2)
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('opens a feedback from the history and shows its response', async () => {
        open('/support/feedback')
        await userEvent.click(
            await screen.findByRole('link', { name: /Genel görüş/u })
        )

        await screen.findByText('Geri bildirimin için teşekkürler.')
        expect(app.mock.state.customerFeedbacks[0]?.id).toBe(
            ANSWERED_FEEDBACK_ID
        )
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows that a feedback has no answer yet', async () => {
        open('/support/feedback/f2000000-0000-4000-8000-000000000002')

        await screen.findByText('Henüz bir cevap yok.')
    })
})
