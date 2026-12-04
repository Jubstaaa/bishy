import { employeeUserGetUserProfile } from '@bishy/api'
import { createMockApi, OTP_CODE, WRONG_PIN } from '@bishy/mocks'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import {
    afterAll,
    afterEach,
    beforeAll,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest'

import {
    type CookieSession,
    createCookieSession,
    type UserType,
} from './session'
import { createTokenExpiry } from './token-expiry'

const BASE_URL = 'https://api.test'
const PIN = '123456'
const MINUTE_MS = 60_000
const mock = createMockApi(BASE_URL)
const server = setupServer(...mock.handlers)

const NOW = new Date('2030-01-01T12:00:00.000Z')

let session: CookieSession | undefined
let sessionEnded = vi.fn()

beforeAll(() => {
    server.listen({ onUnhandledFrame: 'error' })
})
beforeEach(() => {
    vi.useFakeTimers({ now: NOW, toFake: ['Date'] })
})
afterEach(() => {
    vi.useRealTimers()
    session?.dispose()
    session = undefined
    server.resetHandlers()
    mock.reset()
})
afterAll(() => {
    server.close()
})

const secondsFromNow = (seconds: number) =>
    new Date(Date.now() + seconds * 1000).toISOString()

async function shareFromOtherTab(
    otherTab: ReturnType<typeof createTokenExpiry>,
    scope: UserType,
    expireDate: string
): Promise<void> {
    const probe = createTokenExpiry(scope)
    otherTab.set(expireDate)
    await vi.waitFor(() => {
        expect(probe.get()).toBe(expireDate)
    })
    probe.dispose()
}

async function signIn(
    userType: UserType,
    expireDate: string
): Promise<CookieSession> {
    sessionEnded = vi.fn()
    mock.state.expireDate = expireDate
    mock.state.accessExpired = expireDate < new Date().toISOString()
    session = createCookieSession({
        baseUrl: BASE_URL,
        onSessionEnded: sessionEnded,
        userType,
    })
    await session.startLogin({ password: 'secret', username: 'ayse' })
    mock.state.signedIn = true
    await session.completeLogin({ otpCode: OTP_CODE, password: 'secret' })
    return session
}

const profile = () => employeeUserGetUserProfile({ throwOnError: true })

function recordProfileStatuses(): number[] {
    const statuses: number[] = []
    server.events.on('response:mocked', ({ request, response }) => {
        if (request.url.endsWith('/Employee/Users/Profile'))
            statuses.push(response.status)
    })
    return statuses
}

describe('proactive refresh', () => {
    it('refreshes before the request when the access token has expired', async () => {
        await signIn('employee', secondsFromNow(-30))
        const statuses = recordProfileStatuses()

        const { data } = await profile()

        expect(data.name).toBe('Ayşe')
        expect(mock.state.refreshCalls).toEqual([undefined])
        expect(statuses).toEqual([200])
        server.events.removeAllListeners()
    })

    it('does not refresh while the access token is valid', async () => {
        await signIn('employee', secondsFromNow(600))

        await profile()

        expect(mock.state.refreshCalls).toEqual([])
    })

    it('refreshes once for concurrent requests with a known expiry', async () => {
        await signIn('employee', secondsFromNow(-30))

        const results = await Promise.all([profile(), profile(), profile()])

        expect(results).toHaveLength(3)
        expect(mock.state.refreshCalls).toEqual([undefined])
    })

    it('refreshes once for concurrent requests that all got a 401', async () => {
        await signIn('employee', secondsFromNow(600))
        mock.state.accessExpired = true

        const results = await Promise.all([profile(), profile(), profile()])

        expect(results).toHaveLength(3)
        expect(mock.state.refreshCalls).toEqual([undefined])
    })

    it('uses the expiry another tab shared instead of refreshing', async () => {
        await signIn('employee', secondsFromNow(-30))
        const otherTab = createTokenExpiry('employee')

        await shareFromOtherTab(otherTab, 'employee', secondsFromNow(600))
        mock.state.accessExpired = false
        await profile()

        expect(mock.state.refreshCalls).toEqual([])
        otherTab.dispose()
    })
})

describe('passwordless window', () => {
    it('refreshes without a password in the first minute for a customer', async () => {
        await signIn('customer', secondsFromNow(-50))

        await profile()

        expect(mock.state.refreshCalls).toEqual([undefined])
    })

    it('still refreshes an employee without a password after two minutes', async () => {
        await signIn('employee', secondsFromNow(-120))

        await profile()

        expect(mock.state.refreshCalls).toEqual([undefined])
    })

    it('asks for the PIN instead of calling the backend after the window', async () => {
        await signIn('customer', secondsFromNow(-120))

        const request = profile()
        await vi.waitFor(() => {
            expect(session?.reauth.getState()).toEqual({
                status: 'password',
                tries: 0,
            })
        })
        expect(mock.state.refreshCalls).toEqual([])

        await session?.reauth.submitPassword(PIN)
        await expect(request).resolves.toBeDefined()
        expect(mock.state.refreshCalls).toEqual([PIN])
    })

    it('asks for the password when the backend says it is required', async () => {
        await signIn('employee', secondsFromNow(600))
        mock.state.accessExpired = true
        mock.state.passwordRequired = true

        const request = profile()
        await vi.waitFor(() => {
            expect(session?.reauth.getState().status).toBe('password')
        })
        await session?.reauth.submitPassword('secret')

        await expect(request).resolves.toBeDefined()
        expect(mock.state.refreshCalls).toEqual([undefined, 'secret'])
    })
})

describe('PIN dialog flow', () => {
    async function openDialog(): Promise<{ request: Promise<unknown> }> {
        await signIn('customer', secondsFromNow(-5 * (MINUTE_MS / 1000)))
        const request = profile()
        await vi.waitFor(() => {
            expect(session?.reauth.getState().status).toBe('password')
        })
        return { request }
    }

    it('counts the wrong tries and keeps the queued request waiting', async () => {
        const { request } = await openDialog()
        const reauth = session?.reauth
        if (!reauth) throw new Error('no session')

        await expect(reauth.submitPassword(WRONG_PIN)).rejects.toMatchObject({
            message: 'Şifre veya PIN hatalı.',
            status: 400,
        })
        expect(reauth.getState()).toEqual({ status: 'password', tries: 1 })
        await expect(reauth.submitPassword(WRONG_PIN)).rejects.toMatchObject({
            status: 400,
        })
        expect(reauth.getState()).toEqual({ status: 'password', tries: 2 })

        await reauth.submitPassword(PIN)
        await expect(request).resolves.toBeDefined()
        expect(reauth.getState()).toEqual({ status: 'idle' })
        expect(sessionEnded).not.toHaveBeenCalled()
    })

    it('signs out when the backend answers 401 to the PIN', async () => {
        const { request } = await openDialog()
        const failed = expect(request).rejects.toMatchObject({ status: 401 })
        mock.state.refreshable = false

        await expect(session?.reauth.submitPassword(PIN)).rejects.toMatchObject(
            { status: 401 }
        )

        await failed
        expect(sessionEnded).toHaveBeenCalledOnce()
        expect(mock.state.signedIn).toBe(false)
        expect(session?.reauth.getState()).toEqual({ status: 'idle' })
    })

    it('closes the dialog when another tab refreshed meanwhile', async () => {
        const { request } = await openDialog()
        const otherTab = createTokenExpiry('customer')
        mock.state.accessExpired = false

        otherTab.set(secondsFromNow(600))

        await expect(request).resolves.toBeDefined()
        expect(mock.state.refreshCalls).toEqual([])
        otherTab.dispose()
    })
})

describe('refresh refused', () => {
    it.each([401, 404])(
        'signs out on %s when no other tab refreshed',
        async status => {
            await signIn('employee', secondsFromNow(-30))
            mock.state.refreshStatus = status

            await expect(profile()).rejects.toMatchObject({ status })

            expect(sessionEnded).toHaveBeenCalledOnce()
            expect(mock.state.signedIn).toBe(false)
        }
    )

    it('retries the request when another tab refreshed during the refresh', async () => {
        await signIn('employee', secondsFromNow(-30))
        const otherTab = createTokenExpiry('employee')
        server.use(
            http.post(`${BASE_URL}/Auth/Cookie/RefreshToken`, async () => {
                mock.state.accessExpired = false
                await shareFromOtherTab(
                    otherTab,
                    'employee',
                    secondsFromNow(600)
                )
                return new HttpResponse(null, { status: 401 })
            })
        )

        await expect(profile()).resolves.toBeDefined()

        expect(sessionEnded).not.toHaveBeenCalled()
        expect(mock.state.signedIn).toBe(true)
        otherTab.dispose()
    })
})

describe('transient failures', () => {
    it('keeps the session and offers a retry on a server error', async () => {
        await signIn('employee', secondsFromNow(-30))
        mock.state.refreshStatus = 500

        const request = profile()
        await vi.waitFor(() => {
            expect(session?.reauth.getState()).toEqual({ status: 'retry' })
        })
        expect(sessionEnded).not.toHaveBeenCalled()
        expect(mock.state.signedIn).toBe(true)

        mock.state.refreshStatus = undefined
        session?.reauth.retry()

        await expect(request).resolves.toBeDefined()
        expect(sessionEnded).not.toHaveBeenCalled()
    })

    it('keeps the session and offers a retry when the network fails', async () => {
        await signIn('employee', secondsFromNow(-30))
        server.use(
            http.post(`${BASE_URL}/Auth/Cookie/RefreshToken`, () =>
                HttpResponse.error()
            )
        )

        const request = profile()
        await vi.waitFor(() => {
            expect(session?.reauth.getState()).toEqual({ status: 'retry' })
        })
        server.resetHandlers()
        session?.reauth.retry()

        await expect(request).resolves.toBeDefined()
        expect(sessionEnded).not.toHaveBeenCalled()
    })
})
