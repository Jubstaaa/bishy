import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { buttonVariants } from '@bishy/ui/components/button'
import Link from 'next/link'

import { ConsentChoice, ConsentGate } from '@/features/consent/consent-controls'

export function ConsentBanner({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <ConsentGate>
            <section
                aria-labelledby="consent-title"
                className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border bg-background/95 p-4 shadow-xl backdrop-blur md:bottom-6 md:p-5">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="min-w-64 flex-1">
                        <h2 className="font-semibold" id="consent-title">
                            {t('consent.title')}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            {t('consent.description')}{' '}
                            <Link
                                className="text-foreground underline underline-offset-4"
                                href="/cerez-politikasi">
                                {t('consent.policy')}
                            </Link>
                        </p>
                    </div>
                    <ConsentChoice
                        className={buttonVariants({ variant: 'outline' })}
                        value="declined">
                        {t('consent.decline')}
                    </ConsentChoice>
                    <ConsentChoice
                        className={buttonVariants()}
                        value="accepted">
                        {t('consent.accept')}
                    </ConsentChoice>
                </div>
            </section>
        </ConsentGate>
    )
}
