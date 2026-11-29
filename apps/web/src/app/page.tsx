import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { JsonLd } from '@/components/JsonLd'
import { Landing } from '@/components/Landing'
import { getEnv } from '@/env'
import { mobileApplicationJsonLd } from '@/lib/jsonld'
import { loadCashbacks, loadFaqs } from '@/lib/landing'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({ path: '/' })

export default async function HomePage(): Promise<ReactElement> {
    const env = getEnv()
    const [cashbacks, faqs] = await Promise.all([
        loadCashbacks(env.API_URL),
        loadFaqs(env.API_URL),
    ])
    return (
        <>
            <Landing data={{ cashbacks, faqs }} />
            <JsonLd data={mobileApplicationJsonLd()} />
        </>
    )
}
