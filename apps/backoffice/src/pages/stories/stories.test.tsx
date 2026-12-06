import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const STORY_ID = '57000000-0000-4000-8000-000000000001'

describe('stories', () => {
    const app = useMockedApp()

    it.each([
        ['/stories', 'https://bishy.com.tr/cashback'],
        ['/story-categories', 'Kampanyalar'],
        ['/changelog-stories', 'Sürüm 3.4 yenilikleri'],
    ])('lists %s without axe violations', async (path, text) => {
        app.mock.state.signedIn = true
        app.open(path)
        expect(await screen.findByText(text)).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has an accessible create form that offers an image or a video', async () => {
        app.mock.state.signedIn = true
        app.open('/stories/create')
        expect(await screen.findByRole('radio', { name: 'Video' })).toBeTruthy()
        expect(screen.getByRole('radio', { name: 'Görsel' })).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('replaces the saved video and keeps the category when editing', async () => {
        let body: {
            localizations?: { file?: string; fileType?: number }[]
            storyCategoryId?: string
        } = {}
        app.server.use(
            http.put(`${API_URL}/Employee/Stories/:id`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return new HttpResponse(null, { status: 204 })
            })
        )
        app.mock.state.signedIn = true
        app.open(`/stories/edit/${STORY_ID}`)
        await screen.findByRole('button', { name: 'Videoyu değiştir' })
        await userEvent.upload(
            screen.getByLabelText('Görsel veya video', { selector: 'input' }),
            new File(['clip'], 'story.mp4', { type: 'video/mp4' })
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await expect
            .poll(() => body.localizations?.[0])
            .toEqual(
                expect.objectContaining({ file: btoa('clip'), fileType: 1 })
            )
        expect(body.storyCategoryId).toBe(
            '5c000000-0000-4000-8000-000000000001'
        )
    })
})
