'use client'

import type { ReactElement } from 'react'

import {
    Button,
    Disclosure,
    DisclosureGroup,
    DisclosurePanel,
    Heading,
} from 'react-aria-components'

import type { Faq } from '@/lib/apiTypes'

type Entry = Pick<Faq, 'answer' | 'id' | 'question'>

export function FaqAccordion({
    faqs,
}: {
    faqs: readonly Entry[]
}): ReactElement {
    return (
        <DisclosureGroup className="flex flex-col gap-3">
            {faqs.map(faq => (
                <Disclosure
                    className="bg-tertiary hover:bg-quaternary/50 rounded-xl px-6 whitespace-pre-line"
                    id={faq.id}
                    key={faq.id}>
                    <Heading>
                        <Button
                            className="text-ui-primary outline-brand flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left font-medium focus-visible:outline-2"
                            slot="trigger">
                            {faq.question}
                            <span
                                aria-hidden
                                className="icon-[lucide--plus] size-6 shrink-0 transition-transform duration-200 in-data-expanded:rotate-45"
                            />
                        </Button>
                    </Heading>
                    <DisclosurePanel className="text-tertiary pb-6 text-base">
                        {faq.answer}
                    </DisclosurePanel>
                </Disclosure>
            ))}
        </DisclosureGroup>
    )
}
