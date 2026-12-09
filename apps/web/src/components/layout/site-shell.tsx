import type { Locale } from '@bishy/i18n'
import type { Viewport } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { ThemeProvider } from 'next-themes'

import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { ConsentBanner } from '@/features/consent/consent-banner'
import { MetaPixel } from '@/features/consent/meta-pixel'
import { geist, geistExt } from '@/fonts'
import { organizationJsonLd, websiteJsonLd } from '@/lib/jsonld'

export const siteViewport: Viewport = {
    colorScheme: 'light dark',
    themeColor: [
        { color: '#f7f9fc', media: '(prefers-color-scheme: light)' },
        { color: '#0a1222', media: '(prefers-color-scheme: dark)' },
    ],
}

export function SiteShell({
    children,
    locale,
}: {
    children: ReactNode
    locale: Locale
}): ReactElement {
    const env = getEnv()
    const t = getTranslator(locale)
    return (
        <html
            className={`${geist.variable} ${geistExt.variable}`}
            lang={locale}
            suppressHydrationWarning>
            <body>
                <ThemeProvider attribute="class" disableTransitionOnChange>
                    <a
                        className="sr-only z-50 bg-primary text-primary-foreground rounded-lg px-4 py-3 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
                        href="#main">
                        {t('nav.skip')}
                    </a>
                    <div className="relative h-full min-h-dvh w-full">
                        <SiteHeader locale={locale} />
                        <div className="flex h-full w-full flex-col gap-20 py-1 md:gap-40">
                            <main
                                className="flex flex-col gap-20 md:gap-40"
                                id="main">
                                {children}
                            </main>
                            <SiteFooter locale={locale} />
                        </div>
                    </div>
                    <ConsentBanner locale={locale} />
                    <MetaPixel />
                    <JsonLd data={organizationJsonLd(env)} />
                    <JsonLd data={websiteJsonLd(env, locale)} />
                </ThemeProvider>
            </body>
        </html>
    )
}
