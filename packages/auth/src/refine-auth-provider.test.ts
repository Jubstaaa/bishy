import { employeeUserGetUserProfileOptions } from '@bishy/api'
import { createMockApi, OTP_CODE } from '@bishy/mocks'
import { QueryClient } from '@tanstack/react-query'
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
} from 'vitest'

import { createCookieAuthProvider } from './refine-auth-provider'
import { type CookieSession, createCookieSession } from './session'

const BASE_URL = 'https://api.test'
const LOGOUT = `${BASE_URL}/Auth/Cookie/Logout`
const REFRESH = `${BASE_URL}/Auth/Cookie/RefreshToken`
const mock = createMockApi(BASE_URL)
const server = setupServer(...mock.handlers)

let session: CookieSession
let queryClient: QueryClient

function provider() {
    return createCookieAuthProvider({
        homePath: '/',
        identityOf: ({ id, name }) => ({ id, name }),
        loginPath: '/login',
        permissionsOf: ({ permissions }) => permissions,
        profileQuery: () => employeeUserGetUserProfileOptions(),
        queryClient,
        session,
    })
}

async function signIn() {
    await session.startLogin({ password: 'secret', username: 'ayse' })
    await session.completeLogin({ otpCode: OTP_CODE, password: 'secret' })
}

function status(code: number) {
    return new HttpResponse(null, { status: code })
}

beforeAll(() => {
    server.listen({ onUnhandledFrame: 'error' })
})
beforeEach(async () => {
    queryClient = new QueryClient()
    session = createCookieSession({ baseUrl: BASE_URL, userType: 'employee' })
    await signIn()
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

describe('logout', () => {
    it('clears the cache and goes to the login page once the server confirms', async () => {
        await provider().check()
        expect(queryClient.getQueryCache().getAll()).not.toHaveLength(0)

        const result = await provider().logout({})

        expect(result).toEqual({ redirectTo: '/login', success: true })
        expect(mock.state.signedIn).toBe(false)
        expect(queryClient.getQueryCache().getAll()).toHaveLength(0)
    })

    it('refreshes the session and logs out again after a 401', async () => {
        let calls = 0
        server.use(
            http.post(LOGOUT, () => {
                calls += 1
                return status(calls === 1 ? 401 : 204)
            })
        )

        const result = await provider().logout({})

        expect(result).toEqual({ redirectTo: '/login', success: true })
        expect(calls).toBe(2)
    })

    it('counts the session as ended when the refresh is refused too', async () => {
        server.use(
            http.post(LOGOUT, () => status(401)),
            http.post(REFRESH, () => status(401))
        )

        expect(await provider().logout({})).toEqual({
            redirectTo: '/login',
            success: true,
        })
    })

    it('stays signed in with an error when the network fails', async () => {
        await provider().check()
        server.use(http.post(LOGOUT, () => HttpResponse.error()))

        const result = await provider().logout({})

        expect(result).toMatchObject({
            error: { message: 'Çıkış yapılamadı, lütfen tekrar deneyin.' },
            success: false,
        })
        expect(result).not.toHaveProperty('redirectTo')
        expect(queryClient.getQueryCache().getAll()).not.toHaveLength(0)
    })

    it('stays signed in with an error on a server failure', async () => {
        server.use(http.post(LOGOUT, () => status(500)))

        expect(await provider().logout({})).toMatchObject({ success: false })
    })

    it('stays signed in when the logout is refused again after a refresh', async () => {
        server.use(http.post(LOGOUT, () => status(401)))

        expect(await provider().logout({})).toMatchObject({ success: false })
    })

    it('stays signed in when the refresh fails with a server error', async () => {
        server.use(
            http.post(LOGOUT, () => status(401)),
            http.post(REFRESH, () => status(503))
        )

        expect(await provider().logout({})).toMatchObject({ success: false })
    })
})
