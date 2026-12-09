import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { localePath } from '@/i18n/locale-path'

export function MerchantContent({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <section aria-labelledby="merchant-title">
            <div className="mx-auto max-w-7xl space-y-12 px-6 md:space-y-16">
                <MerchantPanel locale={locale} />
                <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-12">
                    <h2
                        className="max-w-md text-4xl font-medium tracking-tight text-balance lg:text-5xl"
                        id="merchant-title">
                        {t('home.merchant.title')}
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-balance text-muted-foreground">
                            {t('home.merchant.body')}
                        </p>
                        <p className="text-lg text-balance text-muted-foreground">
                            {t('home.merchant.detail')}
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Button asChild className="rounded-full">
                                <Link href={localePath(locale, '/vpos')}>
                                    {t('home.merchant.vpos')}
                                </Link>
                            </Button>
                            <Button
                                asChild
                                className="rounded-full"
                                variant="secondary">
                                <Link
                                    href={localePath(locale, '/pay-with-link')}>
                                    {t('home.merchant.link')}
                                    <span
                                        aria-hidden
                                        className="icon-[lucide--chevron-right] size-4"
                                    />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

const CHANNELS = [
    { icon: 'icon-[lucide--globe]', key: 'vpos' },
    { icon: 'icon-[lucide--credit-card]', key: 'pos' },
    { icon: 'icon-[lucide--link]', key: 'link' },
] as const

function MerchantPanel({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <div
            aria-hidden
            className="relative overflow-hidden rounded-xl border bg-card p-6 md:aspect-[21/9] md:p-10">
            <div className="grid h-full gap-4 md:grid-cols-[1.2fr_1fr]">
                <div className="flex flex-col justify-between rounded-2xl bg-background p-6 shadow-xl ring ring-foreground/5">
                    <p className="text-sm text-muted-foreground">
                        {t('home.merchant.panel.today')}
                    </p>
                    <p className="mt-2 text-5xl font-semibold tracking-tight">
                        {t('home.merchant.panel.total')}
                    </p>
                    <div className="mt-8 flex h-24 items-end gap-2">
                        {[40, 65, 35, 80, 55, 95, 70].map(height => (
                            <span
                                className="flex-1 rounded-t-md bg-primary/80"
                                key={height}
                                style={{ height: `${height}%` }}
                            />
                        ))}
                    </div>
                </div>
                <ul className="flex flex-col gap-3">
                    {CHANNELS.map(channel => (
                        <li
                            className="flex flex-1 items-center gap-4 rounded-2xl bg-background p-4 shadow-sm ring ring-foreground/5"
                            key={channel.key}>
                            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <span className={`${channel.icon} size-5`} />
                            </span>
                            <span className="flex-1 font-medium">
                                {t(`home.merchant.panel.${channel.key}`)}
                            </span>
                            <span className="text-sm text-muted-foreground">
                                {t(`home.merchant.panel.${channel.key}Amount`)}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
