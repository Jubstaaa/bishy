import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('feedback templates', () => {
    const app = useMockedApp()

    it('lists templates and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/feedback-templates')
        expect(await screen.findByText('Genel görüş')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows the localized texts of a template', async () => {
        app.mock.state.signedIn = true
        app.open('/feedback-templates')
        await userEvent.click(await screen.findByText('Genel görüş'))

        expect(await screen.findByText('Türkçe: Hazır yanıt')).toBeTruthy()
        expect(
            screen.getByText('Geri bildirimin için teşekkürler.')
        ).toBeTruthy()
    })
})
