import type { ComponentPropsWithRef, ReactElement } from 'react'

import { cx } from '../utils/cx'

export const Skeleton = ({
    className,
    ...props
}: ComponentPropsWithRef<'div'>): ReactElement => (
    <div
        aria-hidden="true"
        className={cx('animate-pulse rounded-md bg-ui-secondary', className)}
        {...props}
    />
)
