import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { AuroraBackdrop } from '@/components/effects/aurora-backdrop'
import { GRADIENT_TEXT, SECTION_TITLE } from '@/components/layout/surfaces'

export function GetApp(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="get-app-title"
            className="relative isolate mx-3 hidden overflow-hidden rounded-[2.5rem] border border-white/10 md:mx-6 lg:block"
            id="get-app">
            <AuroraBackdrop floor />
            <div className="container mx-auto grid items-center gap-12 px-12 py-24 lg:grid-cols-[1.3fr_1fr]">
                <div className="flex flex-col gap-5">
                    <h2
                        className={`${SECTION_TITLE} text-6xl`}
                        id="get-app-title">
                        <span className={GRADIENT_TEXT}>
                            {t('home.getApp.title')}
                        </span>
                    </h2>
                    <p className="max-w-md text-lg text-muted-foreground">
                        {t('home.getApp.description')}
                    </p>
                </div>
                <div className="relative mx-auto size-72 rounded-[2rem] p-[2px]">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 animate-spin-slow rounded-[2rem] bg-[conic-gradient(var(--color-glow),transparent_30%,var(--color-brand)_60%,transparent_80%,var(--color-glow))] motion-reduce:animate-none"
                    />
                    <div className="relative flex size-full items-center justify-center rounded-[calc(2rem-2px)] bg-white p-5">
                        <Image
                            alt={t('home.getApp.qrAlt')}
                            className="size-full"
                            height={500}
                            sizes="16rem"
                            src="/images/qr.png"
                            width={500}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
