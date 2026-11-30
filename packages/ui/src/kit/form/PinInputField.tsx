'use client'

import type { ComponentProps, ReactElement } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'

import type { FieldBinding } from './useFieldController'

import { PinInput } from '../input/PinInput'
import { useFieldController } from './useFieldController'

type PinInputFieldProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> = FieldBinding<TFieldValues, TName> &
    Omit<
        ComponentProps<typeof PinInput>,
        'invalid' | 'name' | 'onChange' | 'value'
    >

export const PinInputField = <
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>({
    control,
    hint,
    name,
    ...props
}: PinInputFieldProps<TFieldValues, TName>): ReactElement => {
    const { errorMessage, field, isInvalid } = useFieldController({
        control,
        name,
    })

    return (
        <PinInput
            {...props}
            hint={errorMessage ?? hint}
            invalid={isInvalid}
            name={field.name}
            onChange={field.onChange}
            value={typeof field.value === 'string' ? field.value : ''}
        />
    )
}
