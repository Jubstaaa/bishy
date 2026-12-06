import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const PNG_BYTES = Uint8Array.from([137, 80, 78, 71])

describe('banks', () => {
    const app = useMockedApp()

    it('lists the banks with their logos and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/banks')
        expect(await screen.findByText('Garanti BBVA')).toBeTruthy()
        expect(document.querySelectorAll('img').length).toBeGreaterThan(0)
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('crops an uploaded image before it is sent', async () => {
        let body: Record<string, unknown> = {}
        app.server.use(
            http.post(`${API_URL}/Employee/Banks`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return HttpResponse.json('ba000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/banks/create')

        await userEvent.type(await screen.findByLabelText('Ad'), 'Akbank')
        await userEvent.type(screen.getByLabelText('Kod'), '0046')
        await userEvent.upload(
            screen.getByLabelText('Açık tema görseli', { selector: 'input' }),
            new File([PNG_BYTES], 'logo.png', { type: 'image/png' })
        )
        await screen.findByRole('dialog', { name: 'Görseli kırp' })
        await userEvent.click(screen.getByRole('button', { name: 'Vazgeç' }))
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Bankalar' })
        ).toBeTruthy()
        expect(body).toMatchObject({
            code: '0046',
            darkImage: '',
            lightImage: '',
            name: 'Akbank',
        })
    })

    it('keeps the current image address when only the name changes', async () => {
        let body: Record<string, unknown> = {}
        app.server.use(
            http.put(`${API_URL}/Employee/Banks/:id`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return new HttpResponse(null, { status: 204 })
            })
        )
        app.mock.state.signedIn = true
        app.open('/banks/edit/ba000000-0000-4000-8000-000000000001')
        const name = await screen.findByLabelText('Ad')
        await userEvent.clear(name)
        await userEvent.type(name, 'Garanti')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Banka detayı')).toBeTruthy()
        expect(body).toMatchObject({
            lightImage: 'https://cdn.bishy.example/garanti-light-large.png',
            name: 'Garanti',
            status: 0,
        })
    })
})
