'use client'

import type { ComponentProps, ReactElement } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'

import type { FieldBinding } from './useFieldController'

import { Select } from '../select/Select'
import { useFieldController } from './useFieldController'

type SelectFieldProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> = FieldBinding<TFieldValues, TName> &
    Omit<
        ComponentProps<typeof Select>,
        'children' | 'isInvalid' | 'name' | 'onChange' | 'value'
    >

export const SelectField = <
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>({
    control,
    hint,
    items,
    name,
    ...props
}: SelectFieldProps<TFieldValues, TName>): ReactElement => {
    const { errorMessage, field, isInvalid } = useFieldController({
        control,
        name,
    })
    const selected: unknown = field.value

    return (
        <Select
            {...props}
            hint={errorMessage ?? hint}
            isInvalid={isInvalid}
            items={items}
            name={field.name}
            onBlur={field.onBlur}
            onChange={value => {
                field.onChange(value)
            }}
            value={
                typeof selected === 'string' || typeof selected === 'number'
                    ? selected
                    : null
            }>
            {item => <Select.Item {...item} />}
        </Select>
    )
}
