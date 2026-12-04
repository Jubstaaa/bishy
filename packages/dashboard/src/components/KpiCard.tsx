import type { ReactNode } from 'react'

import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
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
        <article>
            <Card className="h-full gap-3 py-5">
                <CardHeader className="px-5">
                    <CardDescription>{label}</CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums">
                        {value}
                    </CardTitle>
                    {icon ? (
                        <CardAction
                            aria-hidden="true"
                            className="text-muted-foreground [&_svg]:size-4">
                            {icon}
                        </CardAction>
                    ) : null}
                </CardHeader>
                {hint ? (
                    <CardFooter className="px-5 text-sm text-muted-foreground">
                        {hint}
                    </CardFooter>
                ) : null}
            </Card>
        </article>
    )
}
