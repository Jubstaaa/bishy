import type { ReactNode } from 'react'

import { LegalFooter, Wordmark } from '@bishy/ui/kit'

import { t } from '../copy'
import { legalLinks } from '../kitLabels'

const BRAND_BACKGROUND =
    'bg-ui-secondary bg-[radial-gradient(60rem_30rem_at_85%_-10%,rgb(10_140_255/0.22),transparent),radial-gradient(40rem_24rem_at_-10%_110%,rgb(10_140_255/0.16),transparent)]'

export function AuthLayout({
    children,
    subtitle,
}: {
    children: ReactNode
    subtitle?: string
}) {
    return (
        <main
            className={`flex min-h-dvh items-center justify-center p-4 ${BRAND_BACKGROUND}`}>
            <div className="flex w-full max-w-110 flex-col gap-5">
                <div className="flex flex-col items-center gap-2">
                    <Wordmark alt={t('common.appName')} className="h-12" />
                    {subtitle ? (
                        <p className="text-center font-medium text-tertiary">
                            {subtitle}
                        </p>
                    ) : null}
                </div>
                <div className="rounded-2xl bg-ui-primary p-6 shadow-lg ring-1 ring-ui-secondary sm:p-8">
                    {children}
                </div>
                <LegalFooter
                    className="mt-3"
                    legalName={t('dashboard.legal.companyName')}
                    links={legalLinks}
                    navigationLabel={t('dashboard.legal.navigation')}
                    rightsReserved={t('dashboard.legal.rights')}
                    year={new Date().getFullYear()}
                />
            </div>
        </main>
    )
}
