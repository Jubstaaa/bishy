'use client'

import type { PointerEvent, ReactElement, ReactNode } from 'react'

import { SURFACE_CARD } from '@/components/layout/surfaces'

export function SpotlightCard({
    as: Tag = 'article',
    children,
    className = '',
}: {
    as?: 'article' | 'li'
    children: ReactNode
    className?: string
}): ReactElement {
    const follow = (event: PointerEvent<HTMLElement>) => {
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty(
            '--spot-x',
            `${String(event.clientX - box.left)}px`
        )
        event.currentTarget.style.setProperty(
            '--spot-y',
            `${String(event.clientY - box.top)}px`
        )
    }
    return (
        <Tag className={`${SURFACE_CARD} ${className}`} onPointerMove={follow}>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(28rem_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgb(56_189_248/0.14),transparent_45%)]"
            />
            {children}
        </Tag>
    )
}
