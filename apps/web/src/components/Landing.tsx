import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import type { LandingData } from '@/lib/landing'

import { Faqs } from '@/components/landing/Faqs'
import { Hero, type Stores } from '@/components/landing/Hero'
import { Limits } from '@/components/landing/Limits'
import { Tiles } from '@/components/landing/Tiles'

export function Landing({
    assetBase,
    data,
    stores,
}: {
    assetBase: string
    data: LandingData
    stores: Stores
}): ReactElement {
    const t = getTranslator()
    return (
        <>
            <Hero assetBase={assetBase} stores={stores} />
            <Tiles
                heading={t('landing.cashbacks')}
                id="kampanyalar"
                tiles={data.cashbacks.map(cashback => ({
                    description: cashback.description,
                    id: cashback.id,
                    image: cashback.lightImageUrl.small,
                    title: cashback.title,
                }))}
            />
            <Tiles
                heading={t('landing.cardTypes')}
                id="kartlar"
                tiles={data.cardTypes.map(cardType => ({
                    ...(cardType.isVirtual
                        ? { badge: t('landing.virtual') }
                        : {}),
                    description: cardType.description,
                    id: cardType.id,
                    image: cardType.imageUrl.small,
                    title: cardType.name,
                }))}
            />
            <Limits data={data.limits} />
            <Faqs faqs={data.faqs} />
        </>
    )
}
