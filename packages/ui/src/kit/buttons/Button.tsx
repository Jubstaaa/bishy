'use client'

import type { ReactElement, ReactNode } from 'react'
import type {
    ButtonProps as AriaButtonProps,
    LinkProps as AriaLinkProps,
} from 'react-aria-components'

import { isValidElement } from 'react'
import { Button as AriaButton, Link as AriaLink } from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { cx } from '../utils/cx'
import { isReactComponent } from '../utils/isReactComponent'
import { getButtonClassName, LINK_COLORS, styles } from './buttonStyles'

export interface ButtonProps
    extends CommonProps, Omit<AriaButtonProps, 'children' | 'className'> {}

export interface CommonProps {
    children?: ReactNode

    className?: string

    color?: keyof typeof styles.colors

    iconLeading?: IconComponent | ReactNode

    iconTrailing?: IconComponent | ReactNode

    isDisabled?: boolean

    isLoading?: boolean

    noTextPadding?: boolean

    showTextWhileLoading?: boolean

    size?: keyof typeof styles.sizes
}

interface LinkProps
    extends CommonProps, Omit<AriaLinkProps, 'children' | 'className'> {
    href: NonNullable<AriaLinkProps['href']>
}

const ButtonSpinner = ({ isOverlay }: { isOverlay: boolean }): ReactElement => (
    <svg
        className={cx(
            styles.common.icon,
            isOverlay &&
                'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
        )}
        data-icon="loading"
        fill="none"
        viewBox="0 0 20 20">
        <circle
            className="stroke-current opacity-30"
            cx="10"
            cy="10"
            fill="none"
            r="8"
            strokeWidth="2"
        />
        <circle
            className="origin-center animate-spin stroke-current"
            cx="10"
            cy="10"
            fill="none"
            r="8"
            strokeDasharray="12.5 50"
            strokeLinecap="round"
            strokeWidth="2"
        />
    </svg>
)

const ButtonIcon = ({
    icon,
    position,
}: {
    icon?: IconComponent | ReactNode
    position: 'leading' | 'trailing'
}): null | ReactNode => {
    if (isValidElement(icon)) return icon
    if (!isReactComponent(icon)) return null
    const Icon = icon

    return <Icon className={styles.common.icon} data-icon={position} />
}

const isAnyTrue = (...flags: (boolean | undefined)[]): boolean =>
    flags.includes(true)

export const Button: {
    (props: LinkProps): ReactElement<LinkProps>
    (props: ButtonProps): ReactElement<ButtonProps>
} = ({
    children,
    className,
    color = 'primary',
    iconLeading,
    iconTrailing,
    isDisabled: disabled,
    isLoading: loading,
    noTextPadding,
    showTextWhileLoading,
    size = 'sm',
    ...props
}) => {
    const href = 'href' in props ? props.href : undefined
    const isIconOnly = Boolean(iconLeading ?? iconTrailing) && !children
    const isLinkType = LINK_COLORS.has(color)
    const hasTextPadding = !(isLinkType || noTextPadding)

    const commonChildren = (
        <>
            <ButtonIcon icon={iconLeading} position="leading" />
            {loading && <ButtonSpinner isOverlay={!showTextWhileLoading} />}
            {children && (
                <span
                    className={cx(
                        'transition-inherit-all',
                        hasTextPadding && 'px-0.5'
                    )}
                    data-text>
                    {children}
                </span>
            )}
            <ButtonIcon icon={iconTrailing} position="trailing" />
        </>
    )

    const commonProps = {
        'data-icon-only': isIconOnly ? true : undefined,
        'data-loading': loading ? true : undefined,
        ...props,
        'children': commonChildren,
        'className': getButtonClassName({
            className,
            color,
            isLinkType,
            loading,
            showTextWhileLoading,
            size,
        }),
        'isDisabled': disabled,
    }

    if ('href' in commonProps) {
        return <AriaLink {...commonProps} href={disabled ? undefined : href} />
    }

    return (
        <AriaButton
            {...commonProps}
            aria-busy={loading}
            isDisabled={isAnyTrue(disabled, loading)}
            type={commonProps.type ?? 'button'}
        />
    )
}
