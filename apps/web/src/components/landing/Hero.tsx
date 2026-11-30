import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { buttonVariants } from '@heroui/styles'
import { preload } from 'react-dom'

import { HeroSequence } from '@/components/landing/HeroSequence'
import { HeroStage } from '@/components/landing/HeroStage'
import { DESKTOP_QUERY, MOBILE_QUERY } from '@/config/heroMedia'
import { SITE_SETTINGS } from '@/config/siteSettings'
import { posterSrc } from '@/lib/sequence'

const ACTION = buttonVariants({
    className: 'rounded-xl md:h-10',
    variant: 'primary',
})
const STORE_ACTION = buttonVariants({
    className: 'justify-between rounded-xl font-semibold md:h-10',
    variant: 'outline',
})

const APP_URL = 'https://app.bishy.com.tr'

const CTA = [
    {
        className: 'hidden lg:flex',
        external: false,
        href: '#get-app',
    },
    { className: 'flex lg:hidden', external: true, href: APP_URL },
] as const

export function Hero(): ReactElement {
    const t = getTranslator()
    preload(posterSrc('desktop'), {
        as: 'image',
        fetchPriority: 'high',
        media: DESKTOP_QUERY,
    })
    preload(posterSrc('mobile'), {
        as: 'image',
        fetchPriority: 'high',
        media: MOBILE_QUERY,
    })
    const storeButtons = [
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
    return (
        <>
            <HeroSequence />
            <div className="container relative mx-auto flex flex-col items-center justify-between gap-0 overflow-hidden rounded-2xl px-4 md:gap-20 md:rounded-3xl md:px-8">
                <HeroStage
                    info={
                        <div className="flex w-full flex-col items-center justify-center gap-8">
                            <p className="text-foreground relative block text-center text-4xl font-semibold">
                                {t('home.infoTitle')}
                            </p>
                            <div className="flex w-full flex-col flex-wrap items-center justify-center gap-5 lg:flex-row">
                                {storeButtons.map(button =>
                                    button.href ? (
                                        <a
                                            className={STORE_ACTION}
                                            href={button.href}
                                            key={button.name}
                                            rel="noreferrer"
                                            target="_blank">
                                            <span className="flex items-center gap-1">
                                                <span
                                                    aria-hidden
                                                    className={`${button.icon} size-6`}
                                                />
                                                {button.name}
                                            </span>
                                        </a>
                                    ) : null
                                )}
                            </div>
                        </div>
                    }
                    intro={
                        <div className="flex flex-col gap-6">
                            <h1 className="text-foreground text-center text-[clamp(2.125rem,1.142rem+3.659vw,4rem)] leading-none font-bold">
                                <span className="text-4xl lg:text-[80px]">
                                    {t('home.title1')}
                                </span>{' '}
                                <br />
                                {t('home.title2')}
                            </h1>
                            <p className="text-default-600 mx-auto w-full text-center text-base md:text-xl md:leading-6">
                                {t('home.subtitle')}
                            </p>
                            <div className="fixed bottom-10 left-1/2 z-[950] flex -translate-x-1/2 items-center justify-center lg:relative lg:bottom-0 lg:left-0 lg:z-0 lg:translate-x-0">
                                {CTA.map(cta => (
                                    <a
                                        className={`${ACTION} ${cta.className}`}
                                        href={cta.href}
                                        key={cta.href}
                                        {...(cta.external
                                            ? {
                                                  rel: 'noreferrer',
                                                  target: '_blank',
                                              }
                                            : {})}>
                                        <StoreIcons />
                                        {t('home.cta')}
                                    </a>
                                ))}
                            </div>
                        </div>
                    }
                />
            </div>
        </>
    )
}

function StoreIcons(): ReactElement {
    return (
        <span className="flex items-center gap-2">
            <span aria-hidden className="icon-[mdi--apple] size-6" />
            <span aria-hidden className="icon-[mdi--google-play] size-6" />
        </span>
    )
}
