'use client'

import type { CSSProperties, ReactElement, ReactNode } from 'react'

import { m, useScroll } from 'motion/react'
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
        <m.p
            className={className}
            ref={ref}
            style={{ '--fade': scrollYProgress } as unknown as CSSProperties}>
            {children}
        </m.p>
    )
}
