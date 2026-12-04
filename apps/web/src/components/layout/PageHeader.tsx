import type { ReactElement } from 'react'

import { HERO_TITLE } from '@/components/layout/surfaces'

export function PageHeader({
    description,
    title,
}: {
    description?: string
    title: string
}): ReactElement {
    return (
        <header className="container mx-auto flex flex-col items-center gap-4 px-4 text-center md:px-8">
            <h1 className={`${HERO_TITLE} max-w-4xl text-balance`}>{title}</h1>
            {description ? (
                <p className="max-w-2xl text-lg text-muted-foreground">
                    {description}
                </p>
            ) : null}
        </header>
    )
}
