'use client'

import { getTranslator } from '@bishy/i18n'
import dynamic from 'next/dynamic'
import { type ReactElement, useEffect, useRef, useState } from 'react'

const VposForm = dynamic(
    () => import('@/features/vpos/VposForm').then(module => module.VposForm),
    { ssr: false }
)

const PRELOAD_DISTANCE = '600px'

export function LazyVposForm({ apiUrl }: { apiUrl: string }): ReactElement {
    const t = getTranslator()
    const anchor = useRef<HTMLDivElement>(null)
    const [near, setNear] = useState(false)

    useEffect(() => {
        const node = anchor.current
        if (node === null) {
            return
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting === true) {
                    setNear(true)
                    observer.disconnect()
                }
            },
            { rootMargin: PRELOAD_DISTANCE }
        )
        observer.observe(node)
        return () => {
            observer.disconnect()
        }
    }, [])

    return (
        <section aria-labelledby="form-title" className="w-full" id="form">
            <h2 className="mb-6 text-xl leading-7 font-medium" id="form-title">
                {t('vpos.form.title')}
            </h2>
            <div className="min-h-[640px]" ref={anchor}>
                {near ? <VposForm apiUrl={apiUrl} /> : null}
            </div>
        </section>
    )
}
