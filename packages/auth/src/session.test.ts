import { client, employeeUserGetUserProfile } from '@bishy/api'
import {
    createMockApi,
    employeeProfile,
    OTP_CODE,
    WRONG_PASSWORD,
} from '@bishy/mocks'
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

import { ApiError } from './errors'
import { type CookieSession, createCookieSession } from './session'

const BASE_URL = 'https://api.test'
const mock = createMockApi(BASE_URL)
const server = setupServer(...mock.handlers)

let session: CookieSession

beforeAll(() => {
    server.listen({ onUnhandledFrame: 'error' })
})
beforeEach(() => {
    session = createCookieSession({ baseUrl: BASE_URL, userType: 'employee' })
})
afterEach(() => {
    session.dispose()
    server.resetHandlers()
    Object.assign(mock.state, {
        accessExpired: false,
        refreshable: true,
        signedIn: false,
    })
})
afterAll(() => {
    server.close()
})

describe('cookie session', () => {
    it('sends the cookie mode headers and credentials with every request', async () => {
        let seen: Request | undefined
        server.use(
            http.get(`${BASE_URL}/Employee/Users/Profile`, ({ request }) => {
                seen = request
                return HttpResponse.json(employeeProfile)
            })
        )

        await employeeUserGetUserProfile({ throwOnError: true })

        expect(seen?.headers.get('X-Auth-Mode')).toBe('cookie')
        expect(seen?.headers.get('X-Requested-With')).toBe('XMLHttpRequest')
        expect(seen?.headers.get('X-Auth-Audience')).toBe('employee')
        expect(seen?.headers.get('Accept-Language')).toBe('tr')
        expect(client.getConfig().credentials).toBe('include')
    })

    it('logs in with the one time code in two steps', async () => {
        const first = await session.startLogin({
            password: 'secret',
            username: 'ayse',
        })
        expect(first.type).toBe(1)
        expect(mock.state.signedIn).toBe(false)

        const second = await session.completeLogin({
            otpCode: OTP_CODE,
            password: 'secret',
        })
        expect(second.type).toBe(0)
        expect(mock.state.signedIn).toBe(true)
    })

    it.each([null, undefined])(
        'treats unauthorized attempts of %s as an empty list',
        async unauthorizedAttempts => {
            server.use(
                http.post(`${BASE_URL}/Auth/Login`, () =>
                    HttpResponse.json({
                        expireDate: '2030-01-01T00:00:00Z',
                        refreshTokenExpireDate: '2030-01-08T00:00:00Z',
                        timezone: 'Europe/Istanbul',
                        type: 1,
                        unauthorizedAttempts,
                    })
                )
            )

            const token = await session.startLogin({
                password: 'secret',
                username: 'ayse',
            })

            expect(token.unauthorizedAttempts).toEqual([])
        }
    )

    it('resends the verify code without query or body in cookie mode', async () => {
        let seen: Request | undefined
        server.use(
            http.post(`${BASE_URL}/Auth/ResendVerifyCode`, ({ request }) => {
                seen = request
                return HttpResponse.json({})
            })
        )

        await session.resendVerifyCode()

        expect(new URL(seen?.url ?? '').search).toBe('')
        expect(seen?.headers.get('X-Auth-Mode')).toBe('cookie')
        expect(seen?.headers.get('X-Auth-Audience')).toBe('employee')
        expect(seen?.headers.get('Device-Id')).toBeTruthy()
        expect(client.getConfig().credentials).toBe('include')
    })

    it('reports the message of the error body', async () => {
        await expect(
            session.startLogin({ password: WRONG_PASSWORD, username: 'ayse' })
        ).rejects.toMatchObject({
            message: 'Kullanıcı adı veya şifre hatalı.',
            status: 400,
        })
    })

    it('refreshes the session once and retries a request after a 401', async () => {
        await session.startLogin({ password: 'secret', username: 'ayse' })
        await session.completeLogin({ otpCode: OTP_CODE, password: 'secret' })
        mock.state.accessExpired = true

        const { data } = await employeeUserGetUserProfile({
            throwOnError: true,
        })

        expect(data.name).toBe('Ayşe')
        expect(mock.state.accessExpired).toBe(false)
    })

    it('fails with the 401 when the refresh is refused', async () => {
        await session.startLogin({ password: 'secret', username: 'ayse' })
        await session.completeLogin({ otpCode: OTP_CODE, password: 'secret' })
        mock.state.accessExpired = true
        mock.state.refreshable = false

        await expect(employeeUserGetUserProfile()).rejects.toMatchObject({
            status: 401,
        })
        await expect(employeeUserGetUserProfile()).rejects.toBeInstanceOf(
            ApiError
        )
    })

    it('reports the end of a session the tab knew about', async () => {
        session.dispose()
        const onSessionEnded = vi.fn()
        session = createCookieSession({
            baseUrl: BASE_URL,
            onSessionEnded,
            userType: 'employee',
        })
        await session.startLogin({ password: 'secret', username: 'ayse' })
        await session.completeLogin({ otpCode: OTP_CODE, password: 'secret' })
        mock.state.accessExpired = true
        mock.state.refreshable = false

        await expect(employeeUserGetUserProfile()).rejects.toMatchObject({
            status: 401,
        })

        expect(onSessionEnded).toHaveBeenCalledOnce()
    })

    it('stays quiet for a signed out visitor whose refresh is refused', async () => {
        session.dispose()
        const onSessionEnded = vi.fn()
        session = createCookieSession({
            baseUrl: BASE_URL,
            onSessionEnded,
            userType: 'employee',
        })

        await expect(employeeUserGetUserProfile()).rejects.toMatchObject({
            status: 401,
        })

        expect(onSessionEnded).not.toHaveBeenCalled()
    })

    it('logs out', async () => {
        await session.startLogin({ password: 'secret', username: 'ayse' })
        await session.completeLogin({ otpCode: OTP_CODE, password: 'secret' })
        await session.logout()
        expect(mock.state.signedIn).toBe(false)
    })
})
