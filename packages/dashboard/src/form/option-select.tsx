import type { ComponentProps } from 'react'

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@bishy/ui/components/select'

export interface Option {
    label: string
    value: string
}

export function OptionSelect({
    name,
    onValueChange,
    options,
    placeholder,
    value,
    ...trigger
}: Omit<ComponentProps<typeof SelectTrigger>, 'children'> & {
    name?: string
    onValueChange: (value: string) => void
    options: Option[]
    placeholder?: string
    value: string
}) {
    return (
        <Select name={name} onValueChange={onValueChange} value={value}>
            <SelectTrigger {...trigger}>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                {options.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
