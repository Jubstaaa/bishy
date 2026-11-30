import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('template parameters', () => {
    const app = useMockedApp()

    it('lists the parameters and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/template-parameters')
        expect(await screen.findByText('{name}')).toBeTruthy()
        expect(screen.getAllByText('Tutar')).toHaveLength(2)
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates a parameter with its Turkish name', async () => {
        let body: unknown
        app.server.use(
            http.post(
                `${API_URL}/Employee/TemplateParameters`,
                async ({ request }) => {
                    body = await request.json()
                    return HttpResponse.json(
                        'f2000000-0000-4000-8000-000000000099'
                    )
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/template-parameters/create')

        await userEvent.type(await screen.findByLabelText('Etiket'), '{{date}')
        await userEvent.type(screen.getByLabelText('Ad'), 'Tarih')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Şablon parametreleri' })
        ).toBeTruthy()
        expect(body).toMatchObject({
            fieldType: 0,
            localizations: [{ languageCode: 'tr', name: 'Tarih' }],
            tag: '{date}',
        })
    })
})
