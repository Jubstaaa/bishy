'use client'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { type ReactElement, useSyncExternalStore } from 'react'

import { primaryAction, secondaryButton } from '@/components/styles'
import {
    analyticsAllowed,
    beaconConfig,
    type Consent,
    parseConsent,
    serializeConsent,
} from '@/consent/consent'

const BEACON = 'https://static.cloudflareinsights.com/beacon.min.js'
const listeners = new Set<() => void>()

export function ConsentBanner({
    analyticsToken,
}: {
    analyticsToken: string | undefined
}): null | ReactElement {
    const t = getTranslator()
    const pathname = usePathname()
    const consent = useSyncExternalStore(
        subscribe,
        readConsent,
        readServerConsent
    )

    return (
        <>
            {consent === 'unset' ? (
                <section
                    aria-labelledby="consent-title"
                    className="bg-overlay border-separator fixed inset-x-0 bottom-0 z-50 border-t p-4 shadow-lg">
                    <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4">
                        <div className="min-w-64 flex-1">
                            <h2 className="font-semibold" id="consent-title">
                                {t('consent.title')}
                            </h2>
                            <p className="text-xs">
                                {t('consent.description')}{' '}
                                <Link
                                    className="underline"
                                    href="/cerez-politikasi">
                                    {t('consent.policy')}
                                </Link>
                            </p>
                        </div>
                        <button
                            className={secondaryButton}
                            onClick={() => {
                                store('declined')
                            }}
                            type="button">
                            {t('consent.decline')}
                        </button>
                        <button
                            className={primaryAction}
                            onClick={() => {
                                store('accepted')
                            }}
                            type="button">
                            {t('consent.accept')}
                        </button>
                    </div>
                </section>
            ) : null}
            {analyticsToken !== undefined &&
            analyticsAllowed(consent, analyticsToken, pathname) ? (
                <Script
                    data-cf-beacon={beaconConfig(analyticsToken)}
                    defer
                    src={BEACON}
                    strategy="afterInteractive"
                />
            ) : null}
        </>
    )
}

function readConsent(): Consent {
    return parseConsent(document.cookie)
}

function readServerConsent(): Consent {
    return 'declined'
}

function store(value: 'accepted' | 'declined'): void {
    document.cookie = serializeConsent(value)
    for (const listener of listeners) {
        listener()
    }
}

function subscribe(listener: () => void): () => void {
    listeners.add(listener)
    return () => listeners.delete(listener)
}
