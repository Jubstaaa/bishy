'use client'

import type { Faq } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Accordion } from '@heroui/react'

type Entry = Pick<Faq, 'answer' | 'id' | 'question'>

export function Faqs({ faqs }: { faqs: readonly Entry[] }): ReactElement {
    const t = getTranslator()
    return (
        <section className="container mx-auto w-full px-4 lg:px-0">
            <div className="mx-auto flex w-full flex-col gap-6">
                <h2 className="text-3xl leading-7">
                    <span className="inline-block md:hidden">
                        {t('landing.faqs')}
                    </span>
                    <span className="hidden font-semibold md:inline-block">
                        {t('faq.title')}
                    </span>
                </h2>
                <Accordion className="gap-3 px-0" hideSeparator>
                    {faqs.map(faq => (
                        <Accordion.Item
                            className="bg-default-100 hover:bg-default-200/50 rounded-xl px-6 whitespace-pre-line"
                            key={faq.id}>
                            <Accordion.Heading>
                                <Accordion.Trigger className="text-foreground py-6 font-medium">
                                    {faq.question}
                                    <Accordion.Indicator>
                                        <span
                                            aria-hidden
                                            className="icon-[lucide--plus] size-6"
                                        />
                                    </Accordion.Indicator>
                                </Accordion.Trigger>
                            </Accordion.Heading>
                            <Accordion.Panel>
                                <Accordion.Body className="text-default-500 pt-0 pb-6 text-base">
                                    {faq.answer}
                                </Accordion.Body>
                            </Accordion.Panel>
                        </Accordion.Item>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
