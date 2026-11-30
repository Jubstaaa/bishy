import {
    authLogin,
    type AuthLoginModel,
    authLoginVerify,
    type AuthLoginVerifyModel,
    client,
} from '@bishy/api'
import { z } from 'zod'

import { configureCookieClient } from './cookieClient'
import { getDeviceId } from './deviceId'
import { ApiError } from './errors'
import { retryOnceAfterRefresh } from './refresh'

export const USER_TYPES = {
    brand: 2,
    corporate: 3,
    customer: 0,
    employee: 1,
} as const

export type UserType = Exclude<keyof typeof USER_TYPES, 'corporate'>

const WEB_PLATFORM = 1
const COOKIE_PATH = '/Auth/Cookie'

const cookieTokenSchema = z.object({
    expireDate: z.string(),
    refreshTokenExpireDate: z.string(),
    timezone: z.string(),
    type: z.number(),
})

export type CookieToken = z.infer<typeof cookieTokenSchema>

const skipResponseValidation = { responseValidator: () => Promise.resolve() }

export interface CookieSession {
    completeLogin: (credentials: AuthLoginVerifyModel) => Promise<CookieToken>
    dispose: () => void
    logout: () => Promise<void>
    startLogin: (credentials: AuthLoginModel) => Promise<CookieToken>
}

export interface CookieSessionOptions {
    baseUrl: string
    userType: UserType
}

export function createCookieSession({
    baseUrl,
    userType,
}: CookieSessionOptions): CookieSession {
    const disposeClient = configureCookieClient(baseUrl, userType)
    const headers = () => ({
        'Device-Id': getDeviceId(),
        'Platform-Type': WEB_PLATFORM,
        'User-Type': USER_TYPES[userType],
    })

    const postLogout = () => client.post({ url: `${COOKIE_PATH}/Logout` })

    const refresh = async (): Promise<void> => {
        await client.post({
            body: {},
            headers: headers(),
            url: `${COOKIE_PATH}/RefreshToken`,
        })
    }

    const stopRefreshing = retryOnceAfterRefresh(refresh)

    return {
        completeLogin: async body => {
            const { data } = await authLoginVerify({
                body,
                headers: { 'Device-Id': getDeviceId() },
                ...skipResponseValidation,
            })
            return cookieTokenSchema.parse(data)
        },
        dispose: () => {
            stopRefreshing()
            disposeClient()
        },
        logout: async () => {
            try {
                await postLogout()
                return
            } catch (error) {
                if (!hasStatus(error, [401])) throw error
            }
            try {
                await refresh()
            } catch (error) {
                if (hasStatus(error, [401, 403])) return
                throw error
            }
            await postLogout()
        },
        startLogin: async body => {
            const { data } = await authLogin({
                body,
                headers: headers(),
                ...skipResponseValidation,
            })
            return cookieTokenSchema.parse(data)
        },
    }
}

function hasStatus(error: unknown, statuses: number[]): boolean {
    return error instanceof ApiError && statuses.includes(error.status)
}
