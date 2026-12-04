import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { DarkPanel } from '@/components/layout/dark-panel'
import { StoreButtons } from '@/components/layout/store-buttons'
import { GRADIENT_TEXT, HERO_TITLE } from '@/components/layout/surfaces'

export function CashbackHero(): ReactElement {
    const t = getTranslator()
    return (
        <DarkPanel className="-mt-8 lg:-mt-16" labelledBy="cashback-title">
            <div className="container mx-auto grid items-center gap-12 px-6 py-16 md:px-12 lg:grid-cols-[1.2fr_1fr] lg:py-20">
                <div className="flex flex-col items-center gap-7 text-center lg:items-start lg:text-left">
                    <h1 className={HERO_TITLE} id="cashback-title">
                        {t.rich('cashback.hero.title', {
                            span: chunks => (
                                <span className={GRADIENT_TEXT}>{chunks}</span>
                            ),
                        })}
                    </h1>
                    <p className="max-w-xl text-base text-white/70 md:text-lg">
                        {t('cashback.hero.description')}
                    </p>
                    <StoreButtons />
                </div>
                <div className="relative mx-auto w-full max-w-sm">
                    <div
                        aria-hidden="true"
                        className="absolute inset-8 rounded-full bg-brand/40 blur-3xl"
                    />
                    <Image
                        alt={t('cashback.hero.imageAlt')}
                        className="relative h-auto w-full animate-float drop-shadow-[0_30px_60px_rgba(0,140,255,0.35)] motion-reduce:animate-none"
                        fetchPriority="high"
                        height={1186}
                        priority
                        sizes="(min-width: 1024px) 24rem, 80vw"
                        src="/images/cashback.webp"
                        width={1000}
                    />
                </div>
            </div>
        </DarkPanel>
    )
}
