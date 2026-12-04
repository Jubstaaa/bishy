import type { ReactNode } from 'react'

import { FieldError, FieldGroup } from '@bishy/ui/components/field'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'
import { z } from 'zod'

import { CheckboxItem } from './checkbox-item'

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
                    <FieldGroup className="gap-3">
                        {agreements.map(({ id, label }) => (
                            <CheckboxItem
                                checked={accepted.includes(id)}
                                invalid={fieldState.invalid}
                                key={id}
                                label={label}
                                onCheckedChange={checked => {
                                    field.onChange(
                                        checked
                                            ? [...accepted, id]
                                            : accepted.filter(
                                                  value => value !== id
                                              )
                                    )
                                }}
                            />
                        ))}
                        <FieldError errors={[fieldState.error]} />
                    </FieldGroup>
                )
            }}
        />
    )
}
