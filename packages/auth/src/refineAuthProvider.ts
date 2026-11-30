import type { AuthLoginVerifyModel } from '@bishy/api'
import type { AuthProvider } from '@refinedev/core'
import type {
    QueryClient,
    QueryExecuteOptions,
    QueryKey,
} from '@tanstack/react-query'

import { getTranslator } from '@bishy/i18n'

import type { CookieSession } from './session'

const t = getTranslator()
const PROFILE_STALE_MS = 60_000

export interface CookieAuthProviderOptions<TProfile, TKey extends QueryKey> {
    homePath: string
    identityOf: (profile: TProfile) => Identity
    loginPath: string
    permissionsOf: (profile: TProfile) => string[]
    profileQuery: () => QueryExecuteOptions<
        TProfile,
        unknown,
        TProfile,
        TProfile,
        TKey
    >
    queryClient: QueryClient
    session: CookieSession
}

export interface Identity {
    avatar?: string
    id: string
    name: string
}

export function createCookieAuthProvider<TProfile, TKey extends QueryKey>({
    homePath,
    identityOf,
    loginPath,
    permissionsOf,
    profileQuery,
    queryClient,
    session,
}: CookieAuthProviderOptions<TProfile, TKey>): AuthProvider {
    const profile = () =>
        queryClient.query({
            ...profileQuery(),
            staleTime: PROFILE_STALE_MS,
        })

    return {
        check: async () => {
            try {
                await profile()
                return { authenticated: true }
            } catch {
                return { authenticated: false, redirectTo: loginPath }
            }
        },
        getIdentity: async () => identityOf(await profile()),
        getPermissions: async () => permissionsOf(await profile()),
        login: async (credentials: AuthLoginVerifyModel) => {
            try {
                await session.completeLogin(credentials)
                queryClient.clear()
                return { redirectTo: homePath, success: true }
            } catch (error) {
                return { error: toError(error), success: false }
            }
        },
        logout: async () => {
            try {
                await session.logout()
            } catch {
                return {
                    error: {
                        message: t('auth.logoutFailed.description'),
                        name: t('auth.logoutFailed.title'),
                    },
                    success: false,
                }
            }
            queryClient.clear()
            return { redirectTo: loginPath, success: true }
        },
        onError: (error: unknown) =>
            Promise.resolve(
                isUnauthorized(error)
                    ? { logout: true, redirectTo: loginPath }
                    : { error: toError(error) }
            ),
    }
}

function isUnauthorized(error: unknown): boolean {
    return (error as { statusCode?: number }).statusCode === 401
}

function toError(error: unknown): Error {
    return error instanceof Error ? error : new Error('Login failed')
}
