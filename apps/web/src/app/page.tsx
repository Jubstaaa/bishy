import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { Home } from '@/features/home/home'
import { mobileApplicationJsonLd } from '@/lib/jsonld'
import { loadCashbacks } from '@/lib/loaders'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({ path: '/' })

export default async function HomePage(): Promise<ReactElement> {
    const env = getEnv()
    const cashbacks = await loadCashbacks(env.API_URL)
    return (
        <>
            <Home data={{ cashbacks }} />
            <JsonLd data={mobileApplicationJsonLd()} />
        </>
    )
}
