'use client'

import type { ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'

import { useHydrated } from '@/lib/useHydrated'

const SecurityStageMotion = lazy(() =>
    import('@/components/landing/SecurityStageMotion').then(module => ({
        default: module.SecurityStageMotion,
    }))
)

const INITIAL = { opacity: 0.3, transform: 'scale(0.3)' }

export function SecurityStage(props: {
    children: ReactNode
    lock: ReactNode
}): ReactElement {
    const { children, lock } = props
    const fallback = (
        <div className="pt-[20dvh]">
            <div className="relative mx-auto max-w-3xl" style={INITIAL}>
                {lock}
                <div className="absolute top-1/2 left-1/2 flex h-full w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-4 text-center lg:top-2/3 lg:w-[150%] lg:gap-8">
                    {children}
                </div>
            </div>
        </div>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <SecurityStageMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
