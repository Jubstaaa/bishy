import { CONTRACT_PATH } from '@/config/contract'

export type Consent = 'accepted' | 'declined' | 'unset'

export const CONSENT_KEY = 'bishy_marketing_consent'

export function parseConsent(stored: null | string): Consent {
    return stored === 'accepted' || stored === 'declined' ? stored : 'unset'
}

export function pixelAllowed(consent: Consent, pathname: string): boolean {
    return consent === 'accepted' && pathname !== CONTRACT_PATH
}
