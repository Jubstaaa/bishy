'use client'

import type { ReactElement } from 'react'

import { lazy, Suspense } from 'react'

import type { Faq } from '@/lib/apiTypes'

import { useHydrated } from '@/lib/useHydrated'

type Entry = Pick<Faq, 'answer' | 'id' | 'question'>

const FaqAccordion = lazy(() =>
    import('@/features/faq/FaqAccordion').then(module => ({
        default: module.FaqAccordion,
    }))
)

export function FaqList({ faqs }: { faqs: readonly Entry[] }): ReactElement {
    const fallback = (
        <ul className="flex flex-col gap-3">
            {faqs.map(faq => (
                <li
                    className="bg-default-100 rounded-xl px-6 whitespace-pre-line"
                    key={faq.id}>
                    <p className="text-foreground flex items-center justify-between py-6 font-medium">
                        {faq.question}
                        <span
                            aria-hidden
                            className="icon-[lucide--plus] size-6"
                        />
                    </p>
                    <p hidden>{faq.answer}</p>
                </li>
            ))}
        </ul>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <FaqAccordion faqs={faqs} />
        </Suspense>
    ) : (
        fallback
    )
}
