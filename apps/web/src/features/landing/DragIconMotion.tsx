'use client'

import type { ReactElement } from 'react'

import { LazyMotion, m, MotionConfig } from 'motion/react'

const SNAP_BACK = { damping: 20, stiffness: 300, type: 'spring' } as const

export function DragIconMotion({ icon }: { icon: string }): ReactElement {
    return (
        <MotionConfig reducedMotion="user">
            <LazyMotion features={loadFeatures}>
                <m.div
                    className="cursor-grab"
                    drag
                    dragConstraints={{
                        bottom: 10,
                        left: -10,
                        right: 10,
                        top: -10,
                    }}
                    dragElastic={0.2}
                    dragSnapToOrigin
                    transition={SNAP_BACK}>
                    <span
                        aria-hidden
                        className={`${icon} text-brand-secondary pointer-events-none block size-14 -rotate-12`}
                    />
                </m.div>
            </LazyMotion>
        </MotionConfig>
    )
}

const loadFeatures = () => import('motion/react').then(module => module.domMax)
