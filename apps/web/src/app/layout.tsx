import './globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'

import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { ConsentBanner } from '@/features/consent/consent-banner'
import { MetaPixel } from '@/features/consent/meta-pixel'
import { mavenPro, mavenProExt } from '@/fonts'
import { organizationJsonLd, websiteJsonLd } from '@/lib/jsonld'
import { rootMetadata } from '@/lib/metadata'

export function generateMetadata(): Metadata {
    return rootMetadata(getEnv())
}

export const viewport: Viewport = {
    colorScheme: 'light',
    themeColor: '#ffffff',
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
            <body>
                <a
                    className="sr-only z-50 bg-primary text-primary-foreground rounded-lg px-4 py-3 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
                    href="#main">
                    {t('nav.skip')}
                </a>
                <div className="relative h-full min-h-dvh w-full">
                    <SiteHeader />
                    <div className="flex h-full w-full flex-col gap-20 py-1 md:gap-40">
                        <main
                            className="flex flex-col gap-20 md:gap-40"
                            id="main">
                            {children}
                        </main>
                        <SiteFooter />
                    </div>
                </div>
                <ConsentBanner />
                <MetaPixel />
                <JsonLd data={organizationJsonLd(env)} />
                <JsonLd data={websiteJsonLd(env)} />
            </body>
        </html>
    )
}
