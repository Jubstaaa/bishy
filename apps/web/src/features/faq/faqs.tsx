import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@bishy/ui/components/accordion'

import type { Faq } from '@/lib/api-types'

import { SECTION_TITLE } from '@/components/layout/surfaces'

type Entry = Pick<Faq, 'answer' | 'id' | 'question'>

export function Faqs({
    faqs,
    locale,
}: {
    faqs: readonly Entry[]
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    return (
        <section className="container mx-auto w-full px-4 md:px-8">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
                <h2 className={`${SECTION_TITLE} text-center`}>
                    {t('faq.title')}
                </h2>
                <Accordion
                    className="flex flex-col gap-3"
                    collapsible
                    type="single">
                    {faqs.map(faq => (
                        <AccordionItem
                            className="rounded-2xl border border-border bg-card px-6 whitespace-pre-line transition-colors last:border-b hover:border-glow/30 data-[state=open]:border-glow/40"
                            key={faq.id}
                            value={faq.id}>
                            <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
