'use client'

import type { CSSProperties, ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'
import { useInView } from 'react-intersection-observer'

import { NEAR_VIEWPORT } from '@/lib/nearViewport'

const AnimatedCardMotion = lazy(() =>
    import('@/components/motion/AnimatedCardMotion').then(module => ({
        default: module.AnimatedCardMotion,
    }))
)

const HIDDEN: CSSProperties = {
    opacity: 0,
    transform: 'translateY(40px) scale(0.95)',
}

export interface RevealProps {
    children: ReactNode
    className?: string
    pressable: boolean
    reveal: boolean
}

export function AnimatedCardReveal(props: RevealProps): ReactElement {
    const { children, className, reveal } = props
    const { inView, ref } = useInView(NEAR_VIEWPORT)
    const fallback = (
        <div
            className={className}
            ref={ref}
            style={reveal ? HIDDEN : undefined}>
            {children}
        </div>
    )
    return inView ? (
        <Suspense fallback={fallback}>
            <AnimatedCardMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
