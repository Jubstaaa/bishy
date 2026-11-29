import type { Faq } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

import { card, primaryAction } from '@/components/styles'

export function Faqs({
    faqs,
    limit,
}: {
    faqs: readonly Pick<Faq, 'answer' | 'id' | 'question'>[]
    limit?: number
}): null | ReactElement {
    const t = getTranslator()
    if (faqs.length === 0) {
        return null
    }
    const shown = limit === undefined ? faqs : faqs.slice(0, limit)
    return (
        <div className="space-y-3">
            {shown.map(faq => (
                <details className={card.base()} key={faq.id}>
                    <summary className="cursor-pointer font-medium">
                        {faq.question}
                    </summary>
                    <p className="mt-2 whitespace-pre-line">{faq.answer}</p>
                </details>
            ))}
            {shown.length < faqs.length && (
                <Link className={primaryAction} href="/faq">
                    {t('home.more')}
                </Link>
            )}
        </div>
    )
}
