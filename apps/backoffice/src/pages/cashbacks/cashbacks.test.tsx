import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('cashbacks', () => {
    const app = useMockedApp()

    it('lists the cashbacks with their discount and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/cashbacks')
        expect(await screen.findByText('Kahve Dünyası %10')).toBeTruthy()
        expect(screen.getByText('%10')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows a cashback with its usage limit type', async () => {
        app.mock.state.signedIn = true
        app.open('/cashbacks/show/cb000000-0000-4000-8000-000000000001')
        expect(await screen.findByText('Kişi başı')).toBeTruthy()
        expect(screen.getByText('₺50,00')).toBeTruthy()
    })

    it('has an accessible create form with the create-only fields', async () => {
        app.mock.state.signedIn = true
        app.open('/cashbacks/create')
        expect(await screen.findByLabelText('İndirim türü')).toBeTruthy()
        expect(screen.getByLabelText('Kurum')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('previews the saved thumbnails when editing', async () => {
        app.mock.state.signedIn = true
        app.open('/cashbacks/edit/cb000000-0000-4000-8000-000000000001')
        await screen.findByDisplayValue('Kahve Dünyası %10')
        const sources = document
            .querySelectorAll('img')
            .values()
            .map(image => image.getAttribute('src'))
            .toArray()
        expect(sources).toEqual(
            expect.arrayContaining([
                expect.stringContaining('kahve-cashback-light'),
                expect.stringContaining('kahve-cashback-dark'),
            ])
        )
    })
})
