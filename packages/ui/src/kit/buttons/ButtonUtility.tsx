'use client'

import type { ReactElement, ReactNode, RefAttributes } from 'react'
import type { Placement } from 'react-aria'
import type {
    ButtonProps as AriaButtonProps,
    LinkProps as AriaLinkProps,
} from 'react-aria-components'

import { isValidElement } from 'react'
import { Button as AriaButton, Link as AriaLink } from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { Tooltip } from '../tooltip/Tooltip'
import { cx } from '../utils/cx'
import { isReactComponent } from '../utils/isReactComponent'

const styles = {
    secondary:
        'bg-ui-primary text-fg-quaternary shadow-xs-skeuomorphic ring-1 ring-ui-primary ring-inset hover:bg-primary_hover hover:text-fg-quaternary_hover disabled:shadow-xs',
    tertiary:
        'text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover',
}

export interface ButtonProps
    extends
        CommonProps,
        Omit<AriaButtonProps, 'children' | 'className'>,
        RefAttributes<HTMLButtonElement> {}

export interface CommonProps {
    className?: string

    color?: 'secondary' | 'tertiary'

    icon?: IconComponent | ReactNode

    isDisabled?: boolean

    size?: 'sm' | 'xs'

    tooltip: string

    tooltipPlacement?: Placement
}

interface LinkProps
    extends
        CommonProps,
        Omit<AriaLinkProps, 'children' | 'className'>,
        RefAttributes<HTMLAnchorElement> {
    href: AriaLinkProps['href']
}

export const ButtonUtility: {
    (props: LinkProps): ReactElement<LinkProps>
    (props: ButtonProps): ReactElement<ButtonProps>
} = ({
    className,
    color = 'secondary',
    icon: Icon,
    isDisabled,
    size = 'sm',
    tooltip,
    tooltipPlacement = 'top',
    ...props
}) => {
    const commonProps = {
        'aria-label': tooltip,
        ...props,
        'children': (
            <>
                {isReactComponent(Icon) && <Icon data-icon />}
                {isValidElement(Icon) && Icon}
            </>
        ),
        'className': cx(
            'group relative inline-flex h-max cursor-pointer items-center justify-center rounded-md p-1.5 outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            styles[color],

            '*:data-icon:pointer-events-none *:data-icon:shrink-0 *:data-icon:text-current *:data-icon:transition-inherit-all',
            size === 'xs' ? '*:data-icon:size-4' : '*:data-icon:size-5',

            className
        ),
        isDisabled,
    }

    let content: ReactElement

    if ('href' in commonProps) {
        const { href: linkHref, ...rest } = commonProps

        content = linkHref ? (
            <AriaLink
                {...commonProps}
                href={isDisabled ? undefined : linkHref}
            />
        ) : (
            <AriaButton {...(rest as AriaButtonProps)} type="button" />
        )
    } else {
        content = (
            <AriaButton {...commonProps} type={commonProps.type || 'button'} />
        )
    }

    if (tooltip) {
        return (
            <Tooltip
                isDisabled={isDisabled}
                offset={size === 'xs' ? 4 : 6}
                placement={tooltipPlacement}
                title={tooltip}>
                {content}
            </Tooltip>
        )
    }

    return content
}
