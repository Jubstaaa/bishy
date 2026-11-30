export type ReauthState =
    | { status: 'idle' }
    | { status: 'password'; tries: number }
    | { status: 'retry' }

export interface ReauthWait {
    getState: () => ReauthState
    pending: () => undefined | { expireDate: string | undefined }
    reject: (error: unknown) => void
    resolve: () => void
    setState: (next: ReauthState) => void
    subscribe: (listener: () => void) => () => void
    wait: (next: ReauthState, expireDate: string | undefined) => Promise<void>
}

interface Waiter {
    expireDate: string | undefined
    reject: (error: unknown) => void
    resolve: () => void
}

const IDLE: ReauthState = { status: 'idle' }

export function createReauthWait(): ReauthWait {
    const listeners = new Set<() => void>()
    let state: ReauthState = IDLE
    let waiter: undefined | Waiter

    const setState = (next: ReauthState) => {
        state = next
        listeners.forEach(listener => {
            listener()
        })
    }
    const settle = (): undefined | Waiter => {
        const settled = waiter
        waiter = undefined
        setState(IDLE)
        return settled
    }

    return {
        getState: () => state,
        pending: () => waiter,
        reject: error => {
            settle()?.reject(error)
        },
        resolve: () => {
            settle()?.resolve()
        },
        setState,
        subscribe: listener => {
            listeners.add(listener)
            return () => {
                listeners.delete(listener)
            }
        },
        wait: (next, expireDate) =>
            new Promise((resolve, reject) => {
                waiter = { expireDate, reject, resolve }
                setState(next)
            }),
    }
}
