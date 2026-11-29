import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { HeroSequence } from '@/components/landing/HeroSequence'

export interface Stores {
    appStore: string | undefined
    huawei: string | undefined
    playStore: string | undefined
}

const BADGES = [
    {
        height: 167,
        key: 'appStore',
        name: 'App Store',
        src: '/images/apple-logo-en.png',
        width: 631,
    },
    {
        height: 80,
        key: 'playStore',
        name: 'Google Play',
        src: '/images/google-logo-en.png',
        width: 270,
    },
    {
        height: 1064,
        key: 'huawei',
        name: 'AppGallery',
        src: '/images/huawei-logo-en.png',
        width: 3545,
    },
] as const

export function Hero({
    assetBase,
    stores,
}: {
    assetBase: string
    stores: Stores
}): ReactElement {
    const t = getTranslator()
    return (
        <>
            <section className="grid items-center gap-8 py-16 lg:grid-cols-2">
                <div>
                    <h1 className="text-4xl font-bold">
                        {t('home.title1')}
                        <br />
                        <span className="text-brand">{t('home.title2')}</span>
                    </h1>
                    <p className="text-muted mt-4 max-w-xl text-lg">
                        {t('home.subtitle')}
                    </p>
                    <p className="mt-8 font-semibold">{t('home.cta')}</p>
                    <ul className="mt-3 flex flex-wrap items-center gap-4">
                        {BADGES.map(badge => {
                            const href = stores[badge.key]
                            return href ? (
                                <li key={badge.key}>
                                    <a href={href}>
                                        <Image
                                            alt={badge.name}
                                            className="h-12 w-auto"
                                            height={badge.height}
                                            src={badge.src}
                                            width={badge.width}
                                        />
                                    </a>
                                </li>
                            ) : null
                        })}
                    </ul>
                </div>
                <Image
                    alt=""
                    className="mx-auto h-auto max-h-[560px] w-auto"
                    height={2525}
                    priority
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    src="/images/hero.webp"
                    width={1293}
                />
            </section>
            <HeroSequence assetBase={assetBase} />
        </>
    )
}
