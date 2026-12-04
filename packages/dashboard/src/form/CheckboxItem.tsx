import type { ReactNode } from 'react'

import { Checkbox } from '@bishy/ui/components/checkbox'
import { Field, FieldLabel } from '@bishy/ui/components/field'
import { useId } from 'react'

export function CheckboxItem({
    checked,
    invalid = false,
    label,
    onCheckedChange,
}: {
    checked: boolean
    invalid?: boolean
    label: ReactNode
    onCheckedChange: (checked: boolean) => void
}) {
    const id = useId()
    return (
        <Field data-invalid={invalid} orientation="horizontal">
            <Checkbox
                aria-invalid={invalid}
                checked={checked}
                id={id}
                onCheckedChange={value => {
                    onCheckedChange(value === true)
                }}
            />
            <FieldLabel className="font-normal" htmlFor={id}>
                {label}
            </FieldLabel>
        </Field>
    )
}
