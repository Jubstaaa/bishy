import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('notification template configs', () => {
    const app = useMockedApp()

    it('lists the configs and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/notification-template-configs')
        expect(await screen.findByText('İşlem bildirimleri')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('edits the sound and keeps the localized title', async () => {
        app.mock.state.signedIn = true
        app.open(
            '/notification-template-configs/edit/f3000000-0000-4000-8000-000000000001'
        )
        const sound = await screen.findByLabelText('Ses')
        await userEvent.clear(sound)
        await userEvent.type(sound, 'chime')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByText('Bildirim şablon ayarı detayı')
        ).toBeTruthy()
        expect(app.mock.state.notificationTemplateConfigs[0]?.sound).toBe(
            'chime'
        )
        expect(
            app.mock.state.notificationTemplateConfigs[0]?.localizations[0]
                ?.title
        ).toBe('İşlem bildirimleri')
    })
})
