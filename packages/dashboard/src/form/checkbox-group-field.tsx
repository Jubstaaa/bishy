import { FieldGroup, FieldLegend, FieldSet } from '@bishy/ui/components/field'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'
import { z } from 'zod'

import type { SelectOption } from './fields'

import { CheckboxItem } from './checkbox-item'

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
                    <FieldSet>
                        <FieldLegend variant="label">{label}</FieldLegend>
                        {groups.map(group => (
                            <FieldGroup
                                aria-label={group.label}
                                className="gap-2"
                                key={group.label}
                                role="group">
                                <p className="text-sm text-muted-foreground">
                                    {group.label}
                                </p>
                                {group.options.map(option => {
                                    const value = String(option.value)
                                    return (
                                        <CheckboxItem
                                            checked={selected.includes(value)}
                                            key={value}
                                            label={option.label}
                                            onCheckedChange={checked => {
                                                field.onChange(
                                                    checked
                                                        ? [...selected, value]
                                                        : selected.filter(
                                                              item =>
                                                                  item !== value
                                                          )
                                                )
                                            }}
                                        />
                                    )
                                })}
                            </FieldGroup>
                        ))}
                    </FieldSet>
                )
            }}
        />
    )
}
