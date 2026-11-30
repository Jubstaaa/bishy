import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('transaction detail', () => {
    const app = useMockedApp()

    it('opens from the list and shows the detail and the receipt', async () => {
        app.mock.state.signedIn = true
        app.open('/transactions')
        const salaries = await screen.findAllByRole('link', { name: /Maaş/u })
        await userEvent.click(salaries.at(0) ?? document.body)

        expect(
            await screen.findByRole('heading', { name: 'Maaş' })
        ).toBeTruthy()
        expect(window.location.pathname).toMatch(/^\/transactions\/d1/u)
        expect(await screen.findByText('İşlem makbuzu')).toBeTruthy()
        expect(screen.getByText('TX1001')).toBeTruthy()
        expect(screen.getByText(/Elif Yılmaz · BSH-4821-7730/u)).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('prints the receipt', async () => {
        const print = vi.fn()
        window.print = print
        app.mock.state.signedIn = true
        app.open('/transactions/d1000000-0000-4000-8000-000000000001')
        await userEvent.click(
            await screen.findByRole('button', {
                name: 'Makbuzu yazdır veya PDF kaydet',
            })
        )

        expect(print).toHaveBeenCalledOnce()
    })

    it('says so when the transaction does not exist', async () => {
        app.mock.state.signedIn = true
        app.open('/transactions/d1000000-0000-4000-8000-0000000000ff')

        expect(await screen.findByRole('alert')).toBeTruthy()
    })
})
