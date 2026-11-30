import {
    FieldError,
    Input,
    Label,
    ListBox,
    Select,
    Switch,
    TextField,
} from '@heroui/react'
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
                <Select
                    isInvalid={fieldState.invalid}
                    name={field.name}
                    onChange={key => {
                        field.onChange(
                            options.find(
                                option => String(option.value) === String(key)
                            )?.value
                        )
                    }}
                    placeholder={t('dashboard.form.selectPlaceholder')}
                    value={toText(field.value)}>
                    <Label>{label}</Label>
                    <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                        <ListBox>
                            {options.map(option => (
                                <ListBox.Item
                                    id={String(option.value)}
                                    key={option.value}
                                    textValue={option.label}>
                                    {option.label}
                                    <ListBox.ItemIndicator />
                                </ListBox.Item>
                            ))}
                        </ListBox>
                    </Select.Popover>
                    <FieldError>{fieldState.error?.message}</FieldError>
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
                <Switch
                    isSelected={Boolean(field.value)}
                    name={field.name}
                    onChange={field.onChange}>
                    <Switch.Control>
                        <Switch.Thumb />
                    </Switch.Control>
                    <Switch.Content>
                        <Label>{label}</Label>
                    </Switch.Content>
                </Switch>
            )}
        />
    )
}

export function TextFormField<T extends FieldValues>({
    autoComplete,
    control,
    inputMode,
    label,
    name,
    type = 'text',
    variant,
}: FieldProps<T> & {
    autoComplete?: string | undefined
    inputMode?: InputMode
    type?: string
    variant?: 'primary' | 'secondary'
}) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <TextField
                    isInvalid={fieldState.invalid}
                    name={field.name}
                    onBlur={field.onBlur}
                    onChange={text => {
                        field.onChange(
                            type === 'number' ? toNumber(text) : text
                        )
                    }}
                    type={type}
                    value={toText(field.value)}>
                    <Label>{label}</Label>
                    <Input
                        ref={field.ref}
                        {...(autoComplete ? { autoComplete } : {})}
                        {...(inputMode ? { inputMode } : {})}
                        {...(variant ? { variant } : {})}
                    />
                    <FieldError>{fieldState.error?.message}</FieldError>
                </TextField>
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
