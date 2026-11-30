import { Checkbox } from '@bishy/ui/components/checkbox'
import { Field, FieldLabel } from '@bishy/ui/components/field'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'
import { z } from 'zod'

import type { SelectOption } from './fields'

export interface CheckboxGroup {
    label: string
    options: SelectOption[]
}

const selectionSchema = z.array(z.string())

export function CheckboxGroupFormField<T extends FieldValues>({
    control,
    groups,
    label,
    name,
}: {
    control: Control<T>
    groups: CheckboxGroup[]
    label: string
    name: FieldPath<T>
}) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field }) => {
                const selected = selectionSchema.catch([]).parse(field.value)
                return (
                    <fieldset className="flex flex-col gap-4">
                        <legend className="mb-2 text-sm font-medium">
                            {label}
                        </legend>
                        {groups.map(group => (
                            <div
                                aria-label={group.label}
                                className="flex flex-col gap-2"
                                key={group.label}
                                role="group">
                                <p className="text-sm text-muted-foreground">
                                    {group.label}
                                </p>
                                {group.options.map(option => {
                                    const value = String(option.value)
                                    const id = `${field.name}-${value}`
                                    return (
                                        <Field
                                            key={value}
                                            orientation="horizontal">
                                            <Checkbox
                                                checked={selected.includes(
                                                    value
                                                )}
                                                id={id}
                                                onCheckedChange={checked => {
                                                    field.onChange(
                                                        checked === true
                                                            ? [
                                                                  ...selected,
                                                                  value,
                                                              ]
                                                            : selected.filter(
                                                                  item =>
                                                                      item !==
                                                                      value
                                                              )
                                                    )
                                                }}
                                            />
                                            <FieldLabel htmlFor={id}>
                                                {option.label}
                                            </FieldLabel>
                                        </Field>
                                    )
                                })}
                            </div>
                        ))}
                    </fieldset>
                )
            }}
        />
    )
}
