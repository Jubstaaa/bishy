import type { ReactElement, ReactNode } from 'react'

import { GridPattern } from '@/components/magicui/grid-pattern'

const SQUARES: [number, number][] = [
    [2, 1],
    [5, 3],
    [9, 2],
    [3, 6],
    [12, 5],
    [7, 8],
    [15, 1],
    [18, 7],
]

export function DarkPanel({
    children,
    className = '',
    id,
    labelledBy,
}: {
    children: ReactNode
    className?: string
    id?: string
    labelledBy: string
}): ReactElement {
    return (
        <section
            aria-labelledby={labelledBy}
            className={`relative isolate mx-3 overflow-hidden rounded-[2rem] bg-[#030a17] text-white md:mx-6 ${className}`}
            id={id}>
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_15%_-10%,--alpha(var(--color-brand)/35%),transparent),radial-gradient(50rem_36rem_at_95%_110%,--alpha(var(--color-brand)/30%),transparent)]"
            />
            <GridPattern
                className="-z-10 [mask-image:radial-gradient(60rem_circle_at_30%_40%,white,transparent)] fill-white/[0.04] stroke-white/10"
                height={64}
                squares={SQUARES}
                width={64}
            />
            {children}
        </section>
    )
}
