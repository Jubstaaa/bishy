import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import { Button } from '@bishy/ui/components/button'
import { Checkbox } from '@bishy/ui/components/checkbox'
import { Field, FieldError, FieldLabel } from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from '@bishy/ui/components/input-group'
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@bishy/ui/components/input-otp'
import { Spinner } from '@bishy/ui/components/spinner'
import { CircleAlert, Eye, EyeOff } from 'lucide-react'
import { type ReactNode, useId, useState } from 'react'
import {
    type Control,
    Controller,
    type ControllerRenderProps,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'

import type { InputMode } from '../form/fields'

import { passwordToggleLabels } from '../kitLabels'

const CODE_LENGTH = 6
const DIGITS_ONLY = '^\\d+$'

interface FieldProps<T extends FieldValues> {
    control: Control<T>
    label: string
    name: FieldPath<T>
}

interface TypedFieldProps<T extends FieldValues> extends FieldProps<T> {
    autoComplete?: string
    inputMode?: InputMode
}

export function AuthAlert({ children }: { children: ReactNode }) {
    return (
        <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertDescription>{children}</AlertDescription>
        </Alert>
    )
}

export function CheckboxField<T extends FieldValues>({
    control,
    label,
    name,
}: FieldProps<T>) {
    const id = useId()
    return (
        <Controller
            control={control}
            name={name}
            render={({ field }) => (
                <Field orientation="horizontal">
                    <Checkbox
                        checked={field.value === true}
                        id={id}
                        name={field.name}
                        onBlur={field.onBlur}
                        onCheckedChange={checked => {
                            field.onChange(checked === true)
                        }}
                        ref={field.ref}
                    />
                    <FieldLabel className="font-normal" htmlFor={id}>
                        {label}
                    </FieldLabel>
                </Field>
            )}
        />
    )
}

export function CodeField<T extends FieldValues>(props: FieldProps<T>) {
    return (
        <LabelledField {...props}>
            {({ field, id, invalid }) => (
                <InputOTP
                    {...field}
                    aria-invalid={invalid}
                    autoComplete="one-time-code"
                    containerClassName="justify-center"
                    id={id}
                    inputMode="numeric"
                    maxLength={CODE_LENGTH}
                    pattern={DIGITS_ONLY}>
                    <InputOTPGroup>
                        {Array.from({ length: CODE_LENGTH }, (_, index) => (
                            <InputOTPSlot
                                aria-invalid={invalid}
                                className="size-11 text-base"
                                index={index}
                                key={index}
                            />
                        ))}
                    </InputOTPGroup>
                </InputOTP>
            )}
        </LabelledField>
    )
}

export function SecretField<T extends FieldValues>({
    autoComplete,
    inputMode,
    ...props
}: TypedFieldProps<T>) {
    const [visible, setVisible] = useState(false)
    return (
        <LabelledField {...props}>
            {({ field, id, invalid }) => (
                <InputGroup className="h-10">
                    <InputGroupInput
                        {...field}
                        aria-invalid={invalid}
                        autoComplete={autoComplete}
                        id={id}
                        inputMode={inputMode}
                        type={visible ? 'text' : 'password'}
                    />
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
            )}
        </LabelledField>
    )
}

export function SubmitButton({
    children,
    isPending,
}: {
    children: ReactNode
    isPending: boolean
}) {
    return (
        <Button
            aria-busy={isPending}
            className="w-full"
            disabled={isPending}
            size="lg"
            type="submit">
            {isPending ? <Spinner aria-hidden="true" /> : null}
            {children}
        </Button>
    )
}

export function TextField<T extends FieldValues>({
    autoComplete,
    inputMode,
    ...props
}: TypedFieldProps<T>) {
    return (
        <LabelledField {...props}>
            {({ field, id, invalid }) => (
                <Input
                    {...field}
                    aria-invalid={invalid}
                    autoComplete={autoComplete}
                    className="h-10"
                    id={id}
                    inputMode={inputMode}
                />
            )}
        </LabelledField>
    )
}

function LabelledField<T extends FieldValues>({
    children,
    control,
    label,
    name,
}: FieldProps<T> & {
    children: (props: {
        field: ControllerRenderProps<T>
        id: string
        invalid: boolean
    }) => ReactNode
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
                    <FieldError errors={[fieldState.error]} />
                </Field>
            )}
        />
    )
}
