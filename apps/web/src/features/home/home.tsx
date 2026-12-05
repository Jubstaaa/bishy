import type { ReactElement } from 'react'

import type { Cashback } from '@/lib/api-types'

import { BrandMarquee } from '@/features/home/brand-marquee'
import { FeatureGrid } from '@/features/home/feature-grid'
import { GetApp } from '@/features/home/get-app'
import { Highlights } from '@/features/home/highlights'
import { HomeHero } from '@/features/home/home-hero'
import { Security } from '@/features/home/security'
import { Solutions } from '@/features/home/solutions'

export interface HomeData {
    cashbacks: readonly Cashback[]
}

export function Home({ data }: { data: HomeData }): ReactElement {
    return (
        <>
            <HomeHero />
            <BrandMarquee cashbacks={data.cashbacks} />
            <FeatureGrid />
            <Solutions />
            <Security />
            <Highlights />
            <GetApp />
        </>
    )
}
