import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import type { Faq } from '@/lib/apiTypes'

import { FaqList } from '@/features/faq/FaqList'

type Entry = Pick<Faq, 'answer' | 'id' | 'question'>

export function Faqs({ faqs }: { faqs: readonly Entry[] }): ReactElement {
    const t = getTranslator()
    return (
        <section className="container mx-auto w-full px-4 md:px-8">
            <div className="mx-auto flex w-full flex-col gap-6">
                <h2 className="text-3xl leading-7">
                    <span className="inline-block md:hidden">
                        {t('landing.faqs')}
                    </span>
                    <span className="hidden font-semibold md:inline-block">
                        {t('faq.title')}
                    </span>
                </h2>
                <FaqList faqs={faqs} />
            </div>
        </section>
    )
}
