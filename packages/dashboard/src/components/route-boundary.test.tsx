import { ApiError } from '@bishy/auth'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { lazyPage } from '../app/lazy-page'
import { RouteBoundary } from './route-boundary'

function renderPage(load: Parameters<typeof lazyPage>[0]) {
    const Page = lazyPage(load, 'Page')
    return render(
        <MemoryRouter>
            <RouteBoundary>
                <Page />
            </RouteBoundary>
        </MemoryRouter>
    )
}

describe('RouteBoundary', () => {
    afterEach(() => {
        vi.restoreAllMocks()
        vi.unstubAllGlobals()
    })

    it('shows the spinner while the page chunk loads, then the page', async () => {
        renderPage(() => Promise.resolve({ Page: () => <h1>Hesaplar</h1> }))

        expect(screen.getByRole('status')).toBeDefined()
        expect(
            await screen.findByRole('heading', { name: 'Hesaplar' })
        ).toBeDefined()
    })

    it('offers a retry that reloads the page when the chunk failed to load', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined)
        const reload = vi.fn()
        vi.stubGlobal('location', { reload })
        renderPage(() =>
            Promise.reject(
                new Error('Failed to fetch dynamically imported module')
            )
        )

        fireEvent.click(
            await screen.findByRole('button', { name: 'Tekrar dene' })
        )

        expect(reload).toHaveBeenCalledOnce()
    })

    it('explains a page that failed with a forbidden response, with a way home and no retry', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined)
        const Broken = () => {
            throw new ApiError(403, 'x')
        }
        const { container } = render(
            <MemoryRouter>
                <RouteBoundary>
                    <Broken />
                </RouteBoundary>
            </MemoryRouter>
        )

        expect(await screen.findByText('Yetkin yok')).toBeDefined()
        expect(screen.getByText('Bu işlem için yetkin yok.')).toBeDefined()
        expect(screen.queryByRole('button', { name: 'Tekrar dene' })).toBeNull()
        expect(
            screen.getByRole('link', { name: 'Ana sayfaya dön' })
        ).toBeDefined()
        expect((await axe(container)).violations).toEqual([])
    })

    it('retries a failed render in place', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined)
        let broken = true
        const Flaky = () => {
            if (broken) throw new ApiError(500, 'x')
            return <h1>Hesaplar</h1>
        }
        render(
            <MemoryRouter>
                <RouteBoundary>
                    <Flaky />
                </RouteBoundary>
            </MemoryRouter>
        )

        expect(
            await screen.findByText(/Sunucuda bir sorun oluştu/)
        ).toBeDefined()
        broken = false
        fireEvent.click(screen.getByRole('button', { name: 'Tekrar dene' }))
        expect(
            await screen.findByRole('heading', { name: 'Hesaplar' })
        ).toBeDefined()
    })
})
