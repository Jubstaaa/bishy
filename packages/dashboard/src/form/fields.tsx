import { Checkbox } from '@bishy/ui/components/checkbox'
import {
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
} from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@bishy/ui/components/select'
import { Switch } from '@bishy/ui/components/switch'
import { Textarea } from '@bishy/ui/components/textarea'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'

import { t } from '../copy'

export type InputMode = 'decimal' | 'email' | 'numeric' | 'tel' | 'text'

export interface SelectOption {
    label: string
    value: number | string
}

interface FieldProps<T extends FieldValues> {
    control: Control<T>
    label: string
    name: FieldPath<T>
}

export function CarriedFormField<T extends FieldValues>({
    control,
    name,
}: Pick<FieldProps<T>, 'control' | 'name'>) {
    return <Controller control={control} name={name} render={() => <></>} />
}

export function CheckboxFormField<T extends FieldValues>({
    control,
    label,
    name,
}: FieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field }) => (
                <Field orientation="horizontal">
                    <Checkbox
                        checked={field.value === true}
                        id={field.name}
                        onCheckedChange={checked => {
                            field.onChange(checked === true)
                        }}
                    />
                    <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                </Field>
            )}
        />
    )
}

export function SelectFormField<T extends FieldValues>({
    control,
    label,
    name,
    options,
}: FieldProps<T> & { options: SelectOption[] }) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                    <Select
                        name={field.name}
                        onValueChange={key => {
                            field.onChange(
                                options.find(
                                    option => String(option.value) === key
                                )?.value
                            )
                        }}
                        value={toText(field.value)}>
                        <SelectTrigger
                            aria-invalid={fieldState.invalid}
                            id={field.name}>
                            <SelectValue
                                placeholder={t(
                                    'dashboard.form.selectPlaceholder'
                                )}
                            />
                        </SelectTrigger>
                        <SelectContent>
                            {options.map(option => (
                                <SelectItem
                                    key={option.value}
                                    value={String(option.value)}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
            )}
        />
    )
}

export function SwitchFormField<T extends FieldValues>({
    control,
    label,
    name,
}: FieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field }) => (
                <Field orientation="horizontal">
                    <Switch
                        checked={Boolean(field.value)}
                        id={field.name}
                        name={field.name}
                        onCheckedChange={field.onChange}
                    />
                    <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                </Field>
            )}
        />
    )
}

export function TextFormField<T extends FieldValues>({
    autoComplete,
    control,
    description,
    inputMode,
    label,
    maxLength,
    multiline = false,
    name,
    normalize,
    type = 'text',
}: FieldProps<T> & {
    autoComplete?: string | undefined
    description?: string
    inputMode?: InputMode
    maxLength?: number
    multiline?: boolean
    normalize?: (text: string) => string
    type?: string
}) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                    {multiline ? (
                        <Textarea
                            aria-invalid={fieldState.invalid}
                            id={field.name}
                            name={field.name}
                            onBlur={field.onBlur}
                            onChange={field.onChange}
                            ref={field.ref}
                            value={toText(field.value)}
                        />
                    ) : (
                        <Input
                            aria-invalid={fieldState.invalid}
                            id={field.name}
                            name={field.name}
                            onBlur={field.onBlur}
                            onChange={event => {
                                const text = normalize
                                    ? normalize(event.target.value)
                                    : event.target.value
                                field.onChange(
                                    type === 'number' ? toNumber(text) : text
                                )
                            }}
                            ref={field.ref}
                            type={type}
                            value={toText(field.value)}
                            {...(autoComplete ? { autoComplete } : {})}
                            {...(inputMode ? { inputMode } : {})}
                            {...(maxLength ? { maxLength } : {})}
                        />
                    )}
                    {description ? (
                        <FieldDescription>{description}</FieldDescription>
                    ) : null}
                    <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
            )}
        />
    )
}

function toNumber(text: string): number | undefined {
    return text === '' ? undefined : Number(text)
}

function toText(value: unknown): string {
    return typeof value === 'string' || typeof value === 'number'
        ? String(value)
        : ''
}
