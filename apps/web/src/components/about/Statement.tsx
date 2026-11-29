import type { ReactElement } from 'react'

import { card } from '@/components/styles'

export function Statement({
    text,
    title,
}: {
    text: string
    title: string
}): ReactElement {
    return (
        <div className={`${card.base()} gap-3 p-6`}>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-muted leading-7">{text}</p>
        </div>
    )
}
