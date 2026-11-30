'use client'

import type { ReactElement, ReactNode, Ref } from 'react'
import type { LabelProps as AriaLabelProps } from 'react-aria-components'

import { HelpCircle } from '@untitledui/icons'
import { Label as AriaLabel } from 'react-aria-components'

import { Tooltip, TooltipTrigger } from '../tooltip/Tooltip'
import { cx } from '../utils/cx'

interface LabelProps extends AriaLabelProps {
    children: ReactNode

    isInvalid?: boolean

    isRequired?: boolean

    ref?: Ref<HTMLLabelElement>

    tooltip?: string

    tooltipDescription?: string
}

export const Label = ({
    className,
    isInvalid,
    isRequired,
    tooltip,
    tooltipDescription,
    ...props
}: LabelProps): ReactElement => {
    return (
        <AriaLabel
            data-label="true"
            {...props}
            className={cx(
                'flex cursor-default items-center gap-0.5 text-sm font-medium text-ui-secondary',
                className
            )}>
            {props.children}

            <span
                aria-hidden="true"
                className={cx(
                    'hidden text-brand-tertiary',
                    isRequired && 'block',
                    isRequired === undefined && 'group-required:block',

                    isInvalid && 'text-error-primary',
                    isInvalid === undefined &&
                        'group-invalid:text-error-primary'
                )}>
                *
            </span>

            {tooltip && (
                <Tooltip
                    description={tooltipDescription}
                    placement="top"
                    title={tooltip}>
                    <TooltipTrigger
                        className="cursor-pointer text-fg-quaternary transition duration-200 hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover"

                        isDisabled={false}
                        slot={null}>
                        <HelpCircle className="size-4" />
                    </TooltipTrigger>
                </Tooltip>
            )}
        </AriaLabel>
    )
}

Label.displayName = 'Label'
