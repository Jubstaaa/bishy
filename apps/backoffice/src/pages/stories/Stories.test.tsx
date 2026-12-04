import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const STORY_ID = '57000000-0000-4000-8000-000000000011'
const CATEGORY_ID = '57000000-0000-4000-8000-000000000001'
const CHANGELOG_ID = '57000000-0000-4000-8000-000000000021'

describe('stories', () => {
    const app = useMockedApp()

    it('lists, shows and edits a story without axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/stories')
        expect(await screen.findByText('Yaz fırsatları başladı')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows the localized description and file', async () => {
        app.mock.state.signedIn = true
        app.open(`/stories/show/${STORY_ID}`)
        expect(await screen.findByText('Türkçe: Açıklama')).toBeTruthy()
        expect(document.querySelectorAll('img').length).toBeGreaterThan(0)
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('sends an uploaded video as base64 with the video file type', async () => {
        let body: Record<string, unknown> = {}
        app.server.use(
            http.post(`${API_URL}/Employee/Stories`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return HttpResponse.json('57000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/stories/create')

        await userEvent.click(
            await screen.findByRole('combobox', { name: 'Kategori' })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'Kampanyalar' })
        )
        await userEvent.type(screen.getByLabelText('İçerik'), 'https://x.y')
        await userEvent.type(screen.getByLabelText('Açıklama'), 'Yeni hikaye')
        await userEvent.upload(
            screen.getByLabelText('Görsel veya video'),
            new File([Uint8Array.from([0, 0, 0, 24])], 'a.mp4', {
                type: 'video/mp4',
            })
        )
        await userEvent.click(
            screen.getByLabelText('Başlangıç', { selector: 'button' })
        )
        await userEvent.click(
            (await screen.findAllByRole('button')).find(
                button => button.textContent === '10'
            )!
        )
        await userEvent.keyboard('{Escape}')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await waitFor(() => {
            expect(body).toHaveProperty('storyCategoryId', CATEGORY_ID)
        })
        expect(body.localizations).toMatchObject([
            { description: 'Yeni hikaye', file: 'AAAAGA==', fileType: 1 },
        ])
    })

    it.each([
        ['/story-categories', 'Kampanyalar'],
        [`/story-categories/edit/${CATEGORY_ID}`, 'Koyu tema görseli'],
        ['/changelog-stories', 'Sürüm 2.4'],
        [
            `/changelog-stories/show/${CHANGELOG_ID}`,
            'Türkçe: Görsel veya video',
        ],
        [`/changelog-stories/edit/${CHANGELOG_ID}`, 'Görsel veya video'],
    ])('has no axe violations on %s', async (path, text) => {
        app.mock.state.signedIn = true
        app.open(path)
        expect((await screen.findAllByText(text)).length).toBeGreaterThan(0)
        expect((await axe(document.body)).violations).toEqual([])
    })
})
