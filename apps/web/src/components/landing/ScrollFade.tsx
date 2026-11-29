'use client'

import { m, motionValue, useScroll, useTransform } from 'motion/react'
import {
    createContext,
    type ReactElement,
    type ReactNode,
    use,
    useRef,
} from 'react'

const FADE_IN = [0.3, 1]
const FADE_OUT = [1, 0.3]

const Progress = createContext(motionValue(0))

export function FadeSpan({
    children,
    inverted = false,
}: {
    children: ReactNode
    inverted?: boolean
}): ReactElement {
    const opacity = useTransform(
        use(Progress),
        [0, 1],
        inverted ? FADE_OUT : FADE_IN
    )
    return <m.span style={{ opacity }}>{children}</m.span>
}

export function ScrollFade({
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
        <Progress value={scrollYProgress}>
            <p className={className} ref={ref}>
                {children}
            </p>
        </Progress>
    )
}
