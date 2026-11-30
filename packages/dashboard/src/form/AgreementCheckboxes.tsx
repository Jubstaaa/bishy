import type { ReactNode } from 'react'

import { Checkbox } from '@bishy/ui/components/checkbox'
import { Field, FieldError, FieldLabel } from '@bishy/ui/components/field'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'
import { z } from 'zod'

export interface Agreement {
    id: string
    label: ReactNode
}

export function AgreementCheckboxes<T extends FieldValues>({
    agreements,
    control,
    name,
}: {
    agreements: readonly Agreement[]
    control: Control<T>
    name: FieldPath<T>
}) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => {
                const accepted = z
                    .array(z.string())
                    .catch([])
                    .parse(field.value)
                return (
                    <Field data-invalid={fieldState.invalid}>
                        {agreements.map(({ id, label }) => (
                            <div className="flex items-start gap-2" key={id}>
                                <Checkbox
                                    checked={accepted.includes(id)}
                                    id={`${field.name}-${id}`}
                                    onCheckedChange={checked => {
                                        field.onChange(
                                            checked === true
                                                ? [...accepted, id]
                                                : accepted.filter(
                                                      value => value !== id
                                                  )
                                        )
                                    }}
                                />
                                <FieldLabel htmlFor={`${field.name}-${id}`}>
                                    {label}
                                </FieldLabel>
                            </div>
                        ))}
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </Field>
                )
            }}
        />
    )
}
