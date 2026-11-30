import appStore from 'app-store-scraper'
import googlePlay from 'google-play-scraper'

import { SITE_SETTINGS } from '@/config/siteSettings'

export interface StoreReview {
    id: string
    source: 'appStore' | 'googlePlay'
    text: string
    title: string
    userName: string
}

const FIVE_STARS = 5
const COUNTRY = 'tr'
const LANG = 'tr'

export async function fetchStoreReviews(): Promise<StoreReview[]> {
    const results = await Promise.allSettled([
        fetchAppStore(),
        fetchGooglePlay(),
    ])
    return results.flatMap(result =>
        result.status === 'fulfilled' ? result.value : []
    )
}

async function fetchAppStore(): Promise<StoreReview[]> {
    const reviews = await appStore.reviews({
        country: COUNTRY,
        id: SITE_SETTINGS.storeIds.appStore,
        lang: LANG,
        page: 1,
        sort: appStore.sort.HELPFUL,
    })
    return reviews
        .filter(review => review.score === FIVE_STARS)
        .map(review => ({
            id: `appStore-${review.id}`,
            source: 'appStore',
            text: review.text,
            title: review.title,
            userName: review.userName,
        }))
}

async function fetchGooglePlay(): Promise<StoreReview[]> {
    const { data } = await googlePlay.reviews({
        appId: SITE_SETTINGS.storeIds.playStore,
        country: COUNTRY,
        lang: LANG,
    })
    return data
        .filter(review => review.score === FIVE_STARS)
        .map(review => ({
            id: `googlePlay-${review.id}`,
            source: 'googlePlay',
            text: review.text,
            title: review.title,
            userName: review.userName,
        }))
}
