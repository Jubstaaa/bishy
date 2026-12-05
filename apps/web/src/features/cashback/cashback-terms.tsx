import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { SECTION_TITLE, SURFACE_CARD } from '@/components/layout/surfaces'

const TERMS = [
    'minimum',
    'brands',
    'virtualCard',
    'refund',
    'end',
    'cancel',
] as const

export function CashbackTerms(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="terms"
            className="container mx-auto px-4 md:px-8">
            <h2 className={`${SECTION_TITLE} mb-10 text-center`} id="terms">
                {t('cashback.terms.title')}
            </h2>
            <div className={`${SURFACE_CARD} mx-auto max-w-3xl p-8 lg:p-10`}>
                <ul className="flex list-disc flex-col gap-4 pl-5 marker:text-glow">
                    {TERMS.map(key => (
                        <li className="text-muted-foreground" key={key}>
                            {t(`cashback.terms.items.${key}`)}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
