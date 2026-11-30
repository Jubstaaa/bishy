'use client'

import type { ReactElement } from 'react'

import { ChevronRight } from '@untitledui/icons'
import {
    Breadcrumb as AriaBreadcrumb,
    Breadcrumbs as AriaBreadcrumbs,
    Link as AriaLink,
} from 'react-aria-components'

import { cx } from '../utils/cx'

export interface BreadcrumbItem {
    href?: string
    id: string
    label: string
}

interface BreadcrumbsProps {
    'aria-label': string
    'className'?: string
    'items': BreadcrumbItem[]
}

export const Breadcrumbs = ({
    className,
    items,
    ...props
}: BreadcrumbsProps): ReactElement => (
    <AriaBreadcrumbs
        {...props}
        className={cx('flex items-center gap-1.5 text-sm', className)}
        items={items}>
        {item => (
            <AriaBreadcrumb className="group flex items-center gap-1.5">
                <AriaLink
                    className={({ isCurrent, isFocusVisible }) =>
                        cx(
                            'rounded-sm font-medium outline-focus-ring',
                            isCurrent
                                ? 'cursor-default text-ui-secondary'
                                : 'text-tertiary hover:text-ui-secondary',
                            isFocusVisible && 'outline-2 outline-offset-2'
                        )
                    }
                    href={item.href}>
                    {item.label}
                </AriaLink>
                <ChevronRight
                    aria-hidden="true"
                    className="size-4 text-fg-quaternary group-last:hidden"
                />
            </AriaBreadcrumb>
        )}
    </AriaBreadcrumbs>
)
