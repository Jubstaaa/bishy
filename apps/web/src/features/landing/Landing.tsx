import type { ReactElement } from 'react'

import type { Cashback } from '@/lib/apiTypes'

import { CashbackStrip } from '@/features/landing/CashbackStrip'
import { Features } from '@/features/landing/Features'
import { Hero } from '@/features/landing/Hero'
import { PaymentSolutions } from '@/features/landing/PaymentSolutions'
import { Showcase } from '@/features/landing/Showcase'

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
