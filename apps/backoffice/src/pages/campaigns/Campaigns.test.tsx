import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const WAIT = { timeout: 5000 }
const FIRST = 'ca000000-0000-4000-8000-000000000001'
const EMPTY_PAGE = {
    hasNextPage: false,
    itemCount: 0,
    items: [],
    maxPageCount: 0,
    pageIndex: 1,
}

describe('communication campaigns', () => {
    const app = useMockedApp()

    beforeEach(() => {
        app.mock.state.signedIn = true
    })

    it('lists campaigns, downloads them and opens the detail', async () => {
        const names: string[] = []
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
            function click(this: HTMLAnchorElement) {
                names.push(this.download)
            }
        )
        app.open('/communication-campaigns')

        const row = await screen.findByRole(
            'row',
            { name: /Yaz kampanyası/ },
            WAIT
        )

        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.click(
            screen.getByRole('button', { name: 'Excel indir' })
        )
        await waitFor(() => {
            expect(names).toEqual(['CommunicationCampaigns.xlsx'])
        })

        await userEvent.click(
            within(row).getByRole('link', { name: /Yaz kampanyası/ })
        )

        await waitFor(() => {
            expect(window.location.pathname).toBe(
                `/communication-campaigns/show/${FIRST}`
            )
        })
    })

    it('shows the general tab with the saved filter and the messages of the campaign', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Sms`, ({ request }) => {
                queries.push(new URL(request.url).searchParams)
                return HttpResponse.json(EMPTY_PAGE)
            })
        )
        app.open(`/communication-campaigns/show/${FIRST}`)

        expect(await screen.findByText('Yaz fırsatı', {}, WAIT)).toBeTruthy()
        expect(screen.getByText('En az bakiye')).toBeTruthy()
        await userEvent.click(screen.getByRole('link', { name: 'Liste' }))

        await waitFor(() => {
            expect(queries.at(-1)?.get('CommunicationCampaignId')).toBe(FIRST)
        })
    })

    it('sends a campaign to the filtered customers after the confirmation', async () => {
        const bodies: unknown[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Cashbacks`, () =>
                HttpResponse.json(EMPTY_PAGE)
            ),
            http.post(
                `${API_URL}/Employee/CommunicationCampaigns`,
                async ({ request }) => {
                    bodies.push(await request.json())
                    return HttpResponse.json(FIRST)
                }
            )
        )
        app.open('/communication-campaigns/create')
        await screen.findByText('musteri0@bishy.example', {}, WAIT)

        await userEvent.type(screen.getByLabelText('Başlık'), 'Merhaba')
        await userEvent.click(screen.getByRole('tab', { name: 'Elle yaz' }))
        await userEvent.type(screen.getByLabelText('İçerik'), 'Yeni fırsat')
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Kampanya gönderilsin mi?',
        })
        expect(
            within(dialog).getByText(/45 müşteriye gönderilecek/u)
        ).toBeTruthy()
        expect(bodies).toHaveLength(0)
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Gönder' })
        )

        await waitFor(() => {
            expect(bodies).toHaveLength(1)
        })
        expect(bodies[0]).toMatchObject({
            channel: 0,
            filter: { isDescending: false },
            sms: { content: 'Yeni fırsat', parameters: [], userType: 0 },
            title: 'Merhaba',
        })
        expect(bodies[0]).not.toHaveProperty('notification')
        expect(await screen.findByText('Yaz fırsatı', {}, WAIT)).toBeTruthy()
    })

    it('asks for the message before sending', async () => {
        app.server.use(
            http.get(`${API_URL}/Employee/Cashbacks`, () =>
                HttpResponse.json(EMPTY_PAGE)
            )
        )
        app.open('/communication-campaigns/create')
        await screen.findByText('musteri0@bishy.example', {}, WAIT)

        await userEvent.type(screen.getByLabelText('Başlık'), 'Merhaba')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
        await userEvent.click(
            await screen.findByRole('button', { name: 'Gönder' })
        )

        expect(
            (await screen.findAllByText('Bu alan zorunlu.')).length
        ).toBeGreaterThan(0)
    })
})
