import { employeeUserGetUserProfileOptions } from '@bishy/api'
import { createCookieAuthProvider, createCookieSession } from '@bishy/auth'
import {
    createAccessControlProvider,
    createResourceDataProvider,
} from '@bishy/dashboard'
import { QueryClient } from '@tanstack/react-query'

import { resources } from '@/resources'

export const LOGIN_PATH = '/login'

export type Services = ReturnType<typeof createServices>

export function createServices(apiUrl: string) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { refetchOnWindowFocus: false, retry: false },
        },
    })
    const session = createCookieSession({
        baseUrl: apiUrl,
        userType: 'employee',
    })
    const authProvider = createCookieAuthProvider({
        homePath: '/',
        identityOf: ({ id, imageUrl, name, surname }) => ({
            id,
            name: `${name} ${surname}`,
            ...(imageUrl.thumbnail ? { avatar: imageUrl.thumbnail } : {}),
        }),
        loginPath: LOGIN_PATH,
        permissionsOf: ({ permissions }) => permissions,
        profileQuery: () => employeeUserGetUserProfileOptions(),
        queryClient,
        session,
    })
    return {
        accessControlProvider: createAccessControlProvider(
            resources,
            () => authProvider.getPermissions?.() ?? Promise.resolve([])
        ),
        authProvider,
        dataProvider: createResourceDataProvider(resources, apiUrl),
        dispose: () => {
            session.dispose()
            queryClient.clear()
        },
        queryClient,
        session,
    }
}
