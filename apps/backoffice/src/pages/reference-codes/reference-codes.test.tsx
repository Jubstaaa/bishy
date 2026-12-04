import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('reference codes', () => {
    const app = useMockedApp()

    it('creates a code and shows it in the list', async () => {
        let body: unknown
        app.server.use(
            http.post(
                `${API_URL}/Employee/ReferenceCodes`,
                async ({ request }) => {
                    body = await request.json()
                    return HttpResponse.json(
                        'f0000000-0000-4000-8000-000000000099'
                    )
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/reference-codes/create')

        await userEvent.type(await screen.findByLabelText('Kod'), 'YENI25')
        await userEvent.type(
            screen.getByLabelText('Kullanıcı kimliği'),
            'd0000000-0000-4000-8000-000000000001'
        )
        await userEvent.type(screen.getByLabelText('Davet eden tutarı'), '50')
        await userEvent.type(screen.getByLabelText('Davet edilen tutarı'), '25')
        await userEvent.click(
            screen.getByRole('combobox', { name: /Para birimi/ })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'Türk Lirası' })
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Referans kodları' })
        ).toBeTruthy()
        expect(body).toMatchObject({
            code: 'YENI25',
            referredAmount: 25,
            referrerAmount: 50,
            userType: 0,
        })
    })

    it('deletes a code after the confirmation', async () => {
        app.mock.state.signedIn = true
        app.open('/reference-codes')
        await userEvent.click(await screen.findByText('ARKADAS50'))
        await userEvent.click(
            await screen.findByRole('button', { name: 'Sil' })
        )
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Kaydı silmek istiyor musun?',
        })
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Sil' })
        )

        expect(await screen.findByText('HOSGELDIN')).toBeTruthy()
        await waitFor(() => {
            expect(screen.queryByText('ARKADAS50')).toBeNull()
        })
        expect(app.mock.state.referenceCodes).toHaveLength(2)
    })
})
