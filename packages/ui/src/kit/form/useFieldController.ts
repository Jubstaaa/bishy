import type {
    Control,
    ControllerRenderProps,
    FieldPath,
    FieldValues,
} from 'react-hook-form'

import { useController } from 'react-hook-form'

export interface ControlledField<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> {
    errorMessage?: string
    field: ControllerRenderProps<TFieldValues, TName>
    isInvalid: boolean
}

export interface FieldBinding<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
> {
    control: Control<TFieldValues>
    name: TName
}

export const useFieldController = <
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>({
    control,
    name,
}: FieldBinding<TFieldValues, TName>): ControlledField<TFieldValues, TName> => {
    const { field, fieldState } = useController({ control, name })

    return {
        errorMessage: fieldState.error?.message,
        field,
        isInvalid: fieldState.invalid,
    }
}
