'use client'

import type { CSSProperties, ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'

import { CardSurface } from '@/components/motion/CardSurface'
import { useHydrated } from '@/lib/useHydrated'

const AnimatedCardMotion = lazy(() =>
    import('@/components/motion/AnimatedCardMotion').then(module => ({
        default: module.AnimatedCardMotion,
    }))
)

const HIDDEN: CSSProperties = {
    opacity: 0,
    transform: 'translateY(40px) scale(0.95)',
}

export function AnimatedCard(props: {
    cardClassName?: string
    children: ReactNode
    className?: string
    href?: string
    reveal?: boolean
}): ReactElement {
    const { cardClassName, children, className, href, reveal = true } = props
    const fallback = (
        <div className={className} style={reveal ? HIDDEN : undefined}>
            <CardSurface cardClassName={cardClassName} href={href}>
                {children}
            </CardSurface>
        </div>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <AnimatedCardMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
