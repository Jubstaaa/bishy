'use client'

import type { CSSProperties, ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'

import { useHydrated } from '@/lib/useHydrated'

const ScrollFadeMotion = lazy(() =>
    import('@/components/landing/ScrollFadeMotion').then(module => ({
        default: module.ScrollFadeMotion,
    }))
)

const STATIC = { '--fade': 0 } as CSSProperties

export function ScrollFade(props: {
    children: ReactNode
    className: string
}): ReactElement {
    const fallback = (
        <p className={props.className} style={STATIC}>
            {props.children}
        </p>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <ScrollFadeMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
