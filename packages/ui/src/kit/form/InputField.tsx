'use client'

import type { ReactElement } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'

import type { InputProps } from '../input/Input'
import type { FieldBinding } from './useFieldController'

import { Input } from '../input/Input'
import { useFieldController } from './useFieldController'

type InputFieldProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> = FieldBinding<TFieldValues, TName> &
    Omit<InputProps, 'isInvalid' | 'name' | 'onChange' | 'value'>

export const InputField = <
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>({
    control,
    hint,
    name,
    ...props
}: InputFieldProps<TFieldValues, TName>): ReactElement => {
    const { errorMessage, field, isInvalid } = useFieldController({
        control,
        name,
    })

    return (
        <Input
            {...props}
            hint={errorMessage ?? hint}
            inputRef={field.ref}
            isDisabled={props.isDisabled ?? field.disabled}
            isInvalid={isInvalid}
            name={field.name}
            onBlur={field.onBlur}
            onChange={field.onChange}
            value={typeof field.value === 'string' ? field.value : ''}
        />
    )
}
