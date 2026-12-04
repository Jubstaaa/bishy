import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

import { primaryAction } from '@/components/variants'

export default function NotFound(): ReactElement {
    const t = getTranslator()
    return (
        <section className="py-16">
            <h1 className="text-3xl font-bold">{t('notFound.title')}</h1>
            <p className="text-tertiary mt-4">{t('notFound.description')}</p>
            <Link className={`${primaryAction} mt-8 inline-flex`} href="/">
                {t('notFound.back')}
            </Link>
        </section>
    )
}
