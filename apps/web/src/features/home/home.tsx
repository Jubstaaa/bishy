import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import type { Cashback, Faq } from '@/lib/api-types'

import { toBrands } from '@/features/home/brands'
import { CashbackFeature } from '@/features/home/cashback-feature'
import { DownloadCta } from '@/features/home/download-cta'
import { HomeFaqs } from '@/features/home/home-faqs'
import { MerchantContent } from '@/features/home/merchant-content'
import { WalletFeatures } from '@/features/home/wallet-features'
import { HomeStory } from '@/features/story/home-story'

const FAQ_LIMIT = 5

export interface HomeData {
    cashbacks: readonly Cashback[]
    faqs: readonly Faq[]
}

export function Home({
    data,
    locale,
}: {
    data: HomeData
    locale: Locale
}): ReactElement {
    const brands = toBrands(data.cashbacks, locale)
    return (
        <>
            <HomeStory cashbacks={data.cashbacks} locale={locale} />
            <CashbackFeature brands={brands} locale={locale} />
            <WalletFeatures locale={locale} />
            <MerchantContent locale={locale} />
            <HomeFaqs faqs={data.faqs.slice(0, FAQ_LIMIT)} locale={locale} />
            <DownloadCta locale={locale} />
        </>
    )
}
