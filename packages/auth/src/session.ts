import {
    authLogin,
    type AuthLoginModel,
    authLoginVerify,
    type AuthLoginVerifyModel,
    shellClient,
} from '@bishy/api/shell'
import { z } from 'zod'

import { configureCookieClient } from './cookie-client'
import { getDeviceId } from './device-id'
import { createForgotApi } from './forgot'
import { createReauth, hasStatus, type Reauth } from './reauth'
import { installRefreshInterceptors } from './refresh'
import { createTokenExpiry } from './token-expiry'

export const USER_TYPES = {
    brand: 2,
    corporate: 3,
    customer: 0,
    employee: 1,
} as const

export type UserType = Exclude<keyof typeof USER_TYPES, 'corporate'>

const WEB_PLATFORM = 1
const MINUTE_MS = 60_000

const PASSWORDLESS_WINDOW_MS: Record<UserType, number> = {
    brand: 10 * MINUTE_MS,
    customer: MINUTE_MS,
    employee: 10 * MINUTE_MS,
}
const COOKIE_PATH = '/Auth/Cookie'

const cookieTokenSchema = z.object({
    expireDate: z.string(),
    refreshTokenExpireDate: z.string(),
    timezone: z.string(),
    type: z.number(),
    unauthorizedAttempts: z
        .array(z.object({ date: z.string(), operatingSystem: z.string() }))
        .nullish()
        .transform(attempts => attempts ?? []),
})

export type CookieToken = z.infer<typeof cookieTokenSchema>

const skipResponseValidation = { responseValidator: () => Promise.resolve() }

export interface CookieSession {
    completeLogin: (credentials: AuthLoginVerifyModel) => Promise<CookieToken>
    dispose: () => void
    forgotPassword: (username: string) => Promise<void>
    logout: () => Promise<void>
    reauth: Reauth
    resendVerifyCode: () => Promise<void>
    resetPassword: (password: string) => Promise<void>
    startLogin: (credentials: AuthLoginModel) => Promise<CookieToken>
    verifyForgotPassword: (otpCode: string) => Promise<void>
}

export interface CookieSessionOptions {
    baseUrl: string
    onSessionEnded?: () => void
    userType: UserType
}

export function createCookieSession({
    baseUrl,
    onSessionEnded,
    userType,
}: CookieSessionOptions): CookieSession {
    const disposeClient = configureCookieClient(baseUrl, userType)
    const headers = () => ({
        'Device-Id': getDeviceId(),
        'Platform-Type': WEB_PLATFORM,
        'User-Type': USER_TYPES[userType],
    })

    const postLogout = () => shellClient.post({ url: `${COOKIE_PATH}/Logout` })

    const expiry = createTokenExpiry(userType)

    const refresh = async (password?: string): Promise<void> => {
        const { data } = await shellClient.post({
            body: password === undefined ? {} : { password },
            headers: headers(),
            url: `${COOKIE_PATH}/RefreshToken`,
            ...skipResponseValidation,
        })
        expiry.set(cookieTokenSchema.parse(data).expireDate)
    }

    const endSession = async (): Promise<void> => {
        const hadSession = expiry.get() !== undefined
        await postLogout().catch(() => undefined)
        expiry.clear()
        if (hadSession) onSessionEnded?.()
    }

    const reauth = createReauth({
        endSession,
        expiry,
        passwordlessWindowMs: PASSWORDLESS_WINDOW_MS[userType],
        refresh,
    })
    const finishLogout = () => {
        expiry.clear()
        reauth.abandon()
    }
    const stopRefreshing = installRefreshInterceptors({
        expiry,
        recover: reauth.recover,
    })

    return {
        ...createForgotApi(USER_TYPES[userType]),
        completeLogin: async body => {
            const { data } = await authLoginVerify({
                body,
                headers: { 'Device-Id': getDeviceId() },
                ...skipResponseValidation,
            })
            const token = cookieTokenSchema.parse(data)
            expiry.set(token.expireDate)
            return token
        },
        dispose: () => {
            stopRefreshing()
            reauth.dispose()
            expiry.dispose()
            disposeClient()
        },
        logout: async () => {
            try {
                await postLogout()
                finishLogout()
                return
            } catch (error) {
                if (!hasStatus(error, [401])) throw error
            }
            try {
                await refresh()
            } catch (error) {
                if (!hasStatus(error, [401, 403])) throw error
                finishLogout()
                return
            }
            await postLogout()
            finishLogout()
        },
        reauth,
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
