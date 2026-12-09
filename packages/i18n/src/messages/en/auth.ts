import type { auth as source } from '../tr/auth'
import type { Translated } from '../types'

export const auth = {
    logoutFailed: {
        description: 'Couldn’t sign out. Please try again.',
        title: 'Sign-out failed',
    },
} as const satisfies Translated<typeof source>
