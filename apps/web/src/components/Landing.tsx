import type { Cashback } from '@bishy/api'
import type { ReactElement } from 'react'

import { CashbackStrip } from '@/components/landing/CashbackStrip'
import { Features } from '@/components/landing/Features'
import { Hero } from '@/components/landing/Hero'
import { PaymentSolutions } from '@/components/landing/PaymentSolutions'
import { Showcase } from '@/components/landing/Showcase'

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
