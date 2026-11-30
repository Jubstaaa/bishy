'use client'

import type { ReactElement } from 'react'

import { lazy, Suspense } from 'react'

import { useHydrated } from '@/lib/useHydrated'

const DragIconMotion = lazy(() =>
    import('@/components/landing/DragIconMotion').then(module => ({
        default: module.DragIconMotion,
    }))
)

export function DragIcon({ icon }: { icon: string }): ReactElement {
    const fallback = (
        <div className="cursor-grab">
            <span
                aria-hidden
                className={`${icon} text-accent pointer-events-none block size-14 -rotate-12`}
            />
        </div>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <DragIconMotion icon={icon} />
        </Suspense>
    ) : (
        fallback
    )
}
