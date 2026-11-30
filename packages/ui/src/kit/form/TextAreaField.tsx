'use client'

import type { ComponentProps, ReactElement } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'

import type { FieldBinding } from './useFieldController'

import { TextArea } from '../textarea/TextArea'
import { useFieldController } from './useFieldController'

type TextAreaFieldProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> = FieldBinding<TFieldValues, TName> &
    Omit<
        ComponentProps<typeof TextArea>,
        'isInvalid' | 'name' | 'onChange' | 'value'
    >

export const TextAreaField = <
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>({
    control,
    hint,
    name,
    ...props
}: TextAreaFieldProps<TFieldValues, TName>): ReactElement => {
    const { errorMessage, field, isInvalid } = useFieldController({
        control,
        name,
    })

    return (
        <TextArea
            {...props}
            hint={errorMessage ?? hint}
            isInvalid={isInvalid}
            name={field.name}
            onBlur={field.onBlur}
            onChange={field.onChange}
            textAreaRef={field.ref}
            value={typeof field.value === 'string' ? field.value : ''}
        />
    )
}
