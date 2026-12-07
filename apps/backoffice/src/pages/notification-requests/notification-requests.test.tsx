import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('notification requests', () => {
    const app = useMockedApp()

    it('lists who asked to be notified, without axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/notification-requests')
        expect(await screen.findByText('Ayşe Yılmaz')).toBeTruthy()
        expect(screen.getByText('Altın hesabı')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
