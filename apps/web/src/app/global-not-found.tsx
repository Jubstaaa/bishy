import './globals.css'

import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { PageHeader } from '@/components/layout/page-header'
import { SiteShell, siteViewport } from '@/components/layout/site-shell'

const t = getTranslator('tr')

export const metadata: Metadata = {
    robots: { follow: false, index: false },
    title: t('notFound.title'),
}

export const viewport = siteViewport

export default function GlobalNotFound(): ReactElement {
    return (
        <SiteShell locale="tr">
            <section className="flex flex-col items-center gap-8 py-16">
                <PageHeader
                    description={t('notFound.description')}
                    title={t('notFound.title')}
                />
                <Button
                    asChild
                    className="h-12 rounded-xl px-6 text-base"
                    size="lg">
                    <Link href="/">{t('notFound.back')}</Link>
                </Button>
            </section>
        </SiteShell>
    )
}
