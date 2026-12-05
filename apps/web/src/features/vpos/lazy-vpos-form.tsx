'use client'

import type { ReactElement } from 'react'

import dynamic from 'next/dynamic'
import { useInView } from 'react-intersection-observer'

const VposForm = dynamic(
    () => import('@/features/vpos/vpos-form').then(module => module.VposForm),
    { ssr: false }
)

const NEAR_FORM = { rootMargin: '600px', triggerOnce: true }

export function LazyVposForm({
    apiUrl,
    title,
}: {
    apiUrl: string
    title: string
}): ReactElement {
    const { inView, ref } = useInView(NEAR_FORM)
    return (
        <section
            aria-labelledby="form-title"
            className="relative mx-auto w-full max-w-3xl scroll-mt-28 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-[0_40px_120px_-40px] shadow-brand/50 backdrop-blur-xl md:p-12"
            id="form">
            <h2
                className="mb-8 text-3xl font-semibold tracking-tight lg:text-4xl"
                id="form-title">
                {title}
            </h2>
            <div className="min-h-[640px]" ref={ref}>
                {inView ? <VposForm apiUrl={apiUrl} /> : null}
            </div>
        </section>
    )
}
