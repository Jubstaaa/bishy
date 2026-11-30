import type { ReactNode } from 'react'

export function PageHeader({
    actions,
    description,
    title,
}: {
    actions?: ReactNode
    description?: string
    title: string
}) {
    return (
        <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
                <h1 className="text-display-xs font-semibold text-ui-primary">
                    {title}
                </h1>
                {description ? (
                    <p className="text-sm text-tertiary">{description}</p>
                ) : null}
            </div>
            {actions ? (
                <div className="flex flex-wrap gap-2">{actions}</div>
            ) : null}
        </div>
    )
}
