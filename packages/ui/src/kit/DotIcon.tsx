'use client'

import type { HTMLAttributes, ReactElement } from 'react'

const sizes = {
    md: {
        c: 5,
        r: 4,
        wh: 10,
    },
    sm: {
        c: 4,
        r: 2.5,
        wh: 8,
    },
}

export const Dot = ({
    size = 'md',
    ...props
}: HTMLAttributes<HTMLOrSVGElement> & { size?: 'md' | 'sm' }): ReactElement => {
    return (
        <svg
            fill="none"
            height={sizes[size].wh}
            viewBox={`0 0 ${sizes[size].wh} ${sizes[size].wh}`}
            width={sizes[size].wh}
            {...props}>
            <circle
                cx={sizes[size].c}
                cy={sizes[size].c}
                fill="currentColor"
                r={sizes[size].r}
                stroke="currentColor"
            />
        </svg>
    )
}
