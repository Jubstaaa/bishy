import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

import { primaryAction } from '@/components/styles'

export function Hero(): ReactElement {
    const t = getTranslator()
    return (
        <section className="py-16">
            <h1 className="text-4xl font-bold">{t('home.title')}</h1>
            <p className="text-muted mt-4 max-w-2xl text-lg">
                {t('home.subtitle')}
            </p>
            <Link
                className={`${primaryAction} mt-8 inline-flex`}
                href="/iletisim">
                {t('home.cta')}
            </Link>
        </section>
    )
}
