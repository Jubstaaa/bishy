import type { ReactNode } from 'react'

import { Tabs } from '@bishy/ui/kit'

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
    return (
        <Tabs
            onSelectionChange={key => {
                const next = options.find(option => option.value === key)
                if (next) onChange(next.value)
            }}
            selectedKey={value}>
            <Tabs.List aria-label={label} type="button-brand">
                {options.map(option => (
                    <Tabs.Item id={option.value} key={option.value}>
                        {option.label}
                    </Tabs.Item>
                ))}
            </Tabs.List>
            {options.map(option => (
                <Tabs.Panel
                    className="flex flex-col gap-5 pt-4"
                    id={option.value}
                    key={option.value}>
                    {option.value === value ? children : null}
                </Tabs.Panel>
            ))}
        </Tabs>
    )
}
