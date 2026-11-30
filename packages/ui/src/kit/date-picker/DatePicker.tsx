'use client'

import type { ReactElement } from 'react'
import type {
    DatePickerProps as AriaDatePickerProps,
    DateValue,
} from 'react-aria-components'

import { getLocalTimeZone } from '@internationalized/date'
import { useControlledState } from '@react-stately/utils'
import { Calendar as CalendarIcon } from '@untitledui/icons'
import { useDateFormatter } from 'react-aria'
import {
    DatePicker as AriaDatePicker,
    Dialog as AriaDialog,
    Group as AriaGroup,
    Popover as AriaPopover,
} from 'react-aria-components'

import { Button, type ButtonProps } from '../buttons/Button'
import { cx } from '../utils/cx'
import { Calendar } from './Calendar'

interface DatePickerProps extends AriaDatePickerProps<DateValue> {
    'aria-label': string
    'placeholder': string
    'size'?: ButtonProps['size']
}

export const DatePicker = ({
    defaultValue,
    onChange,
    placeholder,
    size = 'sm',
    value: valueProp,
    ...props
}: DatePickerProps): ReactElement => {
    const formatter = useDateFormatter({
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
    const [value, setValue] = useControlledState(
        valueProp,
        defaultValue ?? null,
        onChange
    )
    const label = value
        ? formatter.format(value.toDate(getLocalTimeZone()))
        : placeholder

    return (
        <AriaDatePicker {...props} onChange={setValue} value={value}>
            <AriaGroup>
                {({ isInvalid }) => (
                    <Button
                        className={cx(
                            isInvalid && 'ring-error_subtle outline-error'
                        )}
                        color="secondary"
                        iconLeading={CalendarIcon}
                        size={size}>
                        {label}
                    </Button>
                )}
            </AriaGroup>
            <AriaPopover
                className={({ isEntering, isExiting }) =>
                    cx(
                        'origin-(--trigger-anchor-point) will-change-transform',
                        isEntering &&
                            'duration-150 ease-out animate-in fade-in placement-bottom:slide-in-from-top-0.5',
                        isExiting &&
                            'duration-100 ease-in animate-out fade-out placement-bottom:slide-out-to-top-0.5'
                    )
                }
                offset={8}
                placement="bottom start">
                <AriaDialog
                    aria-label={props['aria-label']}
                    className="rounded-2xl bg-ui-primary px-6 py-5 shadow-xl ring ring-secondary_alt">
                    <Calendar />
                </AriaDialog>
            </AriaPopover>
        </AriaDatePicker>
    )
}
