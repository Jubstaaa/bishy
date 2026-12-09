'use client'

import { cn } from 'cn'
import { motion, type MotionStyle, type Transition } from 'motion/react'

interface BorderBeamProps {
    borderWidth?: number

    className?: string

    colorFrom?: string

    colorTo?: string

    delay?: number

    duration?: number

    initialOffset?: number

    reverse?: boolean

    size?: number

    style?: React.CSSProperties

    transition?: Transition
}

export const BorderBeam = ({
    borderWidth = 1,
    className,
    colorFrom = '#ffaa40',
    colorTo = '#9c40ff',
    delay = 0,
    duration = 6,
    initialOffset = 0,
    reverse = false,
    size = 50,
    style,
    transition,
}: BorderBeamProps) => {
    return (
        <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--border-beam-width) border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] mask-intersect [mask-clip:padding-box,border-box]"
            style={
                {
                    '--border-beam-width': `${borderWidth}px`,
                } as React.CSSProperties
            }>
            <motion.div
                animate={{
                    offsetDistance: reverse
                        ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
                        : [`${initialOffset}%`, `${100 + initialOffset}%`],
                }}
                className={cn(
                    'absolute aspect-square',
                    'bg-linear-to-l from-(--color-from) via-(--color-to) to-transparent',
                    className
                )}
                initial={{ offsetDistance: `${initialOffset}%` }}
                style={
                    {
                        '--color-from': colorFrom,
                        '--color-to': colorTo,
                        'offsetPath': `rect(0 auto auto 0 round ${size}px)`,
                        'width': size,
                        ...style,
                    } as MotionStyle
                }
                transition={{
                    delay: -delay,
                    duration,
                    ease: 'linear',
                    repeat: Infinity,
                    ...transition,
                }}
            />
        </div>
    )
}
