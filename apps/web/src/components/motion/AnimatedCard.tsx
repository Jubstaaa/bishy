import type { ReactElement, ReactNode } from 'react'

import { AnimatedCardReveal } from '@/components/motion/AnimatedCardReveal'
import { CardSurface } from '@/components/motion/CardSurface'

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
    return (
        <AnimatedCardReveal
            className={className}
            pressable={href !== undefined}
            reveal={reveal}>
            <CardSurface cardClassName={cardClassName} href={href}>
                {children}
            </CardSurface>
        </AnimatedCardReveal>
    )
}
