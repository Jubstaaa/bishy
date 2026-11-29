import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'
import { preload } from 'react-dom'

import type { Stores } from '@/lib/stores'

import { HeroSequence } from '@/components/landing/HeroSequence'
import { StoreBadges } from '@/components/StoreBadges'
import { DESKTOP_QUERY, MOBILE_QUERY } from '@/config/heroMedia'
import { posterSrc } from '@/lib/sequence'

export function Hero({ stores }: { stores: Stores }): ReactElement {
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
                    <div className="mt-3">
                        <StoreBadges stores={stores} />
                    </div>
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
            <HeroSequence />
        </>
    )
}
