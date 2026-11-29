import './globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'

import { ConsentBanner } from '@/components/ConsentBanner'
import { JsonLd } from '@/components/JsonLd'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { getEnv } from '@/env'
import { mavenPro, mavenProExt } from '@/fonts'
import { organizationJsonLd, websiteJsonLd } from '@/lib/jsonld'
import { rootMetadata } from '@/lib/metadata'

export function generateMetadata(): Metadata {
    return rootMetadata(getEnv())
}

export const viewport: Viewport = {
    colorScheme: 'light',
    themeColor: '#088cff',
}

export default function RootLayout({
    children,
}: {
    children: ReactNode
}): ReactElement {
    const env = getEnv()
    const t = getTranslator()
    return (
        <html
            className={`${mavenPro.variable} ${mavenProExt.variable}`}
            lang="tr">
            <body className="bg-background text-foreground font-sans antialiased">
                <a
                    className="bg-accent text-accent-foreground sr-only z-50 rounded-lg px-4 py-3 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
                    href="#main">
                    {t('nav.skip')}
                </a>
                <SiteHeader />
                <main className="mx-auto max-w-5xl px-4" id="main">
                    {children}
                </main>
                <SiteFooter />
                <ConsentBanner
                    analyticsToken={env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN}
                />
                <JsonLd data={organizationJsonLd(env)} />
                <JsonLd data={websiteJsonLd(env)} />
            </body>
        </html>
    )
}
