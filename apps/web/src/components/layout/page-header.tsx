import type { ReactElement } from 'react'

import { AuroraSection } from '@/components/effects/aurora-section'
import { HERO_TITLE } from '@/components/layout/surfaces'

export function PageHeader({
    description,
    title,
}: {
    description?: string
    title: string
}): ReactElement {
    return (
        <AuroraSection as="header">
            <div className="container mx-auto flex flex-col items-center gap-5 px-4 pb-6 text-center md:px-8">
                <h1 className={`${HERO_TITLE} max-w-4xl text-balance`}>
                    {title}
                </h1>
                {description ? (
                    <p className="max-w-2xl text-lg text-muted-foreground">
                        {description}
                    </p>
                ) : null}
            </div>
        </AuroraSection>
    )
}
