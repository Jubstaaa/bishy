'use client'

import type { ReactElement } from 'react'

import { lazy, Suspense } from 'react'
import { useInView } from 'react-intersection-observer'

import { NEAR_VIEWPORT } from '@/lib/nearViewport'

const DragIconMotion = lazy(() =>
    import('@/features/landing/DragIconMotion').then(module => ({
        default: module.DragIconMotion,
    }))
)

export function DragIcon({ icon }: { icon: string }): ReactElement {
    const { inView, ref } = useInView(NEAR_VIEWPORT)
    const fallback = (
        <div className="cursor-grab" ref={ref}>
            <span
                aria-hidden
                className={`${icon} text-brand-secondary pointer-events-none block size-14 -rotate-12`}
            />
        </div>
    )
    return inView ? (
        <Suspense fallback={fallback}>
            <DragIconMotion icon={icon} />
        </Suspense>
    ) : (
        fallback
    )
}
