import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@bishy/ui/components/accordion'
import Link from 'next/link'

import type { Faq } from '@/lib/api-types'

import { localePath } from '@/i18n/locale-path'

type Entry = Pick<Faq, 'answer' | 'id' | 'question'>

export function HomeFaqs({
    faqs,
    locale,
}: {
    faqs: readonly Entry[]
    locale: Locale
}): null | ReactElement {
    const t = getTranslator(locale)
    if (faqs.length === 0) return null
    return (
        <section aria-labelledby="faq-title">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:gap-6">
                <div className="space-y-6">
                    <h2
                        className="max-w-sm text-4xl font-medium tracking-tight text-balance"
                        id="faq-title">
                        {t('home.faq.title')}
                    </h2>
                    <Link
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary-ink hover:underline"
                        href={localePath(locale, '/faq')}>
                        {t('home.faq.all')}
                        <span
                            aria-hidden
                            className="icon-[lucide--chevron-right] size-4"
                        />
                    </Link>
                </div>
                <div>
                    <Accordion className="w-full" collapsible type="single">
                        {faqs.map(faq => (
                            <AccordionItem
                                className="border-dashed"
                                key={faq.id}
                                value={faq.id}>
                                <AccordionTrigger className="text-base hover:no-underline">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-base whitespace-pre-line text-muted-foreground">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                    <p className="mt-6 text-muted-foreground">
                        {t('home.faq.more')}{' '}
                        <Link
                            className="font-medium text-primary-ink hover:underline"
                            href={localePath(locale, '/iletisim')}>
                            {t('home.faq.contact')}
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}
