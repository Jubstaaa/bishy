'use client'

import type { ReactElement, ReactNode } from 'react'

import { domAnimation, LazyMotion, m, MotionConfig } from 'motion/react'

const TAGS = { div: m.div, h1: m.h1 } as const

export function BlurIn({
    as = 'div',
    children,
    className,
    delay,
    duration,
    offset,
}: {
    as?: keyof typeof TAGS
    children: ReactNode
    className: string
    delay: number
    duration: number
    offset: { x: number } | { y: number }
}): ReactElement {
    const Tag = TAGS[as]
    return (
        <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation}>
                <Tag
                    animate={{ filter: 'blur(0px)', opacity: 1, x: 0, y: 0 }}
                    className={className}
                    initial={{
                        filter: 'blur(16px)',
                        opacity: 0,
                        x: 0,
                        y: 0,
                        ...offset,
                    }}
                    transition={{ bounce: 0, delay, duration, type: 'spring' }}>
                    {children}
                </Tag>
            </LazyMotion>
        </MotionConfig>
    )
}
