import type { Cashback, Faq } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import type { Stores } from '@/lib/stores'

import { CashbackStrip } from '@/components/landing/CashbackStrip'
import { Faqs } from '@/components/landing/Faqs'
import { Features } from '@/components/landing/Features'
import { Hero } from '@/components/landing/Hero'
import { PaymentSolutions } from '@/components/landing/PaymentSolutions'
import { Showcase } from '@/components/landing/Showcase'

export interface LandingData {
    cashbacks: readonly Cashback[]
    faqs: readonly Faq[]
}

const HOME_FAQS = 5

export function Landing({
    data,
    stores,
}: {
    data: LandingData
    stores: Stores
}): ReactElement {
    const t = getTranslator()
    return (
        <>
            <Hero stores={stores} />
            <CashbackStrip cashbacks={data.cashbacks} />
            <Features />
            <PaymentSolutions />
            <Showcase stores={stores} />
            {data.faqs.length > 0 && (
                <section aria-labelledby="sss" className="py-8">
                    <h2 className="mb-6 text-2xl font-semibold" id="sss">
                        {t('landing.faqs')}
                    </h2>
                    <Faqs faqs={data.faqs} limit={HOME_FAQS} />
                </section>
            )}
        </>
    )
}
