'use client'

import type { ReactElement, ReactNode } from 'react'

import { cx } from '../utils/cx'
import { Avatar, type AvatarProps } from './Avatar'

const styles = {
    lg: { subtitle: 'text-md', title: 'text-md ' },
    md: { subtitle: 'text-sm', title: 'text-sm ' },
    sm: { subtitle: 'text-xs', title: 'text-sm ' },
}

interface AvatarLabelGroupProps extends AvatarProps {
    avatarClassName?: string

    rounded?: boolean

    size: 'lg' | 'md' | 'sm'

    subtitle: ReactNode | string

    title: ReactNode | string
}

export const AvatarLabelGroup = ({
    avatarClassName,
    className,
    rounded,
    subtitle,
    title,
    ...props
}: AvatarLabelGroupProps): ReactElement => {
    return (
        <figure
            className={cx(
                'group flex min-w-0 flex-1 items-center gap-2',
                className
            )}>
            <Avatar
                border
                className={avatarClassName}
                rounded={rounded}
                {...props}
            />
            <figcaption className="min-w-0 flex-1">
                <p
                    className={cx(
                        'font-semibold text-ui-primary',
                        styles[props.size].title
                    )}>
                    {title}
                </p>
                <p
                    className={cx(
                        'truncate text-tertiary',
                        styles[props.size].subtitle
                    )}>
                    {subtitle}
                </p>
            </figcaption>
        </figure>
    )
}
