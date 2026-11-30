import type { QueryClient } from '@tanstack/react-query'

import { getTranslator } from '@bishy/i18n'

import type { CookieSession } from './session'

const t = getTranslator()

export async function signOut({
    queryClient,
    session,
}: {
    queryClient: QueryClient
    session: CookieSession
}): Promise<Error | undefined> {
    try {
        await session.logout()
    } catch {
        return Object.assign(new Error(t('auth.logoutFailed.description')), {
            name: t('auth.logoutFailed.title'),
        })
    }
    queryClient.clear()
    return undefined
}
