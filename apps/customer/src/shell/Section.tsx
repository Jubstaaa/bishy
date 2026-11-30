import type { ReactNode } from 'react'

import { useId } from 'react'
import { Link } from 'react-router'

export function Section({
    action,
    children,
    title,
}: {
    action?: { label: string; to: string }
    children: ReactNode
    title: string
}) {
    const id = useId()
    return (
        <section aria-labelledby={id} className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-semibold" id={id}>
                    {title}
                </h2>
                {action ? (
                    <Link
                        className="rounded text-sm font-medium text-brand-secondary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                        to={action.to}>
                        {action.label}
                    </Link>
                ) : null}
            </div>
            {children}
        </section>
    )
}
