import type { ReactElement, ReactNode } from 'react'

import { cx } from '../utils/cx'

interface CardProps {
    actions?: ReactNode
    children?: ReactNode
    className?: string
    description?: string
    title?: string
}

export const cardClassName = (className?: string): string =>
    cx(
        'flex flex-col gap-4 rounded-xl bg-ui-primary p-5 shadow-xs ring-1 ring-ui-secondary',
        className
    )

export const Card = ({
    actions,
    children,
    className,
    description,
    title,
}: CardProps): ReactElement => (
    <section className={cardClassName(className)}>
        {(title ?? actions) && (
            <header className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-0.5">
                    {title && (
                        <h2 className="text-md font-semibold text-ui-primary">
                            {title}
                        </h2>
                    )}
                    {description && (
                        <p className="text-sm text-tertiary">{description}</p>
                    )}
                </div>
                {actions}
            </header>
        )}
        {children}
    </section>
)
