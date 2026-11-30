'use client'

import type { ReactElement } from 'react'

import { Accordion } from '@heroui/react'

import type { Faq } from '@/lib/apiTypes'

type Entry = Pick<Faq, 'answer' | 'id' | 'question'>

export function FaqAccordion({
    faqs,
}: {
    faqs: readonly Entry[]
}): ReactElement {
    return (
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
    )
}
