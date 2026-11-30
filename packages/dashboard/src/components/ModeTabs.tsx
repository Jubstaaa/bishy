import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import { useId } from 'react'

export interface ModeOption<T extends string> {
    label: string
    value: T
}

export function ModeTabs<T extends string>({
    children,
    label,
    onChange,
    options,
    value,
}: {
    children: ReactNode
    label: string
    onChange: (value: T) => void
    options: ModeOption<T>[]
    value: T
}) {
    const id = useId()
    return (
        <div className="flex flex-col gap-4">
            <div aria-label={label} className="flex gap-2" role="tablist">
                {options.map(option => (
                    <Button
                        aria-controls={`${id}-panel`}
                        aria-selected={option.value === value}
                        id={`${id}-${option.value}`}
                        key={option.value}
                        onClick={() => {
                            onChange(option.value)
                        }}
                        role="tab"
                        type="button"
                        variant={
                            option.value === value ? 'default' : 'outline'
                        }>
                        {option.label}
                    </Button>
                ))}
            </div>
            <div
                aria-labelledby={`${id}-${value}`}
                className="flex flex-col gap-5"
                id={`${id}-panel`}
                role="tabpanel">
                {children}
            </div>
        </div>
    )
}
