import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import Image from 'next/image'

import { StoreButtons } from '@/components/layout/store-buttons'

export function DownloadCta({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <section aria-labelledby="cta-title" id="get-app">
            <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 text-center md:grid-cols-[1fr_auto] md:text-left">
                <div>
                    <h2
                        className="text-4xl font-semibold tracking-tight text-balance lg:text-5xl xl:text-6xl"
                        id="cta-title">
                        {t('home.cta.title')}
                    </h2>
                    <p className="mt-6 max-w-xl text-lg text-balance text-muted-foreground max-md:mx-auto">
                        {t('home.cta.body')}
                    </p>
                    <div className="mt-8 flex justify-center md:justify-start">
                        <StoreButtons />
                    </div>
                </div>
                <div className="mx-auto hidden rounded-3xl border bg-card p-4 shadow-xl md:block">
                    <Image
                        alt={t('home.cta.qrAlt')}
                        className="size-44 rounded-2xl bg-white p-2"
                        height={176}
                        src="/images/qr.png"
                        width={176}
                    />
                    <p className="mt-3 text-center text-sm text-muted-foreground">
                        {t('home.cta.qr')}
                    </p>
                </div>
            </div>
        </section>
    )
}
