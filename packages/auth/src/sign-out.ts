import type { QueryClient } from '@tanstack/react-query'

import { loadTranslator, storedLocale } from '@bishy/i18n'

import type { CookieSession } from './session'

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
        const t = await loadTranslator(storedLocale(), 'shared')
        return Object.assign(new Error(t('auth.logoutFailed.description')), {
            name: t('auth.logoutFailed.title'),
        })
    }
    queryClient.clear()
    return undefined
}
