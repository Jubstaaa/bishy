import type { Locale } from '@bishy/i18n'
import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Card } from '@bishy/ui/components/card'
import Image from 'next/image'

const DETAILS = [
    { icon: 'icon-[lucide--users]', key: 'bulk' },
    { icon: 'icon-[lucide--link]', key: 'link' },
    { icon: 'icon-[lucide--shield-check]', key: 'security' },
    { icon: 'icon-[lucide--headset]', key: 'support' },
] as const

export function WalletFeatures({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <section aria-labelledby="wallet-title">
            <div className="mx-auto max-w-7xl px-6">
                <h2
                    className="max-w-4xl text-4xl font-medium tracking-tight text-balance text-muted-foreground lg:text-5xl"
                    id="wallet-title">
                    <span className="text-foreground">
                        {t('home.wallet.title')}
                    </span>{' '}
                    {t('home.wallet.subtitle')}
                </h2>
                <div className="mt-8 grid gap-3 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
                    <FeatureCard
                        body={t('home.wallet.items.wallet.body')}
                        title={t('home.wallet.items.wallet.title')}>
                        <Image
                            alt={t('home.wallet.items.wallet.alt')}
                            className="mx-auto h-auto w-full max-w-80"
                            height={1050}
                            sizes="320px"
                            src="/images/landing_accounts.webp"
                            width={1050}
                        />
                    </FeatureCard>
                    <FeatureCard
                        body={t('home.wallet.items.transfer.body')}
                        title={t('home.wallet.items.transfer.title')}>
                        <TransferReceipt locale={locale} />
                    </FeatureCard>
                    <FeatureCard
                        body={t('home.wallet.items.card.body')}
                        title={t('home.wallet.items.card.title')}>
                        <Image
                            alt={t('home.wallet.items.card.alt')}
                            className="mx-auto h-72 w-auto"
                            height={971}
                            sizes="210px"
                            src="/images/card.webp"
                            width={700}
                        />
                    </FeatureCard>
                </div>
                <ul className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
                    {DETAILS.map(detail => (
                        <li
                            className="max-w-xs text-balance text-muted-foreground"
                            key={detail.key}>
                            <span className="font-medium text-foreground">
                                <span
                                    aria-hidden
                                    className={`${detail.icon} me-1.5 inline-block size-4 -translate-y-px align-middle`}
                                />
                                {t(`home.wallet.details.${detail.key}.title`)}
                            </span>{' '}
                            {t(`home.wallet.details.${detail.key}.body`)}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

function FeatureCard({
    body,
    children,
    title,
}: {
    body: string
    children: ReactNode
    title: string
}): ReactElement {
    return (
        <Card className="justify-between gap-10 overflow-hidden p-8">
            <p className="max-w-xs text-lg font-medium text-muted-foreground">
                <span className="text-foreground">{title}</span> {body}
            </p>
            <div className="flex flex-1 items-end justify-center">
                {children}
            </div>
        </Card>
    )
}

function TransferReceipt({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <div
            aria-hidden
            className="w-full max-w-64 rounded-2xl bg-background p-5 shadow-xl ring ring-foreground/5">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="icon-[lucide--check] size-6" />
            </span>
            <p className="mt-4 text-center text-sm text-muted-foreground">
                {t('home.wallet.items.transfer.sent')}
            </p>
            <p className="text-center text-2xl font-semibold tracking-tight">
                {t('home.wallet.items.transfer.amount')}
            </p>
            <p className="mt-4 flex items-center justify-between border-t border-dashed pt-4 text-sm">
                <span className="text-muted-foreground">
                    {t('home.wallet.items.transfer.recipient')}
                </span>
                <span className="icon-[lucide--arrow-up-right] size-4 text-primary" />
            </p>
        </div>
    )
}
