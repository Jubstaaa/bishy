'use client'

import type { ReactElement, ReactNode } from 'react'

import type {
    BadgeColors,
    BadgeTypes,
    BadgeTypeToColorMap,
    IconComponentType,
    Sizes,
} from './badgeTypes'

import { Dot } from '../DotIcon'
import { cx } from '../utils/cx'
import { badgeTypes } from './badgeTypes'

const filledColors: Record<
    BadgeColors,
    { addon: string; addonButton: string; root: string }
> = {
    blue: {
        addon: 'text-utility-blue-500',
        addonButton:
            'hover:bg-utility-blue-100 text-utility-blue-400 hover:text-utility-blue-500',
        root: 'bg-utility-blue-50 text-utility-blue-700 ring-utility-blue-200',
    },
    brand: {
        addon: 'text-utility-brand-500',
        addonButton:
            'hover:bg-utility-brand-100 text-utility-brand-700 hover:text-utility-brand-800',
        root: 'bg-utility-brand-50 text-utility-brand-800 ring-utility-brand-200',
    },
    error: {
        addon: 'text-utility-red-500',
        addonButton:
            'hover:bg-utility-red-100 text-utility-red-400 hover:text-utility-red-500',
        root: 'bg-utility-red-50 text-utility-red-700 ring-utility-red-200',
    },
    gray: {
        addon: 'text-utility-neutral-500',
        addonButton:
            'hover:bg-utility-neutral-100 text-utility-neutral-400 hover:text-utility-neutral-500',
        root: 'bg-utility-neutral-50 text-utility-neutral-700 ring-utility-neutral-200',
    },
    indigo: {
        addon: 'text-utility-indigo-500',
        addonButton:
            'hover:bg-utility-indigo-100 text-utility-indigo-400 hover:text-utility-indigo-500',
        root: 'bg-utility-indigo-50 text-utility-indigo-700 ring-utility-indigo-200',
    },
    orange: {
        addon: 'text-utility-orange-500',
        addonButton:
            'hover:bg-utility-orange-100 text-utility-orange-400 hover:text-utility-orange-500',
        root: 'bg-utility-orange-50 text-utility-orange-700 ring-utility-orange-200',
    },
    pink: {
        addon: 'text-utility-pink-500',
        addonButton:
            'hover:bg-utility-pink-100 text-utility-pink-400 hover:text-utility-pink-500',
        root: 'bg-utility-pink-50 text-utility-pink-700 ring-utility-pink-200',
    },
    purple: {
        addon: 'text-utility-purple-500',
        addonButton:
            'hover:bg-utility-purple-100 text-utility-purple-400 hover:text-utility-purple-500',
        root: 'bg-utility-purple-50 text-utility-purple-700 ring-utility-purple-200',
    },
    sky: {
        addon: 'text-utility-sky-500',
        addonButton:
            'hover:bg-utility-sky-100 text-utility-sky-400 hover:text-utility-sky-500',
        root: 'bg-utility-sky-50 text-utility-sky-700 ring-utility-sky-200',
    },
    slate: {
        addon: 'text-utility-slate-500',
        addonButton:
            'hover:bg-utility-slate-100 text-utility-slate-400 hover:text-utility-slate-500',
        root: 'bg-utility-slate-50 text-utility-slate-700 ring-utility-slate-200',
    },
    success: {
        addon: 'text-utility-green-500',
        addonButton:
            'hover:bg-utility-green-100 text-utility-green-400 hover:text-utility-green-500',
        root: 'bg-utility-green-50 text-utility-green-700 ring-utility-green-200',
    },
    warning: {
        addon: 'text-utility-yellow-500',
        addonButton:
            'hover:bg-utility-yellow-100 text-utility-yellow-400 hover:text-utility-yellow-500',
        root: 'bg-utility-yellow-50 text-utility-yellow-700 ring-utility-yellow-200',
    },
}

const addonOnlyColors = Object.fromEntries(
    Object.entries(filledColors).map(([key, value]) => [
        key,
        { addon: value.addon, root: '' },
    ])
) as Record<BadgeColors, { addon: string; root: string }>

const withPillTypes = {
    [badgeTypes.badgeColor]: {
        common: 'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset',
        styles: filledColors,
    },
    [badgeTypes.badgeModern]: {
        common: 'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset shadow-xs',
        styles: {
            gray: {
                addon: 'text-neutral-500',
                addonButton:
                    'hover:bg-utility-neutral-100 text-utility-neutral-400 hover:text-utility-neutral-500',
                root: 'bg-ui-primary text-ui-secondary ring-ui-primary',
            },
        },
    },
    [badgeTypes.pillColor]: {
        common: 'size-max flex items-center whitespace-nowrap rounded-full ring-1 ring-inset',
        styles: filledColors,
    },
}

const withBadgeTypes = {
    [badgeTypes.badgeColor]: {
        common: 'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset',
        styles: filledColors,
    },
    [badgeTypes.badgeModern]: {
        common: 'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset bg-ui-primary text-ui-secondary ring-ui-primary shadow-xs',
        styles: addonOnlyColors,
    },
    [badgeTypes.pillColor]: {
        common: 'size-max flex items-center whitespace-nowrap rounded-full ring-1 ring-inset',
        styles: filledColors,
    },
}

export type BadgeColor<T extends BadgeTypes> = BadgeTypeToColorMap<
    typeof withPillTypes
>[T]

interface BadgeProps<T extends BadgeTypes> {
    children: ReactNode

    className?: string

    color?: BadgeColor<T>

    size?: Sizes

    type?: T
}

export const Badge = <T extends BadgeTypes>(
    props: BadgeProps<T>
): ReactElement => {
    const { children, color = 'gray', size = 'md', type = 'pill-color' } = props
    const colors = withPillTypes[type]

    const pillSizes = {
        lg: 'py-1 px-3 text-sm font-medium',
        md: 'py-0.5 px-2.5 text-sm font-medium',
        sm: 'py-0.5 px-2 text-xs font-medium',
    }
    const badgeSizes = {
        lg: 'py-1 px-2.5 text-sm font-medium rounded-lg',
        md: 'py-0.5 px-2 text-sm font-medium',
        sm: 'py-0.5 px-1.5 text-xs font-medium',
    }

    const sizes = {
        [badgeTypes.badgeColor]: badgeSizes,
        [badgeTypes.badgeModern]: badgeSizes,
        [badgeTypes.pillColor]: pillSizes,
    }

    return (
        <span
            className={cx(
                colors.common,
                sizes[type][size],
                colors.styles[color].root,
                props.className
            )}>
            {children}
        </span>
    )
}

interface BadgeWithDotProps<T extends BadgeTypes> {
    children: ReactNode

    className?: string

    color?: BadgeTypeToColorMap<typeof withBadgeTypes>[T]

    size?: Sizes

    type?: T
}

export const BadgeWithDot = <T extends BadgeTypes>(
    props: BadgeWithDotProps<T>
): ReactElement => {
    const {
        children,
        className,
        color = 'gray',
        size = 'md',
        type = 'pill-color',
    } = props

    const colors = withBadgeTypes[type]

    const pillSizes = {
        lg: 'gap-1.5 py-1 pl-2.5 pr-3 text-sm font-medium',
        md: 'gap-1.5 py-0.5 pl-2 pr-2.5 text-sm font-medium',
        sm: 'gap-1 py-0.5 pl-1.5 pr-2 text-xs font-medium',
    }

    const badgeSizes = {
        lg: 'gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg',
        md: 'gap-1.5 py-0.5 px-2 text-sm font-medium',
        sm: 'gap-1 py-0.5 px-1.5 text-xs font-medium',
    }

    const sizes = {
        [badgeTypes.badgeColor]: badgeSizes,
        [badgeTypes.badgeModern]: badgeSizes,
        [badgeTypes.pillColor]: pillSizes,
    }

    return (
        <span
            className={cx(
                colors.common,
                sizes[type][size],
                colors.styles[color].root,
                className
            )}>
            <Dot className={colors.styles[color].addon} size="sm" />
            {children}
        </span>
    )
}

interface BadgeWithIconProps<T extends BadgeTypes> {
    children: ReactNode

    className?: string

    color?: BadgeTypeToColorMap<typeof withBadgeTypes>[T]

    iconLeading?: IconComponentType

    iconTrailing?: IconComponentType

    size?: Sizes

    type?: T
}

export const BadgeWithIcon = <T extends BadgeTypes>(
    props: BadgeWithIconProps<T>
): ReactElement => {
    const {
        children,
        className,
        color = 'gray',
        iconLeading: IconLeading,
        iconTrailing: IconTrailing,
        size = 'md',
        type = 'pill-color',
    } = props

    const colors = withBadgeTypes[type]

    const icon = IconLeading ? 'leading' : 'trailing'

    const pillSizes = {
        lg: {
            leading: 'gap-1 py-1 pr-3 pl-2.5 text-sm font-medium',
            trailing: 'gap-1 py-1 pl-3 pr-2.5 text-sm font-medium',
        },
        md: {
            leading: 'gap-1 py-0.5 pr-2.5 pl-2 text-sm font-medium',
            trailing: 'gap-1 py-0.5 pl-2.5 pr-2 text-sm font-medium',
        },
        sm: {
            leading: 'gap-0.5 py-0.5 pr-2 pl-1.5 text-xs font-medium',
            trailing: 'gap-0.5 py-0.5 pl-2 pr-1.5 text-xs font-medium',
        },
    }
    const badgeSizes = {
        lg: {
            leading: 'gap-1 py-1 pr-2.5 pl-2 text-sm font-medium rounded-lg',
            trailing: 'gap-1 py-1 pl-2.5 pr-2 text-sm font-medium rounded-lg',
        },
        md: {
            leading: 'gap-1 py-0.5 pr-2 pl-1.5 text-sm font-medium',
            trailing: 'gap-1 py-0.5 pl-2 pr-1.5 text-sm font-medium',
        },
        sm: {
            leading: 'gap-0.5 py-0.5 pr-2 pl-1.5 text-xs font-medium',
            trailing: 'gap-0.5 py-0.5 pl-2 pr-1.5 text-xs font-medium',
        },
    }

    const sizes = {
        [badgeTypes.badgeColor]: badgeSizes,
        [badgeTypes.badgeModern]: badgeSizes,
        [badgeTypes.pillColor]: pillSizes,
    }

    return (
        <span
            className={cx(
                colors.common,
                sizes[type][size][icon],
                colors.styles[color].root,
                className
            )}>
            {IconLeading && (
                <IconLeading
                    className={cx(
                        colors.styles[color].addon,
                        'size-3 stroke-3'
                    )}
                />
            )}
            {children}
            {IconTrailing && (
                <IconTrailing
                    className={cx(
                        colors.styles[color].addon,
                        'size-3 stroke-3'
                    )}
                />
            )}
        </span>
    )
}
