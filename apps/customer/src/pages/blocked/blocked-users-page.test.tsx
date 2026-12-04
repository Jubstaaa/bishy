import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const BLOCK_ID = 'b3000000-0000-4000-8000-000000000001'
const ACTION_ID = 'b4000000-0000-4000-8000-000000000001'

describe('blocked users', () => {
    const app = useMockedApp()

    function serveBlocks() {
        app.server.use(
            http.get(`${API_URL}/Customer/CustomerBlocks`, () =>
                HttpResponse.json({
                    hasNextPage: false,
                    itemCount: 1,
                    items: [
                        {
                            actions: [{ id: ACTION_ID, name: 'Para isteği' }],
                            id: BLOCK_ID,
                            imageUrl: {},
                            name: 'Can',
                            surname: 'Aksoy',
                        },
                    ],
                    maxPageCount: 1,
                    pageIndex: 1,
                })
            ),
            http.get(`${API_URL}/Customer/CustomerBlocks/:id`, () =>
                HttpResponse.json({
                    blockActionId: ACTION_ID,
                    blockActionTitle: 'Para isteği',
                    id: BLOCK_ID,
                    imageUrl: {},
                    name: 'Can',
                    surname: 'Aksoy',
                })
            )
        )
    }

    it('lists the blocked accounts and has no axe violations', async () => {
        serveBlocks()
        app.mock.state.signedIn = true
        app.open('/blocked')

        expect(await screen.findByText('Can Aksoy')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('unblocks a person with the real id in the path, never literal braces', async () => {
        serveBlocks()
        let requested = ''
        app.server.use(
            http.delete(
                `${API_URL}/Customer/CustomerBlocks/:id`,
                ({ request }) => {
                    requested = new URL(request.url).pathname
                    return HttpResponse.json({})
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/blocked')
        await userEvent.click(
            await screen.findByRole('button', {
                name: 'Can Aksoy Engeli kaldır',
            })
        )
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Engeli kaldır' })
        )

        expect(
            await screen.findByText('Engel başarıyla kaldırıldı')
        ).toBeTruthy()
        expect(requested).toBe(`/Customer/CustomerBlocks/${BLOCK_ID}`)
        expect(requested).not.toMatch(/[{}]/)
    })

    it('unblocks a single action from the detail page', async () => {
        serveBlocks()
        let body: unknown
        app.server.use(
            http.delete(
                `${API_URL}/Customer/CustomerBlocks`,
                async ({ request }) => {
                    body = await request.json()
                    return HttpResponse.json({})
                }
            )
        )
        app.mock.state.signedIn = true
        app.open(`/blocked/${BLOCK_ID}`)
        await userEvent.click(
            await screen.findByRole('button', {
                name: 'Para isteği engelini kaldır',
            })
        )
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Engeli kaldır' })
        )

        expect(
            await screen.findByText('Engel başarıyla kaldırıldı')
        ).toBeTruthy()
        expect(body).toEqual([ACTION_ID])
    })
})
