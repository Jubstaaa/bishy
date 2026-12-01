'use client'

import { readTheme } from '@bishy/ui/theme-preference'
import {
    domAnimation,
    LazyMotion,
    m,
    useMotionValueEvent,
    useScroll,
    useTransform,
} from 'motion/react'
import { type ReactElement, type ReactNode, useRef } from 'react'

const GROW = [0.3, 1]

export function SecurityStageMotion({
    children,
    lock,
}: {
    children: ReactNode
    lock: ReactNode
}): ReactElement {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        offset: ['start center', 'end start'],
        target: ref,
    })
    const scale = useTransform(scrollYProgress, [0, 0.5], GROW)
    const opacity = useTransform(scrollYProgress, [0, 0.5], GROW)
    useMotionValueEvent(scrollYProgress, 'change', progress => {
        document.documentElement.dataset.theme =
            progress > 0 ? 'dark' : readTheme()
    })
    return (
        <div className="pt-[20dvh]" ref={ref}>
            <LazyMotion features={domAnimation}>
                <m.div
                    className="relative mx-auto max-w-3xl"
                    style={{ opacity, scale }}>
                    {lock}
                    <div className="absolute top-1/2 left-1/2 flex h-full w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-4 text-center lg:top-2/3 lg:w-[150%] lg:gap-8">
                        {children}
                    </div>
                </m.div>
            </LazyMotion>
        </div>
    )
}
