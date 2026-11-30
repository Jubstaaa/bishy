'use client'

import type { ComponentProps, ReactElement } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'

import type { FieldBinding } from './useFieldController'

import { Toggle } from '../toggle/Toggle'
import { useFieldController } from './useFieldController'

type ToggleFieldProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> = FieldBinding<TFieldValues, TName> &
    Omit<ComponentProps<typeof Toggle>, 'isSelected' | 'name' | 'onChange'>

export const ToggleField = <
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>({
    control,
    name,
    ...props
}: ToggleFieldProps<TFieldValues, TName>): ReactElement => {
    const { field } = useFieldController({ control, name })

    return (
        <Toggle
            {...props}
            isSelected={field.value === true}
            name={field.name}
            onBlur={field.onBlur}
            onChange={field.onChange}
        />
    )
}
