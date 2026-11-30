'use client'

import type { ReactElement } from 'react'

import { User01 } from '@untitledui/icons'
import { useState } from 'react'

import type { IconComponent } from '../utils/isReactComponent'

import { cx } from '../utils/cx'

export interface AvatarProps {
    alt?: string
    border?: boolean
    className?: string
    initials?: string
    placeholderIcon?: IconComponent
    rounded?: boolean
    size?: AvatarSize
    src?: null | string
}

type AvatarSize = '2xl' | 'lg' | 'md' | 'sm' | 'xl' | 'xs'

const styles = {
    '2xl': {
        icon: 'size-8',
        initials: 'text-display-xs font-semibold',
        root: 'size-16',
        rootWithBorder: 'p-0.5',
    },
    'lg': {
        icon: 'size-7',
        initials: 'text-lg font-semibold',
        root: 'size-12',
        rootWithBorder: 'p-[1.5px]',
    },
    'md': {
        icon: 'size-6',
        initials: 'text-md font-semibold',
        root: 'size-10',
        rootWithBorder: 'p-px',
    },
    'sm': {
        icon: 'size-5',
        initials: 'text-sm font-semibold',
        root: 'size-8',
        rootWithBorder: 'p-px',
    },
    'xl': {
        icon: 'size-8',
        initials: 'text-xl font-semibold',
        root: 'size-14',
        rootWithBorder: 'p-0.5',
    },
    'xs': {
        icon: 'size-4',
        initials: 'text-xs font-semibold',
        root: 'size-6',
        rootWithBorder: 'p-px',
    },
}

interface AvatarContentProps {
    alt?: string
    initials?: string
    onImageError: () => void
    placeholderIcon?: IconComponent
    size: AvatarSize
    src?: null | string
}

const AvatarContent = ({
    alt,
    initials,
    onImageError,
    placeholderIcon,
    size,
    src,
}: AvatarContentProps): ReactElement => {
    if (src) {
        return (
            <img
                alt={alt ?? ''}
                className="size-full object-cover"
                onError={onImageError}
                src={src}
            />
        )
    }

    if (initials) {
        return (
            <span className={cx('text-quaternary', styles[size].initials)}>
                {initials}
            </span>
        )
    }

    const Icon = placeholderIcon ?? User01

    return <Icon className={cx('text-fg-quaternary', styles[size].icon)} />
}

export const Avatar = ({
    alt,
    border,
    className,
    initials,
    placeholderIcon,
    rounded = true,
    size = 'md',
    src,
}: AvatarProps): ReactElement => {
    const [isFailed, setIsFailed] = useState(false)

    return (
        <div
            className={cx(
                'relative inline-flex shrink-0 rounded-[7px]',
                rounded && 'rounded-full',
                border && 'ring-1 ring-secondary_alt',
                border && styles[size].rootWithBorder,
                styles[size].root,
                className
            )}
            data-avatar>
            <div
                className={cx(
                    'relative inline-flex size-full shrink-0 items-center justify-center overflow-hidden rounded-md bg-tertiary outline-[0.5px] -outline-offset-[0.5px] outline-black/16',
                    rounded && 'rounded-full'
                )}>
                <AvatarContent
                    alt={alt}
                    initials={initials}
                    onImageError={() => {
                        setIsFailed(true)
                    }}
                    placeholderIcon={placeholderIcon}
                    size={size}
                    src={isFailed ? null : src}
                />
            </div>
        </div>
    )
}
