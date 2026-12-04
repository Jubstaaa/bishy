import {
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
} from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from '@bishy/ui/components/input-group'
import { Textarea } from '@bishy/ui/components/textarea'
import { Eye, EyeOff } from 'lucide-react'
import { type ComponentProps, type ReactNode, useId, useState } from 'react'
import {
    type Control,
    Controller,
    type ControllerRenderProps,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'

import { t } from '../copy'
import { passwordToggleLabels } from '../kit-labels'
import { CheckboxItem } from './checkbox-item'
import { OptionSelect } from './option-select'
import { SwitchItem } from './switch-item'

export type InputMode = 'decimal' | 'email' | 'numeric' | 'tel' | 'text'

export interface SelectOption {
    label: string
    value: number | string
}

interface ControlProps<T extends FieldValues> {
    field: ControllerRenderProps<T>
    id: string
    invalid: boolean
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
                <CheckboxItem
                    checked={field.value === true}
                    label={label}
                    onCheckedChange={field.onChange}
                />
            )}
        />
    )
}

export function LabelledFormField<T extends FieldValues>({
    children,
    control,
    description,
    label,
    name,
}: FieldProps<T> & {
    children: (props: ControlProps<T>) => ReactNode
    description?: string | undefined
}) {
    const id = useId()
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>
                    {children({ field, id, invalid: fieldState.invalid })}
                    {description && !fieldState.invalid ? (
                        <FieldDescription>{description}</FieldDescription>
                    ) : null}
                    <FieldError errors={[fieldState.error]} />
                </Field>
            )}
        />
    )
}

export function SelectFormField<T extends FieldValues>({
    options,
    ...props
}: FieldProps<T> & { options: SelectOption[] }) {
    return (
        <LabelledFormField {...props}>
            {({ field, id, invalid }) => (
                <OptionSelect
                    aria-invalid={invalid}
                    className="w-full"
                    id={id}
                    name={field.name}
                    onBlur={field.onBlur}
                    onValueChange={key => {
                        field.onChange(
                            options.find(option => String(option.value) === key)
                                ?.value
                        )
                    }}
                    options={options.map(option => ({
                        label: option.label,
                        value: String(option.value),
                    }))}
                    placeholder={t('dashboard.form.selectPlaceholder')}
                    ref={field.ref}
                    value={toText(field.value)}
                />
            )}
        </LabelledFormField>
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
                <SwitchItem
                    checked={Boolean(field.value)}
                    label={label}
                    onCheckedChange={field.onChange}
                />
            )}
        />
    )
}

export function TextFormField<T extends FieldValues>({
    autoComplete,
    inputMode,
    maxLength,
    multiline = false,
    normalize,
    type = 'text',
    ...props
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
        <LabelledFormField {...props}>
            {({ field, id, invalid }) => {
                const common = {
                    'aria-invalid': invalid,
                    autoComplete,
                    id,
                    inputMode,
                    maxLength,
                    'name': field.name,
                    'onBlur': field.onBlur,
                    'ref': field.ref,
                    'value': toText(field.value),
                }
                if (multiline)
                    return (
                        <Textarea
                            {...common}
                            onChange={event => {
                                field.onChange(event.target.value)
                            }}
                        />
                    )
                const onChange = (text: string) => {
                    const value = normalize ? normalize(text) : text
                    field.onChange(type === 'number' ? toNumber(value) : value)
                }
                return type === 'password' ? (
                    <PasswordInput
                        {...common}
                        onChange={event => {
                            onChange(event.target.value)
                        }}
                    />
                ) : (
                    <Input
                        {...common}
                        onChange={event => {
                            onChange(event.target.value)
                        }}
                        type={type}
                    />
                )
            }}
        </LabelledFormField>
    )
}

function PasswordInput(props: ComponentProps<typeof InputGroupInput>) {
    const [visible, setVisible] = useState(false)
    return (
        <InputGroup>
            <InputGroupInput {...props} type={visible ? 'text' : 'password'} />
            <InputGroupAddon align="inline-end">
                <InputGroupButton
                    aria-label={
                        visible
                            ? passwordToggleLabels.hide
                            : passwordToggleLabels.show
                    }
                    onClick={() => {
                        setVisible(!visible)
                    }}
                    size="icon-xs">
                    {visible ? <EyeOff /> : <Eye />}
                </InputGroupButton>
            </InputGroupAddon>
        </InputGroup>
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
