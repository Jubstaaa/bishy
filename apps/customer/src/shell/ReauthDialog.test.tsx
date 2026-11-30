import { WRONG_PIN } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { delay } from 'msw'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

const EXPIRY_KEY = 'bishy.auth.expireDate.customer'
const MINUTE_MS = 60_000

async function rememberExpiry(minutesFromNow: number) {
    const otherTab = new BroadcastChannel(EXPIRY_KEY)
    otherTab.postMessage(
        new Date(Date.now() + minutesFromNow * MINUTE_MS).toISOString()
    )
    otherTab.close()
    await delay(20)
}

describe('re-authentication dialog', () => {
    const app = useMockedApp()

    beforeEach(() => {
        app.mock.state.signedIn = true
        app.mock.state.accessExpired = true
    })
    afterEach(() => {
        window.sessionStorage.clear()
    })

    async function typePin(pin: string) {
        await userEvent.type(await screen.findByLabelText('PIN'), pin)
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))
    }

    it('refreshes without asking inside the passwordless window', async () => {
        await rememberExpiry(-0.5)
        app.open('/')

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(screen.queryByRole('dialog')).toBeNull()
        expect(app.mock.state.refreshCalls).toEqual([undefined])
    })

    it('asks for the PIN after the window and resumes the page with it', async () => {
        await rememberExpiry(-5)
        app.open('/')

        expect(
            await screen.findByRole('dialog', { name: 'Oturumunu doğrula' })
        ).toBeTruthy()
        expect(app.mock.state.refreshCalls).toEqual([])
        expect((await axe(screen.getByRole('dialog'))).violations).toEqual([])

        await typePin('482910')

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(screen.queryByRole('dialog')).toBeNull()
        expect(app.mock.state.refreshCalls).toEqual(['482910'])
    })

    it('shows the error of a wrong PIN and the hint on every second try', async () => {
        await rememberExpiry(-5)
        app.open('/')
        await typePin(WRONG_PIN)

        expect(await screen.findByText('Şifre veya PIN hatalı.')).toBeTruthy()
        expect(screen.queryByText(/PIN kodunu hatırlamıyorsan/)).toBeNull()

        await typePin(WRONG_PIN)

        expect(
            await screen.findByText(/PIN kodunu hatırlamıyorsan/)
        ).toBeTruthy()
        expect(screen.getByRole('dialog')).toBeTruthy()
    })

    it('signs out and goes to the login page when the PIN is unauthorized', async () => {
        await rememberExpiry(-5)
        app.open('/')
        await screen.findByRole('dialog')
        app.mock.state.refreshable = false
        await typePin('482910')

        expect(
            await screen.findByRole('heading', { name: 'Bishy hesabına giriş' })
        ).toBeTruthy()
        expect(app.mock.state.signedIn).toBe(false)
    })

    it('offers a retry on a server error and keeps the session', async () => {
        await rememberExpiry(-0.5)
        app.mock.state.refreshStatus = 500
        app.open('/')

        expect(
            await screen.findByRole('dialog', { name: 'Bağlantı kurulamadı' })
        ).toBeTruthy()
        expect((await axe(screen.getByRole('dialog'))).violations).toEqual([])
        expect(app.mock.state.signedIn).toBe(true)

        app.mock.state.refreshStatus = undefined
        await userEvent.click(
            screen.getByRole('button', { name: 'Tekrar dene' })
        )

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
    })
})
