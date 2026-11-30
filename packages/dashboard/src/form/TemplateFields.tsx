import { Field, FieldError, FieldLabel } from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'
import { z } from 'zod'

import { SelectFormField } from './fields'

export interface ParameterTemplate {
    id: string
    label: string
    parameters: { name: string; tag: string }[]
}

const parametersSchema = z
    .array(z.object({ tag: z.string(), value: z.string() }))
    .catch([])

export function TemplateFields<T extends FieldValues>({
    control,
    label,
    prefix = '',
    templates,
}: {
    control: Control<T>
    label: string
    prefix?: string
    templates: ParameterTemplate[]
}) {
    const template = useController({
        control,
        name: `${prefix}templateId` as FieldPath<T>,
    })
    const parameters = useController({
        control,
        name: `${prefix}parameters` as FieldPath<T>,
    })
    const values = parametersSchema.parse(parameters.field.value)
    const selected = templates.find(item => item.id === template.field.value)
    return (
        <>
            <SelectFormField
                control={control}
                label={label}
                name={`${prefix}templateId` as FieldPath<T>}
                options={templates.map(item => ({
                    label: item.label,
                    value: item.id,
                }))}
            />
            {selected?.parameters.map(parameter => {
                const id = `${prefix}parameter-${parameter.tag}`
                const valueOf = (tag: string) =>
                    values.find(known => known.tag === tag)?.value ?? ''
                return (
                    <Field key={parameter.tag}>
                        <FieldLabel htmlFor={id}>{parameter.name}</FieldLabel>
                        <Input
                            id={id}
                            onChange={event => {
                                parameters.field.onChange(
                                    selected.parameters.map(item => ({
                                        tag: item.tag,
                                        value:
                                            item.tag === parameter.tag
                                                ? event.target.value
                                                : valueOf(item.tag),
                                    }))
                                )
                            }}
                            value={valueOf(parameter.tag)}
                        />
                    </Field>
                )
            })}
            <FieldError>{parameters.fieldState.error?.message}</FieldError>
        </>
    )
}
