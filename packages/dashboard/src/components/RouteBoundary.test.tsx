import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { lazyPage } from '../app/lazyPage'
import { RouteBoundary } from './RouteBoundary'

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
})
