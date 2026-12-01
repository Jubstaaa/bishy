import type { ReactElement, ReactNode } from 'react'

import { AnimatedCard } from '@/components/motion/AnimatedCard'

export function BadgeCard({
    badge,
    button,
    className,
    description,
    descriptionClassName = 'text-lg',
    reverse = true,
    title,
    titleClassName,
}: {
    badge: ReactNode
    button?: ReactNode
    className: string
    description: string
    descriptionClassName?: string
    reverse?: boolean
    title: ReactNode
    titleClassName: string
}): ReactElement {
    return (
        <AnimatedCard
            cardClassName="items-center justify-center gap-8 px-8 py-8 lg:gap-16 lg:px-9 lg:py-16"
            className={className}>
            <div
                className={`flex items-start justify-start gap-5 lg:flex-col lg:gap-9 ${reverse ? 'flex-col-reverse' : 'flex-col'}`}>
                <div className="bg-accent flex size-24 items-center justify-center self-center rounded-full lg:self-start">
                    {badge}
                </div>
                <div className="flex flex-col items-start justify-start gap-3">
                    <h2
                        className={`font-semibold tracking-tight ${titleClassName}`}>
                        {title}
                    </h2>
                    <p
                        className={`relative block text-start text-[#494949] dark:text-default-500 ${descriptionClassName}`}>
                        {description}
                    </p>
                    {button}
                </div>
            </div>
        </AnimatedCard>
    )
}
