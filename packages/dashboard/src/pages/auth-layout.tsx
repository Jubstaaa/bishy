import type { ReactNode } from 'react'

import { LegalFooter, Wordmark } from '@bishy/ui/brand'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'

import { PreferenceToggles } from '../components/preference-toggles'
import { t } from '../copy'
import { legalLinks } from '../kit-labels'

const BRAND_BACKGROUND =
    'bg-muted bg-[radial-gradient(60rem_30rem_at_85%_-10%,--alpha(var(--color-brand)/22%),transparent),radial-gradient(40rem_24rem_at_-10%_110%,--alpha(var(--color-brand)/16%),transparent)]'

export function AuthLayout({
    children,
    description,
    subtitle,
    title,
}: {
    children: ReactNode
    description?: null | string
    subtitle?: string
    title: string
}) {
    return (
        <main
            className={`relative flex min-h-dvh items-center justify-center p-4 font-sans ${BRAND_BACKGROUND}`}>
            <div className="absolute top-4 right-4 flex items-center gap-1">
                <PreferenceToggles />
            </div>
            <div className="flex w-full max-w-md flex-col gap-6">
                <div className="flex flex-col items-center gap-2">
                    <Wordmark alt={t('common.appName')} className="h-12" />
                    {subtitle ? (
                        <p className="text-center text-sm font-medium text-muted-foreground">
                            {subtitle}
                        </p>
                    ) : null}
                </div>
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {title}
                            </h1>
                        </CardTitle>
                        {description ? (
                            <CardDescription>{description}</CardDescription>
                        ) : null}
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        {children}
                    </CardContent>
                </Card>
                <LegalFooter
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
