import type { ComponentType, ReactNode } from 'react'

import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@bishy/ui/components/empty'
import { SearchX } from 'lucide-react'

export function EmptyState({
    actions,
    className,
    description,
    heading: Heading = 'h2',
    icon: Icon = SearchX,
    title,
}: {
    actions?: ReactNode
    className?: string
    description?: string
    heading?: 'h1' | 'h2' | 'h3'
    icon?: ComponentType<{ 'aria-hidden'?: boolean; 'className'?: string }>
    title: string
}) {
    return (
        <Empty className={className}>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Icon aria-hidden />
                </EmptyMedia>
                <EmptyTitle>
                    <Heading>{title}</Heading>
                </EmptyTitle>
                {description ? (
                    <EmptyDescription>{description}</EmptyDescription>
                ) : null}
            </EmptyHeader>
            {actions ? <EmptyContent>{actions}</EmptyContent> : null}
        </Empty>
    )
}
