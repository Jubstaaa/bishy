import type {
    AccessControlProvider,
    AuthProvider,
    DataProvider,
} from '@refinedev/core'
import type { QueryClient, QueryKey } from '@tanstack/react-query'

import {
    type CookieAuthProviderOptions,
    type CookieSession,
    createCookieAuthProvider,
    createCookieSession,
    type Identity,
    type UserType,
} from '@bishy/auth'
import { QueryClient as Client } from '@tanstack/react-query'

import type { ResourceLoader } from '../refine/resources'

import { createAccessControlProvider } from '../refine/accessControl'
import { createResourceDataProvider } from '../refine/dataProvider'
import { LOGIN_PATH } from '../session/paths'

const HOME_PATH = '/'

export interface DashboardServices extends SessionServices {
    accessControlProvider: AccessControlProvider
    authProvider: AuthProvider
    dataProvider: DataProvider
}

export interface SessionServices {
    dispose: () => void
    queryClient: QueryClient
    session: CookieSession
}

interface ProfileIdentity {
    id: string
    imageUrl: { thumbnail?: null | string }
    name: string
    surname: string
}

export function createDashboardServices<
    TProfile extends ProfileIdentity,
    TKey extends QueryKey,
>({
    apiUrl,
    loadResources,
    permissionsOf,
    profileQuery,
    userType,
}: Pick<
    CookieAuthProviderOptions<TProfile, TKey>,
    'permissionsOf' | 'profileQuery'
> & {
    apiUrl: string
    loadResources: ResourceLoader
    userType: UserType
}): DashboardServices {
    const { dispose, queryClient, session } = createSessionServices({
        apiUrl,
        userType,
    })
    const authProvider = createCookieAuthProvider({
        homePath: HOME_PATH,
        identityOf: identityOfProfile,
        loginPath: LOGIN_PATH,
        permissionsOf,
        profileQuery,
        queryClient,
        session,
    })
    return {
        accessControlProvider: createAccessControlProvider(
            loadResources,
            () => authProvider.getPermissions?.() ?? Promise.resolve([])
        ),
        authProvider,
        dataProvider: createResourceDataProvider(loadResources, apiUrl),
        dispose,
        queryClient,
        session,
    }
}

export function createSessionServices({
    apiUrl,
    userType,
}: {
    apiUrl: string
    userType: UserType
}): SessionServices {
    const queryClient = new Client({
        defaultOptions: {
            queries: { refetchOnWindowFocus: false, retry: false },
        },
    })
    const session = createCookieSession({
        baseUrl: apiUrl,
        onSessionEnded: () => {
            if (window.location.pathname !== LOGIN_PATH)
                window.location.assign(LOGIN_PATH)
        },
        userType,
    })
    return {
        dispose: () => {
            session.dispose()
            queryClient.clear()
        },
        queryClient,
        session,
    }
}

function identityOfProfile({
    id,
    imageUrl,
    name,
    surname,
}: ProfileIdentity): Identity {
    return {
        id,
        name: `${name} ${surname}`,
        ...(imageUrl.thumbnail ? { avatar: imageUrl.thumbnail } : {}),
    }
}
