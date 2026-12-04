import type { ReactElement } from 'react'

import type { Cashback } from '@/lib/api-types'

import { CashbackStrip } from '@/features/landing/cashback-strip'
import { Features } from '@/features/landing/features'
import { Hero } from '@/features/landing/hero'
import { PaymentSolutions } from '@/features/landing/payment-solutions'
import { Showcase } from '@/features/landing/showcase'

export interface LandingData {
    cashbacks: readonly Cashback[]
}

export function Landing({ data }: { data: LandingData }): ReactElement {
    return (
        <>
            <Hero />
            <CashbackStrip cashbacks={data.cashbacks} />
            <Features />
            <PaymentSolutions />
            <Showcase />
        </>
    )
}
