import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import Image from 'next/image'
import Link from 'next/link'

import { AuroraBackdrop } from '@/components/effects/aurora-backdrop'
import { StoreButtons } from '@/components/layout/store-buttons'
import {
    GLOW_BUTTON,
    GRADIENT_TEXT,
    HERO_TITLE,
} from '@/components/layout/surfaces'
import { HeroStage } from '@/features/scene/hero-stage'

const APP_URL = 'https://app.bishy.com.tr'
const CARD_IMAGE = { height: 971, width: 700 }

const CTA = [
    { className: 'hidden lg:inline-flex', external: false, href: '#get-app' },
    { className: 'inline-flex lg:hidden', external: true, href: APP_URL },
] as const

export function HomeHero(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="hero-title"
            className="relative isolate -mt-30 overflow-hidden pt-30 lg:-mt-40 lg:pt-40">
            <AuroraBackdrop floor />
            <HeroStage
                fallback={
                    <Image
                        alt={t('nav.card')}
                        className="absolute inset-0 m-auto h-[78%] w-auto -rotate-6 animate-float-slow drop-shadow-[0_40px_80px_rgba(0,140,255,0.35)] motion-reduce:animate-none"
                        height={CARD_IMAGE.height}
                        priority
                        sizes="(min-width: 1024px) 30rem, 70vw"
                        src="/images/card.webp"
                        width={CARD_IMAGE.width}
                    />
                }>
                <div className="relative z-10 flex flex-col items-center gap-8 text-center lg:items-start lg:text-left">
                    <Link
                        className="group inline-flex items-center gap-2 rounded-full border border-glow/25 bg-glow/10 py-1.5 ps-1.5 pe-4 text-sm text-foreground/90 backdrop-blur transition-colors hover:border-glow/50"
                        href="/cashback">
                        <span
                            aria-hidden
                            className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                            %
                        </span>
                        {t('home.solutions.items.cashback.title')}
                        <span
                            aria-hidden
                            className="icon-[lucide--arrow-right] size-4 transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                    <h1 className={HERO_TITLE} id="hero-title">
                        {t('home.title1')}
                        <br />
                        <span className={GRADIENT_TEXT}>
                            {t('home.title2')}
                        </span>
                    </h1>
                    <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                        {t('home.subtitle')}
                    </p>
                    <div className="flex flex-col items-center gap-3 sm:flex-row">
                        {CTA.map(cta => (
                            <Button
                                asChild
                                className={`${GLOW_BUTTON} ${cta.className}`}
                                key={cta.href}
                                size="lg">
                                <a
                                    href={cta.href}
                                    {...(cta.external
                                        ? {
                                              rel: 'noreferrer',
                                              target: '_blank',
                                          }
                                        : {})}>
                                    {t('home.cta')}
                                    <span
                                        aria-hidden
                                        className="icon-[lucide--arrow-down-right] size-5"
                                    />
                                </a>
                            </Button>
                        ))}
                        <StoreButtons />
                    </div>
                </div>
            </HeroStage>
        </section>
    )
}
