import type { ReactNode } from 'react'

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@bishy/ui/components/tabs'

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
            onValueChange={key => {
                const next = options.find(option => option.value === key)
                if (next) onChange(next.value)
            }}
            value={value}>
            <TabsList aria-label={label}>
                {options.map(option => (
                    <TabsTrigger key={option.value} value={option.value}>
                        {option.label}
                    </TabsTrigger>
                ))}
            </TabsList>
            <TabsContent className="flex flex-col gap-5 pt-4" value={value}>
                {children}
            </TabsContent>
        </Tabs>
    )
}
