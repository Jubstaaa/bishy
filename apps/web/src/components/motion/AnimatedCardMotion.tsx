'use client'

import type { ReactElement, ReactNode } from 'react'

import {
    domAnimation,
    LazyMotion,
    m,
    MotionConfig,
    type Transition,
} from 'motion/react'

export interface RevealProps {
    children: ReactNode
    className?: string
    pressable: boolean
    reveal: boolean
}

const REVEAL: Transition = { duration: 0.5, ease: [0.23, 1, 0.32, 1] }

export function AnimatedCardMotion({
    children,
    className,
    pressable,
    reveal,
}: RevealProps): ReactElement {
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
                        pressable
                            ? { scale: 0.98, transition: { duration: 0.1 } }
                            : undefined
                    }>
                    {children}
                </m.div>
            </LazyMotion>
        </MotionConfig>
    )
}
