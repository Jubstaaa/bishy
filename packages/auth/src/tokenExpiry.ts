import { z } from 'zod'

const STORAGE_PREFIX = 'bishy.auth.expireDate'
const messageSchema = z.string().nullable()

export interface TokenExpiry {
    clear: () => void
    dispose: () => void
    get: () => string | undefined
    set: (expireDate: string) => void
    subscribe: (listener: () => void) => () => void
}

export function createTokenExpiry(scope: string): TokenExpiry {
    const key = `${STORAGE_PREFIX}.${scope}`
    const listeners = new Set<() => void>()
    const channel =
        typeof BroadcastChannel === 'undefined'
            ? undefined
            : new BroadcastChannel(key)
    let current = readStored(key)

    const update = (value: string | undefined, share: boolean) => {
        current = value
        writeStored(key, value)
        if (share) channel?.postMessage(value ?? null)
        listeners.forEach(listener => {
            listener()
        })
    }
    const onMessage = ({ data }: MessageEvent) => {
        const parsed = messageSchema.safeParse(data)
        if (parsed.success) update(parsed.data ?? undefined, false)
    }
    channel?.addEventListener('message', onMessage)

    return {
        clear: () => {
            update(undefined, true)
        },
        dispose: () => {
            channel?.removeEventListener('message', onMessage)
            channel?.close()
            listeners.clear()
        },
        get: () => current,
        set: expireDate => {
            update(expireDate, true)
        },
        subscribe: listener => {
            listeners.add(listener)
            return () => {
                listeners.delete(listener)
            }
        },
    }
}

export function isExpired(expireDate: string, now = Date.now()): boolean {
    return expiresAt(expireDate) <= now
}

export function isPasswordRequired(
    expireDate: string,
    passwordlessWindowMs: number,
    now = Date.now()
): boolean {
    return expiresAt(expireDate) + passwordlessWindowMs <= now
}

function expiresAt(expireDate: string): number {
    return Date.parse(
        /(?:Z|[+-]\d\d:?\d\d)$/i.test(expireDate)
            ? expireDate
            : `${expireDate}Z`
    )
}

function readStored(key: string): string | undefined {
    try {
        return globalThis.sessionStorage.getItem(key) ?? undefined
    } catch {
        return undefined
    }
}

function writeStored(key: string, value: string | undefined): void {
    try {
        if (value === undefined) globalThis.sessionStorage.removeItem(key)
        else globalThis.sessionStorage.setItem(key, value)
    } catch {}
}
