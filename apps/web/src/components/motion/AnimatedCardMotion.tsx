'use client'

import type { ReactElement, ReactNode } from 'react'

import {
    domAnimation,
    LazyMotion,
    m,
    MotionConfig,
    type Transition,
} from 'motion/react'

import { CardSurface } from '@/components/motion/CardSurface'

const REVEAL: Transition = { duration: 0.5, ease: [0.23, 1, 0.32, 1] }

export function AnimatedCardMotion({
    cardClassName,
    children,
    className,
    href,
    reveal = true,
}: {
    cardClassName?: string
    children: ReactNode
    className?: string
    href?: string
    reveal?: boolean
}): ReactElement {
    return (
        <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation}>
                <m.div
                    className={className}
                    initial={
                        reveal ? { opacity: 0, scale: 0.95, y: 40 } : false
                    }
                    transition={REVEAL}
                    viewport={{
                        amount: 0.2,
                        margin: '-100px 0px -100px 0px',
                        once: true,
                    }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    whileTap={
                        href
                            ? { scale: 0.98, transition: { duration: 0.1 } }
                            : undefined
                    }>
                    <CardSurface cardClassName={cardClassName} href={href}>
                        {children}
                    </CardSurface>
                </m.div>
            </LazyMotion>
        </MotionConfig>
    )
}
