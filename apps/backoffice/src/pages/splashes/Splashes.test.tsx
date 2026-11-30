import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('splashes', () => {
    const app = useMockedApp()

    it('lists the splash screens and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/splashes')
        expect(await screen.findByText('Yaz açılış ekranı')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has an accessible create form', async () => {
        app.mock.state.signedIn = true
        app.open('/splashes/create')
        expect(await screen.findByLabelText('Ad')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('sends the picked Istanbul time as a UTC instant', async () => {
        let body: Record<string, unknown> = {}
        app.server.use(
            http.post(`${API_URL}/Employee/Splashes`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return HttpResponse.json('a5000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/splashes/create')

        await userEvent.type(await screen.findByLabelText('Ad'), 'Bayram')
        await userEvent.upload(
            screen.getByLabelText('Görsel'),
            new File([Uint8Array.from([137, 80])], 'a.png', {
                type: 'image/png',
            })
        )
        await pickDay('Başlangıç', 15)
        await pickDay('Bitiş', 20)
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await waitFor(() => {
            expect(body).toHaveProperty('name', 'Bayram')
        })
        expect(body.startDate).toMatch(/^\d{4}-\d{2}-14T21:00:00\.000Z$/u)
        expect(body.endDate).toMatch(/^\d{4}-\d{2}-19T21:00:00\.000Z$/u)
    })
})

async function pickDay(label: string, day: number) {
    await userEvent.click(screen.getByLabelText(label))
    const grid = await screen.findByRole('grid')
    await userEvent.click(
        within(grid)
            .getAllByRole('button')
            .find(button => button.textContent === String(day))!
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => {
        expect(screen.queryByRole('grid')).toBeNull()
    })
}
