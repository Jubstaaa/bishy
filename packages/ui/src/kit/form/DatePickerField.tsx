'use client'

import type { DateValue } from '@internationalized/date'
import type { ComponentProps, ReactElement } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'

import { parseDate } from '@internationalized/date'

import type { FieldBinding } from './useFieldController'

import { DatePicker } from '../date-picker/DatePicker'
import { useFieldController } from './useFieldController'

type DatePickerFieldProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> = FieldBinding<TFieldValues, TName> &
    Omit<
        ComponentProps<typeof DatePicker>,
        'isInvalid' | 'name' | 'onChange' | 'value'
    >

const toDateValue = (value: unknown): DateValue | null => {
    if (typeof value !== 'string' || value === '') return null

    return parseDate(value)
}

export const DatePickerField = <
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>({
    control,
    name,
    ...props
}: DatePickerFieldProps<TFieldValues, TName>): ReactElement => {
    const { field, isInvalid } = useFieldController({ control, name })

    return (
        <DatePicker
            {...props}
            isInvalid={isInvalid}
            name={field.name}
            onBlur={field.onBlur}
            onChange={value => {
                field.onChange(value?.toString() ?? '')
            }}
            value={toDateValue(field.value)}
        />
    )
}
