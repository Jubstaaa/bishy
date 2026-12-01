import type { ReactNode } from 'react'

import { Checkbox, HintText } from '@bishy/ui/kit'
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
                    <div className="flex flex-col gap-3">
                        {agreements.map(({ id, label }) => (
                            <Checkbox
                                isInvalid={fieldState.invalid}
                                isSelected={accepted.includes(id)}
                                key={id}
                                label={label}
                                onChange={checked => {
                                    field.onChange(
                                        checked
                                            ? [...accepted, id]
                                            : accepted.filter(
                                                  value => value !== id
                                              )
                                    )
                                }}
                                value={id}
                            />
                        ))}
                        {fieldState.error?.message ? (
                            <HintText isInvalid>
                                {fieldState.error.message}
                            </HintText>
                        ) : null}
                    </div>
                )
            }}
        />
    )
}
