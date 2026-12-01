'use client'

import type { ReactElement } from 'react'

import dynamic from 'next/dynamic'
import { useInView } from 'react-intersection-observer'

const VposForm = dynamic(
    () => import('@/features/vpos/VposForm').then(module => module.VposForm),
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
        <section aria-labelledby="form-title" className="w-full" id="form">
            <h2 className="mb-6 text-xl leading-7 font-medium" id="form-title">
                {title}
            </h2>
            <div className="min-h-[640px]" ref={ref}>
                {inView ? <VposForm apiUrl={apiUrl} /> : null}
            </div>
        </section>
    )
}
