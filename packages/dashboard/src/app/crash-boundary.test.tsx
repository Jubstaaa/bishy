import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { CrashBoundary } from './crash-boundary'

describe('CrashBoundary', () => {
    afterEach(() => {
        vi.restoreAllMocks()
        vi.unstubAllGlobals()
    })

    it('replaces a crashed app with a Turkish page that reloads', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined)
        const reload = vi.fn()
        vi.stubGlobal('location', { reload })
        const Broken = () => {
            throw new Error('boom')
        }
        const { container } = render(
            <CrashBoundary>
                <Broken />
            </CrashBoundary>
        )

        expect(await screen.findByText('Bir sorun oluştu')).toBeDefined()
        expect((await axe(container)).violations).toEqual([])
        fireEvent.click(screen.getByRole('button', { name: 'Sayfayı yenile' }))
        expect(reload).toHaveBeenCalledOnce()
    })

    it('renders the app when nothing fails', () => {
        render(
            <CrashBoundary>
                <p>Merhaba</p>
            </CrashBoundary>
        )
        expect(screen.getByText('Merhaba')).toBeDefined()
    })
})
