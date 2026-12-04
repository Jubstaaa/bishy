import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { PageHeader } from '@/components/layout/page-header'

export default function NotFound(): ReactElement {
    const t = getTranslator()
    return (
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
    )
}
