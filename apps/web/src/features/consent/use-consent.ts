import { useSyncExternalStore } from 'react'

import {
    type Consent,
    CONSENT_KEY,
    parseConsent,
} from '@/features/consent/consent'

const listeners = new Set<() => void>()

export function setConsent(value: Exclude<Consent, 'unset'>): void {
    try {
        localStorage.setItem(CONSENT_KEY, value)
    } catch {
        return
    }
    for (const listener of listeners) {
        listener()
    }
}

export function useConsent(): Consent {
    return useSyncExternalStore(subscribe, readConsent, readServerConsent)
}

function readConsent(): Consent {
    try {
        return parseConsent(localStorage.getItem(CONSENT_KEY))
    } catch {
        return 'unset'
    }
}

function readServerConsent(): Consent {
    return 'unset'
}

function subscribe(listener: () => void): () => void {
    listeners.add(listener)
    window.addEventListener('storage', listener)
    return () => {
        listeners.delete(listener)
        window.removeEventListener('storage', listener)
    }
}
