'use client'

import type { CSSProperties, ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'
import { useInView } from 'react-intersection-observer'

import { NEAR_VIEWPORT } from '@/lib/nearViewport'

const ScrollFadeMotion = lazy(() =>
    import('@/features/landing/ScrollFadeMotion').then(module => ({
        default: module.ScrollFadeMotion,
    }))
)

const STATIC = { '--fade': 0 } as CSSProperties

export function ScrollFade(props: {
    children: ReactNode
    className: string
}): ReactElement {
    const { inView, ref } = useInView(NEAR_VIEWPORT)
    const fallback = (
        <p className={props.className} ref={ref} style={STATIC}>
            {props.children}
        </p>
    )
    return inView ? (
        <Suspense fallback={fallback}>
            <ScrollFadeMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
