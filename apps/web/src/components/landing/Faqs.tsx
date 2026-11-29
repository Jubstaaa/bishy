import type { Faq } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { card } from '@/components/styles'

export function Faqs({ faqs }: { faqs: readonly Faq[] }): null | ReactElement {
    const t = getTranslator()
    if (faqs.length === 0) {
        return null
    }
    return (
        <section aria-labelledby="sss" className="py-8">
            <h2 className="mb-6 text-2xl font-semibold" id="sss">
                {t('landing.faqs')}
            </h2>
            <div className="space-y-3">
                {faqs.map(faq => (
                    <details className={card.base()} key={faq.id}>
                        <summary className="cursor-pointer font-medium">
                            {faq.question}
                        </summary>
                        <p className="mt-2">{faq.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    )
}
