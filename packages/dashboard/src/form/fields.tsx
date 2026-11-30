import { Checkbox, Input, Select, TextArea, Toggle } from '@bishy/ui/kit'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'

import { t } from '../copy'
import { passwordToggleLabels } from '../kitLabels'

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
                <Checkbox
                    isSelected={field.value === true}
                    label={label}
                    name={field.name}
                    onBlur={field.onBlur}
                    onChange={field.onChange}
                />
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
    const items = options.map(({ label: text, value }) => ({
        id: value,
        label: text,
    }))
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <Select
                    hint={fieldState.error?.message}
                    isInvalid={fieldState.invalid}
                    items={items}
                    label={label}
                    name={field.name}
                    onChange={key => {
                        field.onChange(
                            options.find(
                                option => String(option.value) === String(key)
                            )?.value
                        )
                    }}
                    placeholder={t('dashboard.form.selectPlaceholder')}
                    value={toKey(field.value)}>
                    {item => <Select.Item {...item} />}
                </Select>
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
                <Toggle
                    isSelected={Boolean(field.value)}
                    label={label}
                    name={field.name}
                    onChange={field.onChange}
                    size="md"
                />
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
            render={({ field, fieldState }) => {
                const common = {
                    autoComplete,
                    hint: fieldState.error?.message ?? description,
                    inputMode,
                    isInvalid: fieldState.invalid,
                    label,
                    maxLength,
                    name: field.name,
                    onBlur: field.onBlur,
                    value: toText(field.value),
                }
                return multiline ? (
                    <TextArea
                        {...common}
                        onChange={field.onChange}
                        textAreaRef={field.ref}
                    />
                ) : (
                    <Input
                        {...common}
                        inputRef={field.ref}
                        onChange={value => {
                            const text = normalize ? normalize(value) : value
                            field.onChange(
                                type === 'number' ? toNumber(text) : text
                            )
                        }}
                        passwordToggle={
                            type === 'password'
                                ? passwordToggleLabels
                                : undefined
                        }
                        type={type}
                    />
                )
            }}
        />
    )
}

function toKey(value: unknown): null | number | string {
    return typeof value === 'string' || typeof value === 'number' ? value : null
}

function toNumber(text: string): number | undefined {
    return text === '' ? undefined : Number(text)
}

function toText(value: unknown): string {
    return typeof value === 'string' || typeof value === 'number'
        ? String(value)
        : ''
}
