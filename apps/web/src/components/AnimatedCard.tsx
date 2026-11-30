'use client'

import type { ReactElement, ReactNode } from 'react'

import {
    domAnimation,
    LazyMotion,
    m,
    MotionConfig,
    type Transition,
} from 'motion/react'
import Link from 'next/link'

import { card } from '@/components/styles'

const REVEAL: Transition = { duration: 0.5, ease: [0.23, 1, 0.32, 1] }

export function AnimatedCard({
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
    const classes = card.base({
        className: `h-full w-full overflow-hidden ${cardClassName ?? ''}`,
    })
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
                    {href ? (
                        <Link className={classes} href={href}>
                            {children}
                        </Link>
                    ) : (
                        <div className={classes}>{children}</div>
                    )}
                </m.div>
            </LazyMotion>
        </MotionConfig>
    )
}
