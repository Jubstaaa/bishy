import type { ComponentProps } from 'react'

import { Field, FieldError, FieldLabel } from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import { useId } from 'react'

export function LabelledInput({
    className,
    error,
    label,
    onChange,
    ...props
}: Omit<ComponentProps<typeof Input>, 'onChange'> & {
    error?: string | undefined
    label: string
    onChange: (text: string) => void
}) {
    const id = useId()
    return (
        <Field className={className} data-invalid={Boolean(error)}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Input
                {...props}
                aria-invalid={Boolean(error)}
                id={id}
                onChange={event => {
                    onChange(event.target.value)
                }}
            />
            <FieldError>{error}</FieldError>
        </Field>
    )
}
