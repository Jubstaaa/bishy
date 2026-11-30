'use client'

import type { ReactElement, ReactNode, Ref } from 'react'
import type { TextProps as AriaTextProps } from 'react-aria-components'

import { Text as AriaText } from 'react-aria-components'

import { cx } from '../utils/cx'

interface HintTextProps extends AriaTextProps {
    children: ReactNode

    isInvalid?: boolean

    ref?: Ref<HTMLElement>

    size?: 'md' | 'sm'
}

export const HintText = ({
    className,
    isInvalid,
    size = 'md',
    ...props
}: HintTextProps): ReactElement => {
    return (
        <AriaText
            {...props}
            className={cx(
                'text-sm text-tertiary',

                size === 'sm' && 'text-xs',
                'in-data-[input-size=sm]:text-xs',

                isInvalid && 'text-error-primary',
                'group-invalid:text-error-primary',

                className
            )}
            slot={isInvalid ? 'errorMessage' : 'description'}
        />
    )
}

HintText.displayName = 'HintText'
