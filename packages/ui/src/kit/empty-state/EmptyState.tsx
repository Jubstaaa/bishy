import type { ReactElement, ReactNode } from 'react'

import { SearchRefraction } from '@untitledui/icons'

import type { IconComponent } from '../utils/isReactComponent'

import { FeaturedIcon } from '../featured-icon/FeaturedIcon'
import { cx } from '../utils/cx'

interface EmptyStateProps {
    actions?: ReactNode
    className?: string
    description?: string
    icon?: IconComponent
    title: string
}

export const EmptyState = ({
    actions,
    className,
    description,
    icon = SearchRefraction,
    title,
}: EmptyStateProps): ReactElement => (
    <div
        className={cx(
            'mx-auto flex w-full max-w-lg flex-col items-center gap-3 px-6 py-16 text-center',
            className
        )}>
        <FeaturedIcon color="gray" icon={icon} size="xl" theme="modern" />
        <h3 className="text-md font-semibold text-ui-primary">{title}</h3>
        {description && (
            <p className="max-w-80 text-sm text-tertiary">{description}</p>
        )}
        {actions && <div className="mt-2 flex gap-3">{actions}</div>}
    </div>
)
