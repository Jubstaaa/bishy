'use client'

import type { MouseEventHandler, ReactElement, ReactNode } from 'react'
import type { LinkProps as AriaLinkProps } from 'react-aria-components'

import { ChevronDown, Share04 } from '@untitledui/icons'
import { isValidElement } from 'react'
import { Link as AriaLink } from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { Badge } from '../badges/Badges'
import { cx } from '../utils/cx'
import { isReactComponent } from '../utils/isReactComponent'

const ROOT_CLASS =
    'group relative flex max-h-9 w-full cursor-pointer items-center rounded-md bg-ui-primary outline-focus-ring transition duration-100 ease-linear select-none hover:bg-primary_hover focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2'
const SELECTED_CLASS = 'bg-ui-secondary hover:bg-secondary_hover'

interface NavItemCommonProps {
    badge?: ReactNode
    children?: ReactNode
    current?: boolean
    icon?: IconComponent | ReactNode
    onClick?: MouseEventHandler
}

const NavBadge = ({ badge }: { badge: ReactNode }): ReactNode =>
    typeof badge === 'string' || typeof badge === 'number' ? (
        <Badge className="ml-3" color="gray" size="sm" type="pill-color">
            {badge}
        </Badge>
    ) : (
        badge
    )

const NavLabel = ({
    children,
    current,
}: {
    children: ReactNode
    current?: boolean
}): ReactElement => (
    <span
        className={cx(
            'flex-1 truncate text-sm font-semibold text-ui-secondary transition-inherit-all group-hover/item:text-secondary_hover',
            current && 'text-secondary_hover'
        )}>
        {children}
    </span>
)

const NavIcon = ({
    current,
    icon,
}: {
    current?: boolean
    icon?: IconComponent | ReactNode
}): null | ReactElement => {
    const className = cx(
        'mr-2 size-5 shrink-0 text-fg-quaternary transition-inherit-all group-hover/item:text-fg-quaternary_hover [&>svg]:size-5',
        current && 'text-fg-quaternary_hover'
    )

    if (isReactComponent(icon)) {
        const Icon = icon

        return <Icon aria-hidden="true" className={className} />
    }

    return isValidElement(icon) ? (
        <span aria-hidden="true" className={className}>
            {icon}
        </span>
    ) : null
}

export const NavGroupSummary = ({
    badge,
    children,
    current,
    icon,
    onClick,
}: NavItemCommonProps): ReactElement => (
    <summary
        className={cx('group/item p-2', ROOT_CLASS, current && SELECTED_CLASS)}
        onClick={onClick}>
        <NavIcon current={current} icon={icon} />
        <NavLabel current={current}>{children}</NavLabel>
        <NavBadge badge={badge} />
        <ChevronDown
            aria-hidden="true"
            className="ml-3 size-4 shrink-0 stroke-[2.5px] text-fg-quaternary in-open:-scale-y-100"
        />
    </summary>
)

interface NavItemProps
    extends
        NavItemCommonProps,
        Omit<AriaLinkProps, 'children' | 'className' | 'onClick'> {
    isChild?: boolean
}

export const NavItem = ({
    badge,
    children,
    current,
    href,
    icon,
    isChild = false,
    isDisabled,
    onClick,
    ...linkProps
}: NavItemProps): ReactElement => {
    const isExternal = href?.startsWith('http') ?? false

    return (
        <AriaLink
            aria-current={current ? 'page' : undefined}
            rel="noopener noreferrer"
            target={isExternal ? '_blank' : '_self'}
            {...linkProps}
            className={cx(
                isChild ? 'py-2 pr-3 pl-10' : 'group/item p-2',
                ROOT_CLASS,
                current && SELECTED_CLASS,
                'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'
            )}
            href={isDisabled ? undefined : href}
            isDisabled={isDisabled}
            onClick={onClick}>
            {!isChild && <NavIcon current={current} icon={icon} />}
            <NavLabel current={current}>{children}</NavLabel>
            {isExternal && (
                <Share04
                    aria-hidden="true"
                    className="size-4 stroke-[2.5px] text-fg-quaternary"
                />
            )}
            <NavBadge badge={badge} />
        </AriaLink>
    )
}
