import type { ReactNode } from 'react'

import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Switch } from '@bishy/ui/components/switch'
import { useId } from 'react'

export function SwitchItem({
    checked,
    disabled = false,
    label,
    onCheckedChange,
}: {
    checked: boolean
    disabled?: boolean
    label: ReactNode
    onCheckedChange: (checked: boolean) => void
}) {
    const id = useId()
    return (
        <Field data-disabled={disabled} orientation="horizontal">
            <Switch
                checked={checked}
                disabled={disabled}
                id={id}
                onCheckedChange={onCheckedChange}
            />
            <FieldLabel className="font-normal" htmlFor={id}>
                {label}
            </FieldLabel>
        </Field>
    )
}
