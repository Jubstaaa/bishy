'use client'

import type { CSSProperties, ReactElement, ReactNode } from 'react'

import { domAnimation, LazyMotion, m, useScroll } from 'motion/react'
import { useRef } from 'react'

export function ScrollFadeMotion({
    children,
    className,
}: {
    children: ReactNode
    className: string
}): ReactElement {
    const ref = useRef<HTMLParagraphElement>(null)
    const { scrollYProgress } = useScroll({
        offset: ['end end', 'start start'],
        target: ref,
    })
    return (
        <LazyMotion features={domAnimation}>
            <m.p
                className={className}
                ref={ref}
                style={
                    { '--fade': scrollYProgress } as unknown as CSSProperties
                }>
                {children}
            </m.p>
        </LazyMotion>
    )
}
