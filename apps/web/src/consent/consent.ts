import { CONTRACT_PATH } from '@/config/contract'

export type Consent = 'accepted' | 'declined' | 'unset'

const CONSENT_COOKIE = 'bishy_consent'
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180

export function analyticsAllowed(
    consent: Consent,
    token: string | undefined,
    pathname: string
): boolean {
    return (
        consent === 'accepted' &&
        token !== undefined &&
        pathname !== CONTRACT_PATH
    )
}

export function beaconConfig(token: string): string {
    return JSON.stringify({ spa: false, token })
}

export function parseConsent(cookieHeader: string): Consent {
    const match = new RegExp(
        `(?:^|;\\s*)${CONSENT_COOKIE}=(accepted|declined)(?:;|$)`
    ).exec(cookieHeader)
    return match?.[1] === 'accepted' || match?.[1] === 'declined'
        ? match[1]
        : 'unset'
}

export function serializeConsent(value: Exclude<Consent, 'unset'>): string {
    return `${CONSENT_COOKIE}=${value}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax; Secure`
}
