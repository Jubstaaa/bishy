import './globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'
import { THEME_BOOT_SCRIPT } from '@bishy/ui/theme-boot'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { JsonLd } from '@/components/seo/JsonLd'
import { getEnv } from '@/env'
import { ConsentBanner } from '@/features/consent/ConsentBanner'
import { MetaPixel } from '@/features/consent/MetaPixel'
import { mavenPro, mavenProExt } from '@/fonts'
import { organizationJsonLd, websiteJsonLd } from '@/lib/jsonld'
import { rootMetadata } from '@/lib/metadata'

export function generateMetadata(): Metadata {
    return rootMetadata(getEnv())
}

export const viewport: Viewport = {
    colorScheme: 'light dark',
    themeColor: [
        { color: '#ffffff', media: '(prefers-color-scheme: light)' },
        { color: '#000000', media: '(prefers-color-scheme: dark)' },
    ],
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
            lang="tr"
            suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }}
                />
            </head>
            <body className="bg-background text-foreground font-sans antialiased">
                <a
                    className="bg-accent text-accent-foreground sr-only z-50 rounded-lg px-4 py-3 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
                    href="#main">
                    {t('nav.skip')}
                </a>
                <div className="bg-background relative h-full min-h-dvh w-full">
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
