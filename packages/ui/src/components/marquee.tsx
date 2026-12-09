import type { ComponentPropsWithoutRef } from 'react'

import { cn } from 'cn'

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
    children: React.ReactNode

    className?: string

    pauseOnHover?: boolean

    repeat?: number

    reverse?: boolean

    vertical?: boolean
}

export function Marquee({
    children,
    className,
    pauseOnHover = false,
    repeat = 4,
    reverse = false,
    vertical = false,
    ...props
}: MarqueeProps) {
    return (
        <div
            {...props}
            className={cn(
                'group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem]',
                {
                    'flex-col': vertical,
                    'flex-row': !vertical,
                },
                className
            )}>
            {Array(repeat)
                .fill(0)
                .map((_, i) => (
                    <div
                        className={cn(
                            'flex shrink-0 justify-around gap-(--gap)',
                            {
                                '[animation-direction:reverse]': reverse,
                                'animate-marquee-vertical flex-col': vertical,
                                'animate-marquee flex-row': !vertical,
                                'group-hover:[animation-play-state:paused]':
                                    pauseOnHover,
                            }
                        )}
                        key={i}>
                        {children}
                    </div>
                ))}
        </div>
    )
}
