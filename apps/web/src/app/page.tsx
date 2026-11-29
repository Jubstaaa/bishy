import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { JsonLd } from '@/components/JsonLd'
import { Landing } from '@/components/Landing'
import { getEnv } from '@/env'
import { faqPageJsonLd, mobileApplicationJsonLd } from '@/lib/jsonld'
import { loadLanding } from '@/lib/landing'
import { pageMetadata } from '@/lib/metadata'

export const revalidate = 300

export const metadata: Metadata = pageMetadata({ path: '/' })

export default async function HomePage(): Promise<ReactElement> {
    const env = getEnv()
    const data = await loadLanding(env.API_URL)
    const faq = faqPageJsonLd(data.faqs)
    const app = mobileApplicationJsonLd(env)
    return (
        <>
            <Landing data={data} />
            {faq ? <JsonLd data={faq} /> : null}
            {app ? <JsonLd data={app} /> : null}
        </>
    )
}
