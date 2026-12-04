import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import Image from 'next/image'
import Link from 'next/link'

import { GridPattern } from '@/components/magicui/grid-pattern'
import { HeroGlobe } from '@/features/landing/HeroGlobe'
import { SITE_SETTINGS } from '@/site/siteSettings'

const APP_URL = 'https://app.bishy.com.tr'

const CTA = [
    { className: 'hidden lg:inline-flex', external: false, href: '#get-app' },
    { className: 'inline-flex lg:hidden', external: true, href: APP_URL },
] as const
const PHONE = { height: 1953, width: 1000 }
const SQUARES: [number, number][] = [
    [2, 1],
    [5, 3],
    [9, 2],
    [3, 6],
    [12, 5],
    [7, 8],
    [15, 1],
    [18, 7],
]
const CARD = { height: 971, width: 700 }

const STORES = [
    {
        href: SITE_SETTINGS.stores.appStore,
        icon: 'icon-[mdi--apple]',
        name: 'App Store',
    },
    {
        href: SITE_SETTINGS.stores.playStore,
        icon: 'icon-[mdi--google-play]',
        name: 'Google Play',
    },
] as const

export function Hero(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="hero-title"
            className="relative isolate mx-3 -mt-8 overflow-hidden rounded-[2rem] lg:-mt-16 bg-[#030a17] text-white md:mx-6">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_15%_-10%,--alpha(var(--color-brand)/35%),transparent),radial-gradient(50rem_36rem_at_95%_110%,--alpha(var(--color-brand)/30%),transparent)]"
            />
            <GridPattern
                className="-z-10 [mask-image:radial-gradient(60rem_circle_at_30%_40%,white,transparent)] fill-white/[0.04] stroke-white/10"
                height={64}
                squares={SQUARES}
                width={64}
            />
            <HeroGlobe />
            <div className="container mx-auto grid items-center gap-14 px-6 py-16 md:px-12 lg:grid-cols-[1.25fr_1fr] lg:py-24">
                <div className="flex flex-col items-center gap-7 text-center lg:items-start lg:text-left">
                    <Link
                        className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80 backdrop-blur transition-colors hover:border-white/30 hover:text-white"
                        href="/cashback">
                        <span
                            aria-hidden
                            className="icon-[lucide--sparkles] size-4 text-brand"
                        />
                        {t('home.solutions.items.cashback.title')}
                        <span
                            aria-hidden
                            className="icon-[lucide--arrow-right] size-4 transition-transform group-hover:translate-x-0.5"
                        />
                    </Link>
                    <h1
                        className="text-[clamp(2.75rem,1.6rem+4vw,5rem)] leading-[0.95] font-bold tracking-tight"
                        id="hero-title">
                        {t('home.title1')}
                        <br />
                        <span className="bg-gradient-to-r from-brand via-sky-300 to-brand bg-clip-text text-transparent">
                            {t('home.title2')}
                        </span>
                    </h1>
                    <p className="max-w-xl text-base text-white/70 md:text-lg">
                        {t('home.subtitle')}
                    </p>
                    <HeroActions />
                </div>
                <HeroVisual />
            </div>
        </section>
    )
}

function HeroActions(): ReactElement {
    const t = getTranslator()
    return (
        <div className="flex flex-col items-center gap-3 sm:flex-row">
            {CTA.map(cta => (
                <Button
                    asChild
                    className={`h-12 rounded-xl bg-brand px-6 text-base text-white shadow-[0_0_40px_-8px] shadow-brand hover:bg-brand/90 ${cta.className}`}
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
            <div className="flex gap-3">
                {STORES.map(store =>
                    store.href ? (
                        <Button
                            asChild
                            className="h-12 rounded-xl border-white/20 bg-white/5 px-4 text-white backdrop-blur hover:bg-white/10 hover:text-white"
                            key={store.name}
                            size="lg"
                            variant="outline">
                            <a
                                href={store.href}
                                rel="noreferrer"
                                target="_blank">
                                <span
                                    aria-hidden
                                    className={`${store.icon} size-5`}
                                />
                                {store.name}
                            </a>
                        </Button>
                    ) : null
                )}
            </div>
        </div>
    )
}

function HeroVisual(): ReactElement {
    const t = getTranslator()
    return (
        <div className="relative mx-auto h-[30rem] w-full max-w-md md:h-[36rem]">
            <div
                aria-hidden="true"
                className="absolute inset-x-10 top-16 bottom-10 rounded-full bg-brand/40 blur-3xl"
            />
            <Image
                alt=""
                className="absolute top-10 -left-2 w-48 -rotate-12 animate-float-slow drop-shadow-2xl motion-reduce:animate-none md:w-56"
                height={CARD.height}
                sizes="14rem"
                src="/images/card.webp"
                width={CARD.width}
            />
            <Image
                alt={t('home.highlights.aboutAlt')}
                className="absolute top-0 right-4 h-full w-auto rotate-3 animate-float drop-shadow-[0_30px_60px_rgba(0,140,255,0.35)] motion-reduce:animate-none"
                height={PHONE.height}
                priority
                sizes="(min-width: 768px) 18rem, 15rem"
                src="/images/hero.webp"
                width={PHONE.width}
            />
        </div>
    )
}
