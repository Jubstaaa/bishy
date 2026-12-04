import { ApiError } from './errors'
import { createReauthWait, type ReauthState } from './reauth-wait'
import { isPasswordRequired, type TokenExpiry } from './token-expiry'

export type { ReauthState } from './reauth-wait'

export interface Reauth {
    abandon: () => void
    dispose: () => void
    getState: () => ReauthState
    recover: (sentWith: string | undefined) => Promise<void>
    retry: () => void
    submitPassword: (password: string) => Promise<void>
    subscribe: (listener: () => void) => () => void
}

export interface ReauthOptions {
    endSession: () => Promise<void>
    expiry: TokenExpiry
    passwordlessWindowMs: number
    refresh: (password?: string) => Promise<void>
}

const ASK_PASSWORD: ReauthState = { status: 'password', tries: 0 }
const OFFER_RETRY: ReauthState = { status: 'retry' }

export function createReauth({
    endSession,
    expiry,
    passwordlessWindowMs,
    refresh,
}: ReauthOptions): Reauth {
    const waiting = createReauthWait()
    let inFlight: Promise<void> | undefined

    const stopWatching = expiry.subscribe(() => {
        const current = expiry.get()
        const pending = waiting.pending()
        if (pending && current !== undefined && current !== pending.expireDate)
            waiting.resolve()
    })

    const endUnlessRefreshedElsewhere = async (
        before: string | undefined,
        error: unknown
    ): Promise<void> => {
        if (expiry.get() !== before) return
        await endSession()
        throw error
    }

    const run = async (): Promise<void> => {
        for (;;) {
            const before = expiry.get()
            if (
                before !== undefined &&
                isPasswordRequired(before, passwordlessWindowMs)
            )
                return waiting.wait(ASK_PASSWORD, before)
            try {
                await refresh()
                return
            } catch (error) {
                if (hasStatus(error, [401, 404]))
                    return endUnlessRefreshedElsewhere(before, error)
                if (hasStatus(error, [400]))
                    return waiting.wait(ASK_PASSWORD, before)
                await waiting.wait(OFFER_RETRY, before)
                if (expiry.get() !== before) return
            }
        }
    }

    const submitPassword = async (password: string): Promise<void> => {
        const current = waiting.getState()
        if (current.status !== 'password') return
        try {
            await refresh(password)
        } catch (error) {
            if (hasStatus(error, [401])) {
                await endSession()
                waiting.reject(error)
            } else if (hasStatus(error, [400, 404])) {
                waiting.setState({
                    status: 'password',
                    tries: current.tries + 1,
                })
            }
            throw error
        }
        waiting.resolve()
    }

    return {
        abandon: () => {
            waiting.reject(new ApiError(401, 'Signed out'))
        },
        dispose: () => {
            stopWatching()
        },
        getState: waiting.getState,
        recover: sentWith => {
            if (expiry.get() !== sentWith) return Promise.resolve()
            inFlight ??= run().finally(() => {
                inFlight = undefined
            })
            return inFlight
        },
        retry: waiting.resolve,
        submitPassword,
        subscribe: waiting.subscribe,
    }
}

export function hasStatus(error: unknown, statuses: number[]): boolean {
    return error instanceof ApiError && statuses.includes(error.status)
}
