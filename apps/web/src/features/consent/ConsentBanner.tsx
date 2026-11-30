'use client'

import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

import { primaryAction, secondaryButton } from '@/components/variants'
import { setConsent, useConsent } from '@/features/consent/useConsent'

export function ConsentBanner(): null | ReactElement {
    const t = getTranslator()
    const consent = useConsent()

    if (consent !== 'unset') {
        return null
    }
    return (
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
                        <Link className="underline" href="/cerez-politikasi">
                            {t('consent.policy')}
                        </Link>
                    </p>
                </div>
                <button
                    className={secondaryButton}
                    onClick={() => {
                        setConsent('declined')
                    }}
                    type="button">
                    {t('consent.decline')}
                </button>
                <button
                    className={primaryAction}
                    onClick={() => {
                        setConsent('accepted')
                    }}
                    type="button">
                    {t('consent.accept')}
                </button>
            </div>
        </section>
    )
}
