import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { JsonLd } from '@/components/JsonLd'
import { Landing } from '@/components/Landing'
import { getEnv } from '@/env'
import { mobileApplicationJsonLd } from '@/lib/jsonld'
import { loadCashbacks } from '@/lib/landing'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({ path: '/' })

export default async function HomePage(): Promise<ReactElement> {
    const env = getEnv()
    const cashbacks = await loadCashbacks(env.API_URL)
    return (
        <>
            <Landing data={{ cashbacks }} />
            <JsonLd data={mobileApplicationJsonLd()} />
        </>
    )
}
