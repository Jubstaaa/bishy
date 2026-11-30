import type { Cashback } from '@bishy/api'
import type { ReactElement } from 'react'

import type { StoreReview } from '@/lib/storeReviews'

import { CashbackStrip } from '@/components/landing/CashbackStrip'
import { Features } from '@/components/landing/Features'
import { Hero } from '@/components/landing/Hero'
import { PaymentSolutions } from '@/components/landing/PaymentSolutions'
import { Reviews } from '@/components/landing/Reviews'
import { Showcase } from '@/components/landing/Showcase'

export interface LandingData {
    cashbacks: readonly Cashback[]
    reviews: readonly StoreReview[]
}

export function Landing({ data }: { data: LandingData }): ReactElement {
    return (
        <>
            <Hero />
            <CashbackStrip cashbacks={data.cashbacks} />
            <Features />
            <PaymentSolutions />
            <Reviews reviews={data.reviews} />
            <Showcase />
        </>
    )
}
