import type { ReactElement, ReactNode } from 'react'

export function FadeSpan({
    children,
    inverted = false,
}: {
    children: ReactNode
    inverted?: boolean
}): ReactElement {
    return (
        <span
            className={
                inverted
                    ? 'opacity-[calc(1-0.7*var(--fade))]'
                    : 'opacity-[calc(0.3+0.7*var(--fade))]'
            }>
            {children}
        </span>
    )
}
