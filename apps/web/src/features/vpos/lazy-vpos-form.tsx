'use client'

import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import dynamic from 'next/dynamic'
import { useInView } from 'react-intersection-observer'

import { GLASS_PANEL } from '@/components/layout/surfaces'

const VposForm = dynamic(
    () => import('@/features/vpos/vpos-form').then(module => module.VposForm),
    { ssr: false }
)

const NEAR_FORM = { rootMargin: '600px', triggerOnce: true }

export function LazyVposForm({
    apiUrl,
    locale,
    title,
}: {
    apiUrl: string
    locale: Locale
    title: string
}): ReactElement {
    const { inView, ref } = useInView(NEAR_FORM)
    return (
        <section
            aria-labelledby="form-title"
            className={`${GLASS_PANEL} relative mx-auto w-full max-w-3xl scroll-mt-28 p-6 md:p-12`}
            id="form">
            <h2
                className="mb-8 text-3xl font-semibold tracking-tight lg:text-4xl"
                id="form-title">
                {title}
            </h2>
            <div className="min-h-[640px]" ref={ref}>
                {inView ? <VposForm apiUrl={apiUrl} locale={locale} /> : null}
            </div>
        </section>
    )
}
