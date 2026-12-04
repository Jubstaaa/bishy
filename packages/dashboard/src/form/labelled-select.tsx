import type { ComponentProps } from 'react'

import { Field, FieldLabel } from '@bishy/ui/components/field'
import { useId } from 'react'

import { OptionSelect } from './option-select'

export function LabelledSelect({
    className,
    label,
    ...props
}: Omit<ComponentProps<typeof OptionSelect>, 'id'> & { label: string }) {
    const id = useId()
    return (
        <Field className={className}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <OptionSelect {...props} className="w-full" id={id} />
        </Field>
    )
}
