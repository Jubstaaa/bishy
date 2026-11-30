import type { ReactNode } from 'react'

import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'

export function KpiCard({
    hint,
    icon,
    label,
    value,
}: {
    hint?: string
    icon?: ReactNode
    label: string
    value: string
}) {
    return (
        <Card className="[--card-spacing:--spacing(5)]">
            <CardHeader>
                <CardDescription className="flex items-center justify-between gap-2">
                    {label}
                    {icon ? (
                        <span
                            aria-hidden="true"
                            className="text-muted-foreground [&_svg]:size-4">
                            {icon}
                        </span>
                    ) : null}
                </CardDescription>
                <CardTitle className="text-xl font-semibold tabular-nums sm:text-2xl">
                    {value}
                </CardTitle>
                {hint ? (
                    <p className="text-xs text-muted-foreground">{hint}</p>
                ) : null}
            </CardHeader>
        </Card>
    )
}
