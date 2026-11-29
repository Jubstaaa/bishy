'use client'

import { getTranslator } from '@bishy/i18n'
import dynamic from 'next/dynamic'
import { type ReactElement, useEffect, useRef, useState } from 'react'

const VposForm = dynamic(
    () => import('@/components/VposForm').then(module => module.VposForm),
    { ssr: false }
)

const PRELOAD_DISTANCE = '600px'

export function LazyVposForm({ siteKey }: { siteKey: string }): ReactElement {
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
        <section aria-labelledby="form-title" className="py-12" id="form">
            <h2 className="mb-6 text-3xl font-bold" id="form-title">
                {t('vpos.form.title')}
            </h2>
            <div className="min-h-[640px]" ref={anchor}>
                {near ? <VposForm siteKey={siteKey} /> : null}
            </div>
        </section>
    )
}
