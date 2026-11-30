import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it, vi } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

vi.mock('browser-image-compression', () => ({
    default: Object.assign(
        vi.fn(file => Promise.resolve(file)),
        {
            getDataUrlFromFile: vi.fn(() =>
                Promise.resolve('data:image/png;base64,QUJD')
            ),
        }
    ),
}))

describe('profile photo', () => {
    const app = useMockedApp()

    it('uploads the compressed photo as base64', async () => {
        let body: unknown
        app.server.use(
            http.put(`${API_URL}/Common/Users/Profile`, async ({ request }) => {
                body = await request.json()
                return HttpResponse.json({})
            })
        )
        app.mock.state.signedIn = true
        app.open('/profile')
        await screen.findByText('elif.yilmaz@example.com')
        await userEvent.upload(
            screen.getByLabelText('Fotoğraf seç', { selector: 'input' }),
            new File(['x'], 'me.png', { type: 'image/png' })
        )

        expect(await screen.findByText('Fotoğrafın güncellendi.')).toBeTruthy()
        expect(body).toEqual({ image: 'QUJD' })
    })
})
