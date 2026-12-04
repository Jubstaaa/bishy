import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('stories', () => {
    const app = useMockedApp()

    async function openViewer() {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', {
                name: 'Duyurular hikayelerini aç',
            })
        )
        return screen.findByRole('dialog')
    }

    it('steps through the stories with the buttons and the arrow keys', async () => {
        const dialog = await openViewer()
        expect(dialog.textContent).toContain('Yeni kampanya')

        await userEvent.click(
            screen.getByRole('button', { name: 'Sonraki hikaye' })
        )
        expect(dialog.textContent).toContain('Çarkı çevir')
        expect(
            screen
                .getByRole('link', { name: "BishyÇark'a Git" })
                .getAttribute('href')
        ).toBe('/wheel')

        await userEvent.keyboard('{ArrowLeft}')
        expect(dialog.textContent).toContain('Yeni kampanya')
    })

    it('closes with escape', async () => {
        await openViewer()
        await userEvent.keyboard('{Escape}')

        await waitFor(() => {
            expect(screen.queryByRole('dialog')).toBeNull()
        })
    })
})
